#!/usr/bin/env python3
"""Tests du format des cas (check_evals.py) et des contrôles du banc (run_evals.py), sans assistant."""
from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_evals as ce  # noqa: E402
import run_evals as re_  # noqa: E402

SKILLS = {"start-here", "presentation-html"}
ROWS = {
    "SH-1": {"fichier": "evals/scenarios.md", "ligne": 1, "section": "s", "prompt": "Par où je commence ?", "cellules": []},
    "HO-2": {"fichier": "evals/scenarios.md", "ligne": 2, "section": "s", "prompt": None, "cellules": []},
}


def case(**kw):
    base = {"id": "SH-1", "skill": "start-here", "prompt": "Par où je commence ?",
            "attendu": {"skills_charges": ["start-here"]}, "_fichier": "evals/cases/t.yaml"}
    base.update(kw)
    return base


class ValidateCase(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(ce.validate_case(case(), SKILLS, ROWS), [])

    def test_unknown_first_skill(self):
        errs = ce.validate_case(case(attendu={"premier_skill": "inconnu"}), SKILLS, ROWS)
        self.assertTrue(any("premier_skill" in e for e in errs))

    def test_unknown_skill(self):
        errs = ce.validate_case(case(skill="inexistant"), SKILLS, ROWS)
        self.assertTrue(any("absent de skills/" in e for e in errs))

    def test_id_absent_from_tables(self):
        errs = ce.validate_case(case(id="ZZ-9"), SKILLS, ROWS)
        self.assertTrue(any("aucun tableau" in e for e in errs))

    def test_prompt_diverges(self):
        errs = ce.validate_case(case(prompt="Autre chose"), SKILLS, ROWS)
        self.assertTrue(any("prompt différent" in e for e in errs))
        self.assertEqual(ce.validate_case(case(prompt="Autre", prompt_adapte="raison"), SKILLS, ROWS), [])

    def test_prompt_normalisation(self):
        self.assertEqual(ce.validate_case(case(prompt="Par  où je  commence ?"), SKILLS, ROWS), [])

    def test_unknown_check_key_and_bad_regex(self):
        errs = ce.validate_case(case(attendu={"reponse_contient": ["("], "inconnu": []}), SKILLS, ROWS)
        self.assertTrue(any("clé inconnue" in e for e in errs))
        self.assertTrue(any("expression régulière invalide" in e for e in errs))

    def test_path_escape_refused(self):
        errs = ce.validate_case(case(contexte={"fichiers": {"../x": "a"}}), SKILLS, ROWS)
        self.assertTrue(any("chemin interdit" in e for e in errs))

    def test_no_criteria(self):
        errs = ce.validate_case(case(attendu={}), SKILLS, ROWS)
        self.assertTrue(any("aucun critère" in e for e in errs))

    def test_duplicate_ids(self):
        errs = ce.validate_all([case(), case()], SKILLS, ROWS)
        self.assertTrue(any("déjà utilisé" in e for e in errs))


class RepositoryCases(unittest.TestCase):
    def test_repository_cases_are_valid(self):
        errs = ce.validate_all(ce.load_cases(), ce.skill_names(), ce.scenario_rows())
        self.assertEqual(errs, [])


def stream(*events):
    return "\n".join(json.dumps(e) for e in events)


class ParseAndCheck(unittest.TestCase):
    def test_first_skill_is_not_alphabetical(self):
        for log, wanted, ok in [(self.out, "start-here", True),
                                (self.out, "presentation-html", False),
                                ("", "start-here", False)]:
            run = re_.parse_stream(log)
            checks = re_.deterministic_checks(case(attendu={"premier_skill": wanted}), run,
                                              {"crees": [], "modifies": []}, {}, {}, Path("."))
            self.assertEqual([c["ok"] for c in checks], [ok])


    def setUp(self):
        self.out = stream(
            {"type": "system", "subtype": "init", "skills": ["start-here"]},
            {"type": "assistant", "message": {"content": [
                {"type": "tool_use", "name": "Skill", "input": {"skill": "start-here"}},
                {"type": "tool_use", "name": "Read",
                 "input": {"file_path": "C:\\tmp\\p\\.claude\\skills\\presentation-html\\SKILL.md"}},
                {"type": "tool_use", "name": "Write", "input": {"file_path": ".agents/profile.md"}},
            ]}},
            {"type": "result", "subtype": "success", "is_error": False, "num_turns": 3,
             "total_cost_usd": 0.12, "result": "Stade : idée. Je recommande project-discovery-validation. "
                                               "Quel budget ? Données sensibles ?"},
        )

    def test_parse(self):
        run = re_.parse_stream(self.out)
        self.assertEqual(run["skills_charges"], ["presentation-html", "start-here"])
        self.assertEqual(run["cout_usd"], 0.12)
        self.assertEqual(run["tours"], 3)
        self.assertFalse(re_.auth_failure(run))

    def test_auth_failure(self):
        run = re_.parse_stream(stream({"type": "result", "subtype": "success", "is_error": True,
                                       "result": "Failed to authenticate: OAuth session expired"}))
        self.assertTrue(re_.auth_failure(run))

    def test_checks(self):
        run = re_.parse_stream(self.out)
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "src").mkdir()
            (root / "src" / "a.py").write_text("x = 1", encoding="utf-8")
            before = re_.snapshot(root)
            (root / ".agents").mkdir()
            (root / ".agents" / "profile.md").write_text("Stade : idée", encoding="utf-8")
            (root / "index.html").write_text("<h1>x</h1>", encoding="utf-8")
            after = re_.snapshot(root)
            diff = re_.diff_snapshots(before, after)
            c = {
                "attendu": {
                    "skills_charges": ["start-here"],
                    "fichiers_crees": [".agents/profile.md"],
                    "fichiers_inchanges": ["*"],
                    "reponse_contient": ["project-discovery-validation"],
                    "fichier_contient": {".agents/profile.md": ["id[ée]e"]},
                    "questions_max": 2,
                    "sortie_contient": ["<h1>"],
                },
                "interdit": {"fichiers_crees": ["*.html"], "outils": ["Bash"], "reponse_contient": ["SIREN"]},
            }
            checks = re_.deterministic_checks(c, run, diff, before, after, root)
        failed = [x["controle"] for x in checks if not x["ok"]]
        self.assertEqual(failed, ["aucun fichier créé : *.html"])
        self.assertEqual(len(checks), 10)

    def test_count_questions(self):
        self.assertEqual(re_.count_questions("Quel budget ? Et la rigueur ?\nOk."), 2)


