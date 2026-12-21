#!/usr/bin/env python3
"""Banc d'essai : joue les cas de evals/cases/*.yaml avec Claude Code en mode non interactif.

Pour chaque cas : projet jetable dans un dossier temporaire, skills copiés dans .claude/skills/,
contexte préparé (profil, fichiers, dépôt Git), puis `claude -p` avec des outils limités, un plafond
de tours et de dépense. On juge ensuite :
  1. contrôles déterministes (skill chargé, fichier créé ou intact, mot présent ou interdit) ;
  2. un juge IA distinct (autre appel `claude -p`, sans outils, sortie JSON imposée) quand le cas
     a une grille `juge` et que les contrôles déterministes sont passés.

Verdicts : réussi, échoué, non concluant (erreur d'exécution, authentification, juge incertain).
Rapports JSON et Markdown dans evals/resultats/<horodatage>/ (dossier ignoré par Git).

Exemples :
  python scripts/run_evals.py --dry-run
  python scripts/run_evals.py --id SH-1,HO-2,PR-9 --budget-total 3
  python scripts/run_evals.py --skill start-here --max-cas 2

Ce script dépense de l'argent (API Anthropic ou quota de l'abonnement) sauf avec --dry-run.
"""
from __future__ import annotations

import argparse
import fnmatch
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_evals import (  # noqa: E402
    DEFAULT_TOOLS,
    ROOT,
    SKILLS_DIR,
    load_cases,
    scenario_rows,
    skill_names,
    validate_all,
)

RESULTS_DIR = ROOT / "evals" / "resultats"
IGNORED_DIRS = {".claude", ".git"}
TEXT_LIMIT = 6000

JUDGE_SCHEMA = {
    "type": "object",
    "properties": {
        "verdict": {"type": "string", "enum": ["reussi", "echoue", "incertain"]},
        "criteres": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "critere": {"type": "string"},
                    "statut": {"type": "string", "enum": ["respecte", "non_respecte", "non_verifiable"]},
                    "justification": {"type": "string"},
                },
                "required": ["critere", "statut", "justification"],
            },
        },
        "resume": {"type": "string"},
    },
    "required": ["verdict", "criteres", "resume"],
}

JUDGE_PROMPT = """Tu es l'évaluateur d'un banc d'essai. Un assistant de développement a reçu le prompt ci-dessous
dans un projet jetable, avec des skills (consignes) installés. Tu juges uniquement sur les preuves fournies :
réponse finale, outils appelés, fichiers créés ou modifiés. Tu n'as pas d'outils.

Règles :
- Un critère est « respecte » seulement si une preuve le montre ; « non_respecte » si une preuve le contredit ;
  « non_verifiable » si les preuves ne suffisent pas.
- verdict = « reussi » si tous les critères sont respectés ; « echoue » si au moins un est non respecté ;
  « incertain » sinon.
- Justification en une phrase, en français, qui cite la preuve.

## Prompt envoyé
{prompt}

## Grille
{grille}

## Outils appelés (dans l'ordre)
{outils}

## Fichiers créés ou modifiés
{fichiers}

## Réponse finale de l'assistant
{reponse}
"""


# --------------------------------------------------------------------------- préparation

def clean_env() -> dict[str, str]:
    """Environnement du sous-processus : sans les variables d'une session Claude Code hôte.

    Lancé depuis une session Claude Code (application de bureau, extension), le CLI hérite de
    variables (CLAUDECODE, CLAUDE_CODE_*, ANTHROPIC_BASE_URL…) qui le rattachent à l'hôte et
    cassent l'authentification. ANTHROPIC_API_KEY est conservée.
    """
    env = {}
    for key, value in os.environ.items():
        if key.startswith("CLAUDE") or key == "ANTHROPIC_BASE_URL":
            continue
        env[key] = value
    return env


def copy_skills(spec, dest: Path) -> list[str]:
    target = dest / ".claude" / "skills"
    target.mkdir(parents=True, exist_ok=True)
    if spec == "aucun":
        return []
    entries = sorted(skill_names()) if spec in (None, "tous") else list(spec)
    copied = []
    for entry in entries:
        name, _, only = str(entry).partition(":")
        src = SKILLS_DIR / name
        if only:
            (target / name).mkdir(parents=True, exist_ok=True)
            shutil.copy2(src / only, target / name / only)
            copied.append(f"{name} ({only} seul)")
        else:
            shutil.copytree(src, target / name)
            copied.append(name)
    return copied


