"""Tests de régression du vérificateur. Usage : python scripts/test_check_skills.py"""
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import check_skills as c  # noqa: E402
from check_links import check_links


class MarkdownLinks(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.source = self.root / "docs" / "guide.md"
        self.source.parent.mkdir()
        (self.root / "mon guide.md").write_text("# Étape 1\n## Suite\n## Suite", encoding="utf-8")

    def errors(self, body):
        self.source.write_text(body, encoding="utf-8")
        return list(check_links(self.root, [self.source]))

    def test_valid(self):
        self.assertEqual(self.errors('# Page\n[lien](#page) [a](../mon%20guide.md#%C3%A9tape-1) '
                                     '[b](<../mon guide.md#suite-1> "Titre")'), [])

    def test_missing(self):
        errors = self.errors("Exemple\n[ici](absent.md) ![image](image.svg)\n[ref]: autre.md")
        self.assertEqual(len(errors), 3)
        self.assertIn("docs/guide.md:2:", errors[0])

    def test_dead_fragment(self):
        self.assertIn("ancre introuvable", self.errors("[ici](../mon%20guide.md#perdu)")[0])

    def test_fences_and_external(self):
        self.assertEqual(self.errors("~~~~md\n[x](absent)\n~~~\n[x](absent)\n~~~~\n"
                                     "```\n[x](absent)\n```\n`[x](absent)` "
                                     "[a](https://exemple.fr) [b](mailto:test@example.org)"), [])

    def test_reject_outside_root(self):
        self.assertEqual(len(self.errors("[x](../../)")), 1)


def test_yaml_invalide_detecte() -> None:
    # Cas réel : « Triggers: » dans une description non citée cassait le YAML de start-here.
    fm = c.frontmatter("---\nname: x\ndescription: a b. Triggers: c\n---\n")
    assert fm is not None and "__error__" in fm, fm


def test_yaml_valide_accepte() -> None:
    fm = c.frontmatter('---\nname: x\ndescription: "a b. Triggers: c"\nmetadata:\n  version: "1.0.0"\n---\n')
    assert fm == {"name": "x", "description": "a b. Triggers: c"}, fm


def test_tableau_aplati_detecte() -> None:
    text = "\n\n".join(["Colonne A", "Colonne B", "Colonne C", "val 1", "val 2", "val 3"])
    assert c.flattened_runs(text) == [1]


def test_estimation_tokens() -> None:
    assert c.estimate_tokens("un deux trois quatre cinq") == 6


def test_doublon_id_registre_detecte() -> None:
    sample = "| ACC-01 | [N1] | Règle 1 |\n| ACC-02 | [N1] | Règle 2 |\n| ACC-01 | [N1] | Doublon |"
    assert c.duplicate_registry_ids(sample) == ["ACC-01"]


def test_tier1_et_file_budget() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        s1 = root / "alpha"
        s1.mkdir()
        (s1 / "SKILL.md").write_text("---\nname: alpha\ndescription: Un skill de test.\n---\n# Contenu\n", encoding="utf-8")
        s2 = root / "beta"
        s2.mkdir()
        (s2 / "SKILL.md").write_text("---\nname: beta\ndescription: Deuxième description courte.\n---\n# Suite\n", encoding="utf-8")
        rows, (tc, tw, tt) = c.tier1_budget([s1, s2])
        assert len(rows) == 2
        assert tc == sum(r[1] for r in rows)
        assert tw == sum(r[2] for r in rows)
        assert tt == sum(r[3] for r in rows)
        l, ch, w, tok = c.file_budget(s1 / "SKILL.md")
        assert l >= 5 and ch > 0 and w > 0 and tok > 0


def test_build_index_compact_et_backticks() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        s = root / "brand-demo"
        s.mkdir()
        desc = "DESCRIPTION_UNIQUE_TIER1_NE_PAS_RECOPIER"
        (s / "SKILL.md").write_text(
            f"---\nname: brand-demo\ndescription: {desc}\n---\n"
            "| Fiche | Contenu | Quand |\n"
            "| --- | --- | --- |\n"
            "| `references/01-guide.md` | Guide compact | Toujours |\n",
            encoding="utf-8",
        )
        idx = c.build_index([s])
        assert "## brand-demo" in idx
        assert "| `references/01-guide.md` |" in idx
        assert desc not in idx


if __name__ == "__main__":
    if c.yaml is None:
        print("PyYAML requis : pip install pyyaml")
        sys.exit(1)
    tests = [v for k, v in dict(globals()).items() if k.startswith("test_")]
    for t in tests:
        t()
    print(f"{len(tests)} tests réussis.")
    unittest.main()
