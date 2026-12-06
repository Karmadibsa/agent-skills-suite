"""Banc de comparaison : la même demande de création, jouée avec plusieurs jeux de skills.

Variantes : « aucun » (Claude seul), « suite » (skills/ de ce dépôt) et des skills tiers
clonés en lecture seule dans un dossier hors du dépôt (--ext), jamais recopiés ici :

    git clone --depth 1 https://github.com/anthropics/skills      <ext>/anthropics_skills
    git clone --depth 1 https://github.com/pbakaus/impeccable     <ext>/pbakaus_impeccable
    git clone --depth 1 https://github.com/vercel-labs/agent-skills <ext>/vercel-labs_agent-skills

Demandes privées : un fichier JSON {nom: demande}, gardé hors Git (evals/comparaison/ est ignoré),
passé avec --taches-fichier ; ses noms s'utilisent ensuite dans --taches.

Usage :
    python scripts/compare_skills.py --ext <dossier> --taches accueil,velo --variantes aucun,suite,impeccable --passages 2
    node scripts/compare_shots.mjs evals/comparaison/<horodatage>    # captures + planche à l'aveugle

Chaque session : projet jetable, outils Read/Write/Edit/Glob/Grep/Skill (sans Bash), modèle fixe,
sans réglages utilisateur ni MCP. Consomme le quota de l'abonnement Claude (ou la clé d'API si
ANTHROPIC_API_KEY est définie). Les résultats vont dans evals/comparaison/ (ignoré par Git).
"""
import argparse, json, os, shutil, subprocess, tempfile, time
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
TIERS = {
    "anthropic": "anthropics_skills/skills/frontend-design",
    "impeccable": "pbakaus_impeccable/.claude/skills/impeccable",
    "vercel": "vercel-labs_agent-skills/skills/web-design-guidelines",
}


def skills_de(variante, ext):
    if variante == "aucun":
        return []
    if variante == "suite":
        return [p for p in (ROOT / "skills").iterdir() if p.is_dir()]
    if not ext:
        raise SystemExit(f"variante {variante} : --ext requis")
    p = Path(ext) / TIERS[variante]
    if not (p / "SKILL.md").exists():
        raise SystemExit(f"skill introuvable : {p}")
    return [p]


def env_propre():
    return {k: v for k, v in os.environ.items()
            if not (k == "CLAUDECODE" or k.startswith("CLAUDE_CODE_") or k == "ANTHROPIC_BASE_URL")}


def jouer(tache, variante, passage, args, sortie):
    projet = Path(tempfile.mkdtemp(prefix=f"cmp-{tache}-{variante}-"))
    dest_sk = projet / ".claude" / "skills"
    dest_sk.mkdir(parents=True)
    for s in skills_de(variante, args.ext):
        shutil.copytree(s, dest_sk / s.name)
    outils = "Read,Write,Edit,Glob,Grep,Skill"
    cmd = [args.claude or shutil.which("claude"), "-p", "--output-format", "stream-json", "--verbose",
           "--max-turns", "30", "--max-budget-usd", f"{args.budget_session:.2f}", "--no-session-persistence",
           "--setting-sources", "project", "--strict-mcp-config", "--tools", outils, "--allowedTools", outils,
           "--permission-mode", "dontAsk", "--model", args.modele]
    t0 = time.time()
    r = subprocess.run(cmd, input=TACHES[tache], cwd=projet, capture_output=True, text=True,
                       encoding="utf-8", env=env_propre(), timeout=args.timeout)
    dest = sortie / f"{tache}__{variante}__{passage}"
    dest.mkdir(parents=True)
    for p in projet.rglob("*"):
        if p.is_file() and ".claude" not in p.parts:
            q = dest / p.relative_to(projet)
            q.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, q)
    res, appels = {"result": r.stdout[-2000:] or r.stderr[-2000:]}, []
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
                    appels.append(b["name"] + ":" + str(i.get("skill") or i.get("file_path") or i.get("pattern") or "")[-70:])
    (dest / "_reponse.md").write_text(str(res.get("result", "")), encoding="utf-8")
    meta = {"tache": tache, "variante": variante, "passage": passage, "cout_usd": res.get("total_cost_usd"),
            "tours": res.get("num_turns"), "duree_s": round(time.time() - t0, 1), "fin": res.get("subtype"), "outils": appels}
    (dest / "_meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    shutil.rmtree(projet, ignore_errors=True)
    print(f"{tache} · {variante} · {passage} : {meta['fin']}, {meta['tours']} tours, {meta['cout_usd']} USD", flush=True)
    return meta


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--taches", default="accueil,velo,dashboard,formulaire")
    ap.add_argument("--variantes", default="aucun,suite,anthropic,impeccable")
    ap.add_argument("--passages", type=int, default=1)
    ap.add_argument("--taches-fichier", help="JSON local {nom: demande} ajouté aux tâches (jamais commité)")
    ap.add_argument("--ext", help="dossier des dépôts tiers clonés")
    ap.add_argument("--modele", default="sonnet")
    ap.add_argument("--budget-session", type=float, default=2.0, help="plafond par session (USD équivalents)")
    ap.add_argument("--timeout", type=int, default=900)
    ap.add_argument("--claude")
    args = ap.parse_args()
    if args.taches_fichier:
        TACHES.update(json.loads(Path(args.taches_fichier).read_text(encoding="utf-8")))
    sortie = ROOT / "evals" / "comparaison" / datetime.now().strftime("%Y%m%d-%H%M%S")
    sortie.mkdir(parents=True)
    metas = []
    for t in args.taches.split(","):
        for v in args.variantes.split(","):
            for n in range(1, args.passages + 1):
                m = jouer(t, v, n, args, sortie)
                metas.append(m)
                if "session limit" in (sortie / f"{t}__{v}__{n}" / "_reponse.md").read_text(encoding="utf-8"):
                    print("Limite de session atteinte : arrêt. Relancer plus tard avec les variantes manquantes.")
                    (sortie / "resume.json").write_text(json.dumps(metas, ensure_ascii=False, indent=1), encoding="utf-8")
                    return
    (sortie / "resume.json").write_text(json.dumps(metas, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Résultats : {sortie}")


if __name__ == "__main__":
    main()