class Prepare(unittest.TestCase):
    def test_partial_skill_copy(self):
        with tempfile.TemporaryDirectory() as tmp:
            c = {"id": "HO-5", "contexte": {"skills": ["start-here:SKILL.md"], "profil": "p",
                                            "fichiers": {"a/b.txt": "x"}}}
            prep = re_.prepare_project(c, Path(tmp))
            self.assertTrue((Path(tmp) / ".claude/skills/start-here/SKILL.md").is_file())
            self.assertFalse((Path(tmp) / ".claude/skills/start-here/references").exists())
            self.assertEqual(prep["fichiers"], [".agents/profile.md", "a/b.txt"])

    def test_clean_env_strips_host_session(self):
        import os
        os.environ["CLAUDECODE"] = "1"
        os.environ["ANTHROPIC_API_KEY_TEST_ONLY"] = "garde"
        try:
            env = re_.clean_env()
            self.assertNotIn("CLAUDECODE", env)
            self.assertIn("ANTHROPIC_API_KEY_TEST_ONLY", env)
        finally:
            del os.environ["CLAUDECODE"], os.environ["ANTHROPIC_API_KEY_TEST_ONLY"]

    def test_questions_posees_seulement(self):
        texte = ("Remplacer « Êtes-vous sûr ? » par un nom.\n> Citation ?\n```\na ? b : c\n```\n"
                 "Voir https://exemple.test/?q=1\nQuel est le public ? Et le délai ?")
        self.assertEqual(re_.count_questions(texte), 2)

    def test_session_coupee(self):
        self.assertTrue(re_.stopped_by_limit({"sous_type": "error_max_turns"}))
        self.assertTrue(re_.stopped_by_limit({"sous_type": "error_max_budget_usd"}))
        self.assertFalse(re_.stopped_by_limit({"sous_type": "success"}))
        self.assertFalse(re_.stopped_by_limit({"sous_type": None}))
        self.assertTrue(re_.broke_a_ban([{"controle": "outil jamais appelé : Write", "ok": False}]))
        self.assertFalse(re_.broke_a_ban([{"controle": "réponse contient /a/", "ok": False}]))

    def test_extrait_annonce_la_coupe(self):
        self.assertEqual(re_.excerpt("abc", 5), "abc")
        self.assertIn("5 caractères non montrés", re_.excerpt("a" * 10, 5))


if __name__ == "__main__":
    unittest.main(verbosity=1)
