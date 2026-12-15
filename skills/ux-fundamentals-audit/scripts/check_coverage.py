"""Vérifie la traçabilité d'un audit de parcours, sans accès réseau ni écriture."""
import argparse
import json
import sys
from pathlib import Path

CHECKS = tuple(f"F{i:02}" for i in range(1, 11))
MODES = {"exécuté", "simulé", "code", "non fait"}
RESULTS = {"satisfait", "écart", "inconnu", "sans objet"}


def unique_keys(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError(f"Clé en double : {key}")
        obj[key] = value
    return obj


def inventory(names):
    """Conserve une liste indépendante des observations, définie avant les essais."""
    if not isinstance(names, list) or not names:
        raise ValueError("L’inventaire doit être une liste non vide de trajets")
    seen = set()
    for name in names:
        if not isinstance(name, str) or not name.strip() or name != name.strip() or name in seen:
            raise ValueError("Chaque trajet doit avoir un nom unique, sans espaces aux extrémités")
        seen.add(name)
    return names


def template(names):
    return {
        name: {
            direction: {code: ["inconnu", "non fait", ""] for code in CHECKS}
            for direction in ("aller", "retour")
        }
        for name in inventory(names)
    }


def evaluate(routes, expected=None, strict=False):
    """Chaque trajet est décrit dans les deux sens, ou justifié sans retour."""
    if not isinstance(routes, dict) or (not routes and expected is None):
        raise ValueError("Inventaire vide ou invalide")
    if expected is not None:
        # Une ligne oubliée reste au dénominateur, y compris si le JSON est vide.
        routes = {**dict.fromkeys(inventory(expected), {}), **routes}
    gaps, findings = [], []
    covered = applicable = 0
    for name, route in routes.items():
        if not isinstance(name, str) or not name.strip() or not isinstance(route, dict):
            raise ValueError("Parcours sans nom ou invalide")
        extra = set(route) - {"aller", "retour", "sans_retour"}
        if extra or ("retour" in route and "sans_retour" in route):
            raise ValueError(f"{name} : sens inconnus ou incompatibles {sorted(extra)}")
        if "sans_retour" in route and not isinstance(route["sans_retour"], str):
            raise ValueError(f"{name} : justification de l’absence de retour invalide")
        for direction in ("aller", "retour"):
            reason = route.get("sans_retour")
            if direction == "retour" and isinstance(reason, str) and reason.strip():
                continue
            label = f"{name} / {direction}"
            cells = route.get(direction, {})
            if not isinstance(cells, dict) or set(cells) - set(CHECKS):
                raise ValueError(f"{label} : contrôles invalides")
            for code in CHECKS:
                key = f"{label} / {code}"
                cell = cells.get(code)
                if not isinstance(cell, list) or len(cell) != 3 or not all(isinstance(v, str) for v in cell):
                    gaps.append(f"{key} : ligne manquante ou invalide")
                    applicable += 1
                    continue
                result, mode, evidence = (v.strip() for v in cell)
                if result not in RESULTS or mode not in MODES:
                    raise ValueError(f"{key} : résultat ou mode invalide")
                if (result == "sans objet" and evidence and mode != "non fait"
                        and code not in {"F03", "F07", "F10"}):
                    continue
                applicable += 1
                if result == "écart":
                    findings.append(key)
                if not evidence:
                    gaps.append(f"{key} : preuve ou raison absente")
                elif result in {"inconnu", "sans objet"} or mode == "non fait":
                    gaps.append(f"{key} : à vérifier ({evidence})")
                elif result == "satisfait" and mode == "code" and code != "F01":
                    gaps.append(f"{key} : comportement non observé")
                elif strict and result == "satisfait" and mode != "exécuté":
                    gaps.append(f"{key} : preuve {mode}, essai exécuté requis en mode strict")
                else:
                    covered += 1
    return covered, applicable, gaps, findings


def read_json(path):
    raw = sys.stdin.buffer.read() if path == "-" else Path(path).read_bytes()
    return json.loads(raw.decode("utf-8-sig"), object_pairs_hook=unique_keys)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("matrice", nargs="?", help="Fichier JSON ou - pour lire l'entrée standard")
    parser.add_argument("--inventory", metavar="JSON", help="Liste JSON des trajets attendus")
    parser.add_argument("--init", action="store_true", help="Préparer une matrice vide à partir de --inventory")
    parser.add_argument("--strict", action="store_true", help="Exiger un essai exécuté pour chaque satisfaction")
    parser.add_argument("--json", action="store_true", help="Bilan JSON pour intégration continue")
    args = parser.parse_args()
    if args.init and (not args.inventory or args.matrice or args.strict or args.json):
        parser.error("--init s’utilise avec --inventory seul")
    if not args.init and not args.matrice:
        parser.error("Indiquer une matrice ou utiliser --init avec --inventory")
    if args.inventory == args.matrice == "-":
        parser.error("Un seul document peut être lu sur l’entrée standard")
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        expected = read_json(args.inventory) if args.inventory else None
        if args.inventory:
            inventory(expected)
        if args.init:
            print(json.dumps(template(expected), indent=2, ensure_ascii=False))
            return 0
        results = evaluate(read_json(args.matrice), expected, args.strict)
    except (OSError, ValueError) as error:
        print(f"Matrice invalide : {error}", file=sys.stderr)
        return 2
    covered, applicable, gaps, findings = results
    status = int(bool(gaps or findings))
    if args.json:
        print(json.dumps({
            "inventaire_separe": expected is not None, "strict": args.strict,
            "verifies": covered, "applicables": applicable, "lacunes": gaps,
            "ecarts": findings,
        }, ensure_ascii=False, indent=2))
        return status
    print(f"Couverture {'partielle' if gaps else 'complète'} sur l’inventaire fourni "
          f"({covered}/{applicable}). Écarts déclarés : {len(findings)}.")
    for gap in gaps:
        print(gap)
    for finding in findings:
        print(f"Écart : {finding}")
    if expected is None:
        print("Inventaire déduit de la matrice. Les trajets entièrement omis ne sont pas détectables.")
    return status


if __name__ == "__main__":
    sys.exit(main())
