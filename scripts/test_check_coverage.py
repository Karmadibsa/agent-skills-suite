"""Tests isolés du contrôle de couverture des parcours."""
import json
import subprocess
import sys
import unittest
from pathlib import Path

SKILL_SCRIPTS = Path(__file__).resolve().parents[1] / "skills/ux-fundamentals-audit/scripts"
sys.path.insert(0, str(SKILL_SCRIPTS))
from check_coverage import CHECKS, evaluate, template, unique_keys  # noqa: E402


class CoverageTest(unittest.TestCase):
    def setUp(self):
        self.route = {
            direction: {code: ["satisfait", "exécuté", f"Trace {direction} {code}"] for code in CHECKS}
            for direction in ("aller", "retour")
        }
        self.data = {"liste → fiche": self.route}

    def test_return_is_not_assumed(self):
        del self.route["retour"]
        covered, total, gaps, _ = evaluate(self.data)
        self.assertEqual((covered, total, len(gaps)), (10, 20, 10))
        self.route["sans_retour"] = "Fin de la session sur ce poste"
        self.assertEqual(evaluate(self.data), (10, 10, [], []))

    def test_incomplete_behavioral_proof(self):
        self.route["aller"]["F07"] = ["satisfait", "code", "Animation déclarée dans la CSS"]
        self.route["retour"]["F01"] = ["satisfait", "exécuté", " "]
        self.route["retour"]["F03"] = ["sans objet", "non fait", "Non testé"]
        self.route["retour"]["F08"] = ["inconnu", "non fait", "Navigateur indisponible"]
        covered, total, gaps, _ = evaluate(self.data)
        self.assertEqual((covered, total, len(gaps)), (16, 20, 4))

    def test_coverage_is_independent_of_findings(self):
        self.route["aller"]["F09"] = ["sans objet", "code", "Liste statique sans requête"]
        self.route["retour"]["F03"] = ["écart", "exécuté", "Focus perdu à la fermeture"]
        covered, total, gaps, findings = evaluate(self.data)
        self.assertEqual((covered, total, gaps, len(findings)), (19, 19, [], 1))

    def test_invalid_or_duplicate_keys(self):
        for value in ({}, {"x": {"aller": {"F0": []}}}, {"x": {"retour": {}, "sans_retour": "x"}}):
            with self.assertRaises(ValueError):
                evaluate(value)
        with self.assertRaises(ValueError):
            json.loads('{"x": {}, "x": {}}', object_pairs_hook=unique_keys)

    def test_inventory_preserves_missing_routes(self):
        names = ["liste → fiche", "fiche → erreur"]
        covered, total, gaps, _ = evaluate(self.data, names)
        self.assertEqual((covered, total, len(gaps)), (20, 40, 20))
        self.assertIn("fiche → erreur", gaps[0])
        self.assertEqual(evaluate({}, names)[:2], (0, 40))
        self.assertEqual(evaluate(template(names))[:2], (0, 40))
        for bad in ([], [" "], ["a", "a"], [1], {"nom": "a"}):
            with self.assertRaises(ValueError):
                template(bad)

    def test_unverified_exclusion_is_not_evidence(self):
        self.route["aller"]["F01"] = ["sans objet", "non fait", "Pas de tests disponibles"]
        self.assertEqual(evaluate(self.data)[:2], (19, 20))

    def test_strict_separates_simulated_code_and_observed(self):
        self.route["aller"]["F01"] = ["satisfait", "code", "Contrôle documenté"]
        self.route["aller"]["F09"] = ["satisfait", "simulé", "Panne fictive"]
        self.route["retour"]["F04"] = ["écart", "code", "Bouton sans nom"]
        self.assertEqual(evaluate(self.data)[:2], (20, 20))
        covered, total, gaps, findings = evaluate(self.data, strict=True)
        self.assertEqual((covered, total, len(gaps), len(findings)), (18, 20, 2, 1))

    def test_cli_utf8_and_exit_status(self):
        def run(*args, value):
            return subprocess.run([sys.executable, str(SKILL_SCRIPTS / "check_coverage.py"), *args],
                                  input=value, encoding="utf-8", capture_output=True)
        init = run("--init", "--inventory", "-", value='["Écran → détail"]')
        self.assertEqual(init.returncode, 0, init.stderr)
        self.assertIn("Écran → détail", json.loads(init.stdout))
        partial = run("-", "--json", value=init.stdout)
        self.assertEqual(partial.returncode, 1)
        self.assertEqual(len(json.loads(partial.stdout)["lacunes"]), 20)
        self.assertEqual(run("-", "--strict", value=json.dumps(self.data)).returncode, 0)
        self.assertEqual(run("-", value='{"x":{}, "x":{}}').returncode, 2)


if __name__ == "__main__":
    unittest.main()
