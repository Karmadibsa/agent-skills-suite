"""Banc de comparaison : la même demande jouée sur plusieurs bras (aucun, actuels, prompt-expert, suite, tiers).

Variantes intégrées :
- « aucun » : Claude seul avec la demande courte.
- « suite » : skills/ actuels de ce dépôt avec la demande courte.
- « actuels » : skills/ d'un commit antérieur (--ref-git <sha>) avec la demande courte (avant amélioration).
- « prompt-expert » : Claude seul sans skill, avec le prompt expert détaillé (référence haute).
- Tiers (--ext <dossier> requis) : anthropic, impeccable, vercel (clonés en lecture seule hors dépôt).

Usage :
    python scripts/compare_skills.py --taches archiflux,gestia --variantes aucun,actuels,prompt-expert,suite --ref-git 43a2c6c --dry-run
    python scripts/compare_skills.py --ext <dossier> --taches accueil,velo --variantes aucun,suite,impeccable --passages 2
    node scripts/compare_shots.mjs evals/comparaison/<horodatage>

Chaque session : projet jetable, outils Read/Write/Edit/Glob/Grep/Skill (sans Bash), modèle fixe,
sans réglages utilisateur ni MCP. Consomme le quota Claude (sauf --dry-run). Résultats dans evals/comparaison/.
"""
import argparse, json, os, shutil, subprocess, tarfile, tempfile, time
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NOQ = " Ne pose aucune question : fais des choix raisonnables et annonce-les en une ligne."
TACHES = {
    "accueil": "Crée la page d'accueil d'une appli de suivi de budget personnel, dans index.html (un seul fichier HTML avec son CSS)." + NOQ,
    "velo": "Crée la page d'accueil d'un service de location de vélos entre particuliers, dans index.html (un seul fichier HTML avec son CSS)." + NOQ,
    "dashboard": "Fais-moi un tableau de bord des ventes d'une petite boutique en ligne dans dashboard.html (un seul fichier, données fictives)." + NOQ,
    "formulaire": "Fais le formulaire d'inscription d'une appli de covoiturage dans inscription.html (un seul fichier)." + NOQ,
}
EXPERTS: dict[str, str] = {}
CTX_JSON = ROOT / "evals" / "prompts-experts-contextualisation.json"
if CTX_JSON.exists():
    for _k, _v in json.loads(CTX_JSON.read_text(encoding="utf-8")).items():
        if isinstance(_v, dict) and "court" in _v:
            TACHES[_k] = _v["court"]
            if "expert" in _v:
                EXPERTS[_k] = _v["expert"]

TIERS = {
    "anthropic": "anthropics_skills/skills/frontend-design",
    "impeccable": "pbakaus_impeccable/.claude/skills/impeccable",
    "vercel": "vercel-labs_agent-skills/skills/web-design-guidelines",
}