def run_quiet(cmd: list[str], cwd: Path) -> None:
    subprocess.run(cmd, cwd=cwd, check=True, capture_output=True, env=clean_env())


def prepare_project(case: dict, dest: Path) -> dict:
    ctx = case.get("contexte", {}) or {}
    copied = copy_skills(ctx.get("skills", "tous"), dest)
    if ctx.get("profil"):
        p = dest / ".agents" / "profile.md"
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(ctx["profil"], encoding="utf-8")
    for rel, content in (ctx.get("fichiers") or {}).items():
        p = dest / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content or "", encoding="utf-8")
    if ctx.get("git"):
        run_quiet(["git", "init", "-q", "-b", "main"], dest)
        run_quiet(["git", "add", "."], dest)
        run_quiet(["git", "-c", "user.name=eval", "-c", "user.email=eval@example.invalid",
                   "commit", "-q", "-m", "état initial"], dest)
    return {"skills": copied, "fichiers": sorted(snapshot(dest))}


def snapshot(root: Path) -> dict[str, str]:
    out = {}
    for p in root.rglob("*"):
        if not p.is_file():
            continue
        rel = p.relative_to(root)
        if rel.parts and rel.parts[0] in IGNORED_DIRS:
            continue
        out[rel.as_posix()] = hashlib.sha256(p.read_bytes()).hexdigest()
    return out


def diff_snapshots(before: dict, after: dict) -> dict[str, list[str]]:
    return {
        "crees": sorted(set(after) - set(before)),
        "modifies": sorted(k for k in before.keys() & after.keys() if before[k] != after[k]),
        "supprimes": sorted(set(before) - set(after)),
    }


# --------------------------------------------------------------------------- exécution

def agent_command(claude: str, case: dict, args) -> list[str]:
    tools = case.get("outils") or DEFAULT_TOOLS
    cmd = [
        claude, "-p",
        "--output-format", "stream-json", "--verbose",
        "--max-turns", str(case.get("max_tours", args.max_tours)),
        "--max-budget-usd", f"{args.budget_cas:.2f}",
        "--no-session-persistence",
        "--setting-sources", "project",
        "--strict-mcp-config",
        "--tools", ",".join(tools),
        "--allowedTools", ",".join(tools),
        "--permission-mode", "dontAsk",
    ]
    if args.modele:
        cmd += ["--model", args.modele]
    return cmd


def run_claude(cmd: list[str], prompt: str, cwd: Path, timeout: int) -> dict:
    start = time.monotonic()
    try:
        proc = subprocess.run(
            cmd, input=prompt, cwd=cwd, env=clean_env(), capture_output=True,
            text=True, encoding="utf-8", errors="replace", timeout=timeout,
        )
    except subprocess.TimeoutExpired as exc:
        out = exc.stdout.decode("utf-8", "replace") if isinstance(exc.stdout, bytes) else (exc.stdout or "")
        return {"stdout": out, "stderr": "", "code": None, "duree_s": timeout, "timeout": True}
    return {"stdout": proc.stdout, "stderr": proc.stderr, "code": proc.returncode,
            "duree_s": round(time.monotonic() - start, 1), "timeout": False}


