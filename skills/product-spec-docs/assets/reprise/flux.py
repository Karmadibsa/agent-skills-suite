"""Simulation locale, données fictives, aucune connexion à GLPI."""
import argparse
from datetime import datetime, timezone
import json
import sys
from uuid import uuid4

ROUTES = {"lire": "GET /flux", "ajouter": "POST /flux"}
ERREURS = {
    "FLOW-GLPI-UNAVAILABLE": (503, "Lecture indisponible. Réessayez plus tard.", "incident-glpi"),
    "FLOW-SAME-ENDPOINT": (422, "Choisissez une destination différente.", "corriger-flux"),
}


def erreur(code, operation):
    status, title, aide = ERREURS[code]
    trace = uuid4().hex
    event = dict(timestamp=datetime.now(timezone.utc).isoformat(), code=code,
                 composant="GLPI" if status == 503 else "flux", niveau="warning",
                 operation=operation, traceId=trace)
    print(json.dumps(event), file=sys.stderr)
    return status, dict(type="urn:flux:" + code.lower(), title=title, status=status,
                        code=code, traceId=trace, aide="#" + aide)


def executer(operation, source=None, destination=None, panne=False):
    if operation == "lire":
        if panne:
            return erreur("FLOW-GLPI-UNAVAILABLE", operation)
        return 200, [{"source": "CRM", "destination": "ERP"}]
    if operation != "ajouter" or not source or not destination:
        raise ValueError("Commande ou application manquante")
    if source == destination:
        return erreur("FLOW-SAME-ENDPOINT", operation)
    return 201, dict(source=source, destination=destination)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="operation", required=True)
    commands.add_parser("lire").add_argument("--panne", action="store_true")
    create = commands.add_parser("ajouter")
    create.add_argument("source")
    create.add_argument("destination")
    status, body = executer(**vars(parser.parse_args()))
    print(status, json.dumps(body, ensure_ascii=False))
    sys.exit(int(status >= 400))