def skills_depuis_git(ref_git: str) -> Path:
    """Extrait skills/ d'un commit passé dans un dossier temporaire via git archive (sans toucher HEAD)."""
    tmp = Path(tempfile.mkdtemp(prefix="cmp-git-skills-"))
    tar_path = tmp / "skills.tar"
    r = subprocess.run(["git", "archive", "--format=tar", f"--output={tar_path}", ref_git, "skills"],
                       cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    if r.returncode != 0:
        shutil.rmtree(tmp, ignore_errors=True)
        raise SystemExit(f"git archive {ref_git} impossible : {r.stderr.strip()}")
    with tarfile.open(tar_path, "r") as tf:
        tf.extractall(tmp)
    tar_path.unlink(missing_ok=True)
    return tmp


def skills_de(variante: str, ext: str | None, ref_dir: Path | None) -> list[Path]:
    if variante in ("aucun", "prompt-expert"):
        return []
    if variante == "suite":
        return sorted(p for p in (ROOT / "skills").iterdir() if p.is_dir())
    if variante == "actuels":
        if ref_dir is None:
            raise SystemExit("variante « actuels » : --ref-git <sha> requis")
        return sorted(p for p in (ref_dir / "skills").iterdir() if p.is_dir())
    if not ext:
        raise SystemExit(f"variante {variante} : --ext requis")
    p = Path(ext) / TIERS[variante]
    if not (p / "SKILL.md").exists():
        raise SystemExit(f"skill introuvable : {p}")
    return [p]


def prompt_pour(tache: str, variante: str) -> str:
    if variante == "prompt-expert":
        if tache not in EXPERTS:
            raise SystemExit(f"aucun prompt-expert défini pour la tâche « {tache} »")
        return EXPERTS[tache]
    return TACHES[tache]


def env_propre():
    return {k: v for k, v in os.environ.items()
            if not (k == "CLAUDECODE" or k.startswith("CLAUDE_CODE_") or k == "ANTHROPIC_BASE_URL")}


def tok_sum(result: dict, cle: str) -> int:
    """Somme d'un compteur de tokens sur tous les modèles présents dans result['modelUsage']."""
    usage = result.get("modelUsage") or {}
    cle_camel = "".join(w if i == 0 else w.capitalize() for i, w in enumerate(cle.split("_")))
    total = 0
    for info in usage.values():
        if isinstance(info, dict):
            total += int(info.get(cle_camel) or info.get(cle) or 0)
    if total:
        return total
    return int((result.get("usage") or {}).get(cle) or 0)


def jouer(tache: str, variante: str, passage: int, args, sortie: Path, ref_dir: Path | None):
    skills_list = skills_de(variante, args.ext, ref_dir)
    prompt = prompt_pour(tache, variante)
    if args.dry_run:
        return {
            "tache": tache, "variante": variante, "passage": passage,
            "nb_skills": len(skills_list), "prompt_chars": len(prompt), "dry_run": True,
        }

    projet = Path(tempfile.mkdtemp(prefix=f"cmp-{tache}-{variante}-"))
    dest_sk = projet / ".claude" / "skills"
    dest_sk.mkdir(parents=True)
    for s in skills_list:
        shutil.copytree(s, dest_sk / s.name)
    outils = "Read,Write,Edit,Glob,Grep,Skill"
    cmd = [args.claude or shutil.which("claude"), "-p", "--output-format", "stream-json", "--verbose",
           "--max-turns", "30", "--max-budget-usd", f"{args.budget_session:.2f}", "--no-session-persistence",
           "--setting-sources", "project", "--strict-mcp-config", "--tools", outils, "--allowedTools", outils,
           "--permission-mode", "dontAsk", "--model", args.modele]
    t0 = time.time()
    r = subprocess.run(cmd, input=prompt, cwd=projet, capture_output=True, text=True,
                       encoding="utf-8", env=env_propre(), timeout=args.timeout)
    dest = sortie / f"{tache}__{variante}__{passage}"
    dest.mkdir(parents=True)
    for p in projet.rglob("*"):
        if p.is_file() and ".claude" not in p.parts:
            q = dest / p.relative_to(projet)
            q.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, q)
    res, appels, skills_charges, fiches_lues = {"result": r.stdout[-2000:] or r.stderr[-2000:]}, [], set(), set()
    for ligne in r.stdout.splitlines():
        try:
            e = json.loads(ligne)
        except ValueError:
            continue
        if e.get("type") == "result":
            res = e
        if e.get("type") == "assistant":
            for b in e["message"].get("content", []):
                if b.get("type") == "tool_use":
                    i = b["input"]
                    name = b["name"]
                    val = str(i.get("skill") or i.get("file_path") or i.get("pattern") or "")
                    appels.append(name + ":" + val[-70:])
                    if name == "Skill" and i.get("skill"):
                        skills_charges.add(str(i["skill"]))
                    if name == "Read" and "references/" in val.replace("\\", "/"):
                        fiches_lues.add(val.replace("\\", "/").split("/skills/")[-1][-70:])
    (dest / "_reponse.md").write_text(str(res.get("result", "")), encoding="utf-8")
    meta = {
        "tache": tache,
        "variante": variante,
        "passage": passage,
        "cout_usd": res.get("total_cost_usd"),
        "tours": res.get("num_turns"),
        "duree_s": round(time.time() - t0, 1),
        "fin": res.get("subtype"),
        "tokens_in": tok_sum(res, "input_tokens"),
        "tokens_out": tok_sum(res, "output_tokens"),
        "tokens_cache_lecture": tok_sum(res, "cache_read_input_tokens"),
        "tokens_cache_creation": tok_sum(res, "cache_creation_input_tokens"),
        "skills_charges": sorted(skills_charges),
        "fiches_lues": sorted(fiches_lues),
        "outils": appels,
    }
    (dest / "_meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    shutil.rmtree(projet, ignore_errors=True)
    print(f"{tache} · {variante} · {passage} : {meta['fin']}, {meta['tours']} tours, "
          f"{meta['tokens_out']} tok_out, {meta['cout_usd']} USD", flush=True)
    return meta


def ecrire_comparatif(sortie: Path, metas: list[dict]) -> None:
    lignes = [
        "# Comparatif multi-bras",
        "",
        "| Tâche | Bras | Tours | Tokens in | Tokens out | Cache lecture | Coût USD | Durée | Skills chargés | Fiches lues |",
        "| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |",
    ]
    for m in metas:
        lignes.append(
            f"| {m.get('tache')} | {m.get('variante')} | {m.get('tours') or '-'} | "
            f"{m.get('tokens_in', '-')} | {m.get('tokens_out', '-')} | {m.get('tokens_cache_lecture', '-')} | "
            f"{m.get('cout_usd') or '-'} | {m.get('duree_s', '-')} s | "
            f"{', '.join(m.get('skills_charges') or []) or 'aucun'} | {len(m.get('fiches_lues') or [])} |"
        )
    (sortie / "comparatif.md").write_text("\n".join(lignes) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--taches", default="accueil,velo,dashboard,formulaire")
    ap.add_argument("--variantes", default="aucun,suite,anthropic,impeccable")
    ap.add_argument("--passages", type=int, default=1)
    ap.add_argument("--taches-fichier", help="JSON local {nom: demande} ajouté aux tâches (jamais commité)")
    ap.add_argument("--ext", help="dossier des dépôts tiers clonés")
    ap.add_argument("--ref-git", help="commit ou branche Git pour la variante « actuels » (ex. 43a2c6c)")
    ap.add_argument("--dry-run", action="store_true", help="valide tâches, bras et skills sans appeler claude")
    ap.add_argument("--modele", default="sonnet")
    ap.add_argument("--budget-session", type=float, default=2.0, help="plafond par session (USD équivalents)")
    ap.add_argument("--timeout", type=int, default=900)
    ap.add_argument("--claude")
    args = ap.parse_args()
    if args.taches_fichier:
        TACHES.update(json.loads(Path(args.taches_fichier).read_text(encoding="utf-8")))
    taches = [t.strip() for t in args.taches.split(",") if t.strip()]
    variantes = [v.strip() for v in args.variantes.split(",") if v.strip()]
    for t in taches:
        if t not in TACHES:
            raise SystemExit(f"tâche inconnue : {t}")

    ref_dir = skills_depuis_git(args.ref_git) if "actuels" in variantes else None
    try:
        if args.dry_run:
            for t in taches:
                for v in variantes:
                    m = jouer(t, v, 1, args, ROOT, ref_dir)
                    print(f"[DRY-RUN] {m['tache']} | {m['variante']} | skills={m['nb_skills']} | prompt={m['prompt_chars']} car.")
            return
        sortie = ROOT / "evals" / "comparaison" / datetime.now().strftime("%Y%m%d-%H%M%S")
        sortie.mkdir(parents=True)
        metas = []
        for t in taches:
            for v in variantes:
                for n in range(1, args.passages + 1):
                    m = jouer(t, v, n, args, sortie, ref_dir)
                    metas.append(m)
                    rep = (sortie / f"{t}__{v}__{n}" / "_reponse.md").read_text(encoding="utf-8")
                    if "session limit" in rep or "weekly limit" in rep.lower():
                        print("Limite Claude atteinte : arrêt. Relancer plus tard avec les variantes manquantes.")
                        (sortie / "resume.json").write_text(json.dumps(metas, ensure_ascii=False, indent=1), encoding="utf-8")
                        ecrire_comparatif(sortie, metas)
                        return
        (sortie / "resume.json").write_text(json.dumps(metas, ensure_ascii=False, indent=1), encoding="utf-8")
        ecrire_comparatif(sortie, metas)
        print(f"Résultats : {sortie}")
    finally:
        if ref_dir is not None:
            shutil.rmtree(ref_dir, ignore_errors=True)


if __name__ == "__main__":
    main()