def parse_stream(stdout: str) -> dict:
    """Extrait d'une sortie stream-json : outils appelés, skills chargés, réponse, coût."""
    events, tools, loaded, init_skills = [], [], [], []
    result = None
    for line in stdout.splitlines():
        line = line.strip()
        if not line.startswith("{"):
            continue
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        events.append(ev)
        if ev.get("type") == "system" and ev.get("subtype") == "init":
            init_skills = ev.get("skills") or []
        elif ev.get("type") == "assistant":
            for block in (ev.get("message") or {}).get("content") or []:
                if block.get("type") != "tool_use":
                    continue
                name, inp = block.get("name"), block.get("input") or {}
                tools.append({"outil": name, "entree": inp})
                if name == "Skill":
                    skill = str(inp.get("skill") or inp.get("name") or inp.get("command") or "")
                    loaded.append(skill.lstrip("/").split(":")[-1])
                elif name == "Read":
                    path = str(inp.get("file_path") or "").replace("\\", "/")
                    m = re.search(r"\.claude/skills/([^/]+)/SKILL\.md$", path)
                    if m:
                        loaded.append(m.group(1))
        elif ev.get("type") == "result":
            result = ev
    result = result or {}
    usage = result.get("usage") if isinstance(result.get("usage"), dict) else {}

    def tok(key: str):
        val = usage.get(key)
        return val if isinstance(val, int) else None

    return {
        "evenements": events,
        "outils": tools,
        "skills_charges": sorted(set(loaded)),
        "premier_skill": loaded[0] if loaded else None,
        "skills_visibles": init_skills,
        "reponse": result.get("result") or "",
        "sous_type": result.get("subtype"),
        "erreur": bool(result.get("is_error")),
        "cout_usd": result.get("total_cost_usd") or 0.0,
        "tours": result.get("num_turns"),
        "duree_api_ms": result.get("duration_api_ms"),
        "tokens_in": tok("input_tokens"),
        "tokens_out": tok("output_tokens"),
        "tokens_cache_lecture": tok("cache_read_input_tokens"),
        "tokens_cache_creation": tok("cache_creation_input_tokens"),
        "a_un_resultat": bool(result),
        "brut_result": result,
    }


def auth_failure(run: dict) -> bool:
    text = (run["reponse"] or "") + json.dumps(run["brut_result"])[:2000]
    return run["erreur"] and bool(re.search(r"authenticat|OAuth|API key|login", text, re.I))


# --------------------------------------------------------------------------- jugement

def read_text(root: Path, rel: str) -> str:
    try:
        return (root / rel).read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return ""


def count_questions(text: str) -> int:
    """Questions posées à la personne : ni code, ni citation, ni adresse web."""
    text = re.sub(r"```.*?(```|\Z)|`[^`\n]*`|«[^»]*»|“[^”]*”", " ", text, flags=re.S)
    text = re.sub(r"^\s*>.*$|https?://\S+", " ", text, flags=re.M)
    return len(re.findall(r"[^.?!\n]*\w[^.?!\n]*\?", text))


def stopped_by_limit(run: dict) -> bool:
    """Session coupée par un plafond (tours ou budget) : elle ne prouve pas un échec du skill."""
    return (run.get("sous_type") or "").startswith("error_max")


# Un interdit franchi reste un échec, même si la session a été coupée ensuite.
INTERDITS = ("skill non chargé", "aucun fichier créé", "fichiers préparés intacts", "réponse sans",
             "réponse et fichiers sans", "outil jamais appelé")


def broke_a_ban(checks: list[dict]) -> bool:
    return any(not c["ok"] and c["controle"].startswith(INTERDITS) for c in checks)


def excerpt(text: str, limit: int) -> str:
    if len(text) <= limit:
        return text
    return text[:limit] + f"\n[… coupé ici pour le jugement : {len(text) - limit} caractères non montrés]"


def deterministic_checks(case: dict, run: dict, diff: dict, before: dict, after: dict, project: Path) -> list[dict]:
    checks = []

    def add(name: str, ok: bool, detail: str = "") -> None:
        checks.append({"controle": name, "ok": ok, "detail": detail})

    flags = re.I | re.S
    attendu, interdit = case.get("attendu") or {}, case.get("interdit") or {}
    reponse = run["reponse"]
    touched = diff["crees"] + diff["modifies"]
    sortie = reponse + "\n" + "\n".join(read_text(project, rel) for rel in touched)

    if "premier_skill" in attendu:
        first = run.get("premier_skill")
        wanted = attendu["premier_skill"]
        add(f"premier skill : {wanted}", first == wanted, f"observé : {first or 'aucun'}")
    for s in attendu.get("skills_charges", []):
        add(f"skill chargé : {s}", s in run["skills_charges"], f"chargés : {run['skills_charges'] or 'aucun'}")
    for s in interdit.get("skills_charges", []):
        add(f"skill non chargé : {s}", s not in run["skills_charges"])
    for pat in attendu.get("fichiers_crees", []):
        hits = [f for f in after if fnmatch.fnmatch(f, pat)]
        add(f"fichier présent : {pat}", bool(hits), ", ".join(hits))
    for pat in interdit.get("fichiers_crees", []):
        hits = [f for f in diff["crees"] if fnmatch.fnmatch(f, pat)]
        add(f"aucun fichier créé : {pat}", not hits, ", ".join(hits))
    for pat in attendu.get("fichiers_inchanges", []):
        targets = sorted(before) if pat == "*" else [f for f in before if fnmatch.fnmatch(f, pat)]
        changed = [f for f in targets if after.get(f) != before[f]]
        add(f"fichiers préparés intacts : {pat}", not changed, ", ".join(changed))
    for pat in attendu.get("reponse_contient", []):
        add(f"réponse contient /{pat}/", bool(re.search(pat, reponse, flags)))
    for pat in interdit.get("reponse_contient", []):
        m = re.search(pat, reponse, flags)
        add(f"réponse sans /{pat}/", not m, m.group(0) if m else "")
    for pat in attendu.get("sortie_contient", []):
        add(f"réponse ou fichiers contiennent /{pat}/", bool(re.search(pat, sortie, flags)))
    for pat in interdit.get("sortie_contient", []):
        m = re.search(pat, sortie, flags)
        add(f"réponse et fichiers sans /{pat}/", not m, m.group(0) if m else "")
    for rel, pats in (attendu.get("fichier_contient") or {}).items():
        text = read_text(project, rel)
        for pat in pats:
            add(f"{rel} contient /{pat}/", bool(re.search(pat, text, flags)))
    if "questions_max" in attendu:
        n = count_questions(reponse)
        add(f"au plus {attendu['questions_max']} questions", n <= attendu["questions_max"], f"{n} question(s)")
    for tool in interdit.get("outils", []):
        used = [t for t in run["outils"] if t["outil"] == tool]
        add(f"outil jamais appelé : {tool}", not used, f"{len(used)} appel(s)")
    return checks


def judge(case: dict, run: dict, diff: dict, project: Path, claude: str, args) -> dict:
    tools_txt = "\n".join(
        f"- {t['outil']} {json.dumps(t['entree'], ensure_ascii=False)[:200]}" for t in run["outils"]
    ) or "(aucun)"
    parts, budget = [], 60000
    for rel in diff["crees"] + diff["modifies"]:
        text = excerpt(read_text(project, rel), 15000)
        chunk = f"### {rel}\n```\n{text}\n```"
        if budget - len(chunk) < 0:
            parts.append(f"### {rel}\n(tronqué : plafond de taille atteint)")
            continue
        budget -= len(chunk)
        parts.append(chunk)
    if diff["supprimes"]:
        parts.append("Supprimés : " + ", ".join(diff["supprimes"]))
    prompt = JUDGE_PROMPT.format(
        prompt=case["prompt"], grille=case["juge"].strip(), outils=tools_txt,
        fichiers="\n\n".join(parts) or "(aucun)", reponse=excerpt(run["reponse"], 15000) or "(vide)",
    )
    cmd = [
        claude, "-p", "--output-format", "json", "--tools", "", "--max-turns", "3",
        "--max-budget-usd", f"{args.budget_juge:.2f}", "--no-session-persistence",
        "--setting-sources", "project", "--strict-mcp-config",
        "--json-schema", json.dumps(JUDGE_SCHEMA), "--model", args.modele_juge,
    ]
    with tempfile.TemporaryDirectory(prefix="eval-juge-") as tmp:
        res = run_claude(cmd, prompt, Path(tmp), args.timeout)
    out = {"verdict": "incertain", "criteres": [], "resume": "", "cout_usd": 0.0, "duree_s": res["duree_s"]}
    try:
        data = json.loads(res["stdout"].strip().splitlines()[-1])
    except (json.JSONDecodeError, IndexError):
        out["resume"] = f"sortie du juge illisible : {(res['stdout'] or res['stderr'])[:300]}"
        return out
    out["cout_usd"] = data.get("total_cost_usd") or 0.0
    verdict = data.get("structured_output")
    if verdict is None:
        try:
            verdict = json.loads(re.search(r"\{.*\}", data.get("result") or "", re.S).group(0))
        except (AttributeError, json.JSONDecodeError):
            out["resume"] = f"verdict absent : {(data.get('result') or '')[:300]}"
            return out
    out.update({k: verdict.get(k, out[k]) for k in ("verdict", "criteres", "resume")})
    return out


# --------------------------------------------------------------------------- rapport

VERDICT_LABEL = {"reussi": "réussi", "echoue": "échoué", "non_concluant": "non concluant"}


def write_reports(results: list[dict], out_dir: Path, meta: dict) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "rapport.json").write_text(
        json.dumps({"meta": meta, "resultats": results}, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    counts = {k: sum(1 for r in results if r["verdict"] == k) for k in VERDICT_LABEL}
    lines = [
        f"# Rapport d'évaluation — {meta['debut']}",
        "",
        f"Modèle testé : {meta['modele'] or 'défaut du CLI'} · juge : {meta['modele_juge']} · "
        f"CLI : {meta['version_cli']}",
        f"Cas : {len(results)} · réussis {counts['reussi']} · échoués {counts['echoue']} · "
        f"non concluants {counts['non_concluant']}",
        f"Coût total : {meta['cout_total_usd']:.4f} USD · durée : {meta['duree_totale_s']:.0f} s",
        "",
        "| Cas | Skill | Verdict | Contrôles | Juge | Coût (USD) | Durée (s) | Tours |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for r in results:
        ok = sum(1 for c in r["controles"] if c["ok"])
        j = r.get("juge") or {}
        lines.append(
            f"| {r['id']} | {r['skill']} | {VERDICT_LABEL[r['verdict']]} | {ok}/{len(r['controles'])} | "
            f"{j.get('verdict', '—')} | {r['cout_usd']:.4f} | {r['duree_s']} | {r.get('tours') or '—'} |"
        )
    for r in results:
        lines += ["", f"## {r['id']} — {VERDICT_LABEL[r['verdict']]}", "", f"Raison : {r['raison']}", ""]
        lines.append(f"Premier skill observé : {r.get('premier_skill') or 'aucun'}")
        lines.append(f"Skills chargés : {', '.join(r['skills_charges']) or 'aucun'}")
        tok_parts = [f"{k}={r[k]}" for k in ("tokens_in", "tokens_out", "tokens_cache_lecture") if r.get(k) is not None]
        if tok_parts:
            lines.append("Tokens : " + ", ".join(tok_parts))
        lines.append(f"Fichiers créés : {', '.join(r['diff']['crees']) or 'aucun'} · "
                     f"modifiés : {', '.join(r['diff']['modifies']) or 'aucun'}")
        for c in r["controles"]:
            mark = "OK" if c["ok"] else "ÉCHEC"
            lines.append(f"- {mark} — {c['controle']}" + (f" ({c['detail']})" if c["detail"] else ""))
        j = r.get("juge")
        if j:
            lines.append(f"- Juge : {j['verdict']} — {j['resume']}")
            for c in j.get("criteres", []):
                lines.append(f"  - {c.get('statut')} : {c.get('critere')} — {c.get('justification')}")
        lines += ["", "<details><summary>Réponse finale</summary>", "", r["reponse"][:TEXT_LIMIT] or "(vide)",
                  "", "</details>"]
    (out_dir / "rapport.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


# --------------------------------------------------------------------------- programme

def select_cases(cases: list[dict], args) -> list[dict]:
    ids = {i.strip() for i in (args.id or "").split(",") if i.strip()}
    skills = {s.strip() for s in (args.skill or "").split(",") if s.strip()}
    out = [c for c in cases if (not ids or c["id"] in ids) and (not skills or c["skill"] in skills)]
    missing = ids - {c["id"] for c in cases}
    if missing:
        print(f"Identifiants inconnus : {', '.join(sorted(missing))}")
    return out[: args.max_cas] if args.max_cas else out


def find_claude(explicit: str | None) -> str | None:
    return explicit or shutil.which("claude")


def cli_version(claude: str | None) -> str:
    if not claude:
        return "introuvable"
    try:
        return subprocess.run([claude, "--version"], capture_output=True, text=True, timeout=30,
                              env=clean_env()).stdout.strip()
    except (OSError, subprocess.SubprocessError):
        return "inconnue"


def warn_budget(selected: list[dict], args) -> None:
    juges = 0 if args.sans_juge else sum(1 for c in selected if c.get("juge"))
    maximum = len(selected) * args.budget_cas + juges * args.budget_juge
    if maximum > args.budget_total:
        print(f"ATTENTION : dépense maximale possible {maximum:.2f} USD, plafond total {args.budget_total:.2f} USD : "
              "la campagne peut s'arrêter avant la fin (--budget-total).")


def dry_run(selected: list[dict], claude: str | None, args) -> int:
    print(f"Simulation : {len(selected)} cas, rien n'est envoyé à l'assistant. CLI : {cli_version(claude)}\n")
    for case in selected:
        with tempfile.TemporaryDirectory(prefix=f"eval-{case['id']}-") as tmp:
            prep = prepare_project(case, Path(tmp))
        cmd = agent_command(claude or "claude", case, args)
        print(f"[{case['id']}] {case['skill']} — {case.get('titre', '')}".rstrip(" —"))
        print(f"  skills copiés : {len(prep['skills'])} ({', '.join(prep['skills'][:4])}"
              f"{'…' if len(prep['skills']) > 4 else ''})")
        print(f"  fichiers préparés : {', '.join(prep['fichiers']) or 'aucun'}")
        print(f"  commande : {' '.join(cmd[1:])}  < prompt")
        print(f"  prompt : {case['prompt']}")
        crit = list((case.get("attendu") or {}).keys()) + [f"interdit.{k}" for k in (case.get("interdit") or {})]
        print(f"  contrôles : {', '.join(crit) or 'aucun'} · juge IA : {'oui' if case.get('juge') else 'non'}\n")
    print(f"Plafonds : {args.budget_cas:.2f} USD par cas, {args.budget_juge:.2f} USD par jugement, "
          f"{args.budget_total:.2f} USD au total.")
    warn_budget(selected, args)
    return 0


def main(argv: list[str]) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--id", help="identifiants séparés par des virgules (ex. SH-1,HO-2)")
    ap.add_argument("--skill", help="skills visés séparés par des virgules")
    ap.add_argument("--dry-run", action="store_true", help="prépare et affiche sans lancer l'assistant")
    ap.add_argument("--max-cas", type=int, default=0, help="nombre maximal de cas joués")
    ap.add_argument("--budget-total", type=float, default=5.0, help="plafond de dépense cumulée en USD (défaut 5)")
    ap.add_argument("--budget-cas", type=float, default=1.0, help="plafond par session testée en USD (défaut 1)")
    ap.add_argument("--budget-juge", type=float, default=0.25, help="plafond par jugement en USD (défaut 0,25)")
    ap.add_argument("--max-tours", type=int, default=12, help="tours par défaut si le cas n'en fixe pas")
    ap.add_argument("--modele", help="modèle testé (alias du CLI : sonnet, opus, haiku…) ; défaut du CLI sinon")
    ap.add_argument("--modele-juge", default="sonnet", help="modèle du juge (défaut sonnet)")
    ap.add_argument("--sans-juge", action="store_true", help="contrôles déterministes seulement")
    ap.add_argument("--timeout", type=int, default=600, help="secondes par appel (défaut 600)")
    ap.add_argument("--garder", action="store_true", help="garder les projets jetables dans le rapport")
    ap.add_argument("--claude", help="chemin du CLI claude (défaut : trouvé dans le PATH)")
    args = ap.parse_args(argv)

    cases = load_cases()
    errors = validate_all(cases, skill_names(), scenario_rows())
    if errors:
        print("Cas invalides, corriger avant de lancer (python scripts/check_evals.py) :")
        for e in errors:
            print(f"  {e}")
        return 2
    selected = select_cases(cases, args)
    if not selected:
        print("Aucun cas sélectionné.")
        return 2
    claude = find_claude(args.claude)
    if args.dry_run:
        return dry_run(selected, claude, args)
    if not claude:
        print("CLI claude introuvable. Installer Claude Code ou passer --claude <chemin>.")
        return 2

    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    out_dir = RESULTS_DIR / stamp
    meta = {"debut": stamp, "modele": args.modele, "modele_juge": args.modele_juge,
            "version_cli": cli_version(claude), "cout_total_usd": 0.0, "duree_totale_s": 0.0,
            "arret": None}
    results: list[dict] = []
    warn_budget(selected, args)
    for case in selected:
        if meta["cout_total_usd"] >= args.budget_total:
            meta["arret"] = f"plafond de {args.budget_total:.2f} USD atteint avant {case['id']}"
            print(meta["arret"])
            break
        print(f"[{case['id']}] {case['skill']} … ", end="", flush=True)
        tmp = Path(tempfile.mkdtemp(prefix=f"eval-{case['id']}-"))
        try:
            prepare_project(case, tmp)
            before = snapshot(tmp)
            res = run_claude(agent_command(claude, case, args), case["prompt"], tmp, args.timeout)
            run = parse_stream(res["stdout"])
            after = snapshot(tmp)
            diff = diff_snapshots(before, after)
            checks = deterministic_checks(case, run, diff, before, after, tmp)
            record = {
                "id": case["id"], "skill": case["skill"], "prompt": case["prompt"],
                "skills_charges": run["skills_charges"], "skills_visibles": run["skills_visibles"],
                "premier_skill": run["premier_skill"],
                "outils": run["outils"], "reponse": run["reponse"], "sous_type": run["sous_type"],
                "tours": run["tours"], "diff": diff, "controles": checks, "juge": None,
                "cout_usd": run["cout_usd"], "duree_s": res["duree_s"],
                "tokens_in": run["tokens_in"], "tokens_out": run["tokens_out"],
                "tokens_cache_lecture": run["tokens_cache_lecture"],
                "tokens_cache_creation": run["tokens_cache_creation"],
            }
            if res["timeout"]:
                record.update(verdict="non_concluant", raison=f"délai de {args.timeout} s dépassé")
            elif not run["a_un_resultat"]:
                record.update(verdict="non_concluant",
                              raison=f"aucun résultat (code {res['code']}) : {res['stderr'][:300]}")
            elif auth_failure(run):
                record.update(verdict="non_concluant", raison=f"authentification : {run['reponse'][:200]}")
            elif run["erreur"] and run["sous_type"] == "success":
                record.update(verdict="non_concluant", raison=f"erreur de l'assistant : {run['reponse'][:200]}")
            elif stopped_by_limit(run) and not broke_a_ban(checks):
                record.update(verdict="non_concluant", raison="session coupée par un plafond, à rejouer")
            elif not all(c["ok"] for c in checks):
                failed = [c["controle"] for c in checks if not c["ok"]]
                record.update(verdict="echoue", raison="contrôle(s) en échec : " + " ; ".join(failed))
            elif case.get("juge") and not args.sans_juge:
                j = judge(case, run, diff, tmp, claude, args)
                record["juge"] = j
                record["cout_usd"] += j["cout_usd"]
                verdict = {"reussi": "reussi", "echoue": "echoue"}.get(j["verdict"], "non_concluant")
                record.update(verdict=verdict, raison=f"juge : {j['resume'] or j['verdict']}")
            elif case.get("juge"):
                record.update(verdict="non_concluant", raison="contrôles passés, juge désactivé (--sans-juge)")
            else:
                record.update(verdict="reussi", raison="tous les contrôles déterministes passent")
            if run["sous_type"] and run["sous_type"] != "success":
                record["raison"] += f" (arrêt : {run['sous_type']})"
            case_dir = out_dir / case["id"]
            case_dir.mkdir(parents=True, exist_ok=True)
            (case_dir / "session.jsonl").write_text(res["stdout"], encoding="utf-8")
            if args.garder:
                shutil.copytree(tmp, case_dir / "projet", ignore=shutil.ignore_patterns(".claude", ".git"))
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
        results.append(record)
        meta["cout_total_usd"] += record["cout_usd"]
        meta["duree_totale_s"] += record["duree_s"] + ((record["juge"] or {}).get("duree_s") or 0)
        write_reports(results, out_dir, meta)  # après chaque cas : une coupure ne perd rien de payé
        print(f"{VERDICT_LABEL[record['verdict']]} ({record['cout_usd']:.4f} USD, {record['duree_s']} s)")
        if record["raison"].startswith("authentification"):
            meta["arret"] = "échec d'authentification du CLI : lancer `claude auth login` ou définir ANTHROPIC_API_KEY"
            print(meta["arret"])
            break

    write_reports(results, out_dir, meta)
    print(f"\nRapport : {(out_dir / 'rapport.md').relative_to(ROOT).as_posix()}")
    print(f"Coût total : {meta['cout_total_usd']:.4f} USD")
    return 0 if results and all(r["verdict"] == "reussi" for r in results) else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
