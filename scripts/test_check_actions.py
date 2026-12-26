#!/usr/bin/env python3
"""Tests de check_actions.py : chaque règle refuse un cas fautif et laisse passer le cas correct."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_actions import controler  # noqa: E402

SHA = "11d5960a326750d5838078e36cf38b85af677262"


def workflow(etape: str) -> str:
    return "on: push\njobs:\n  a:\n    runs-on: ubuntu-latest\n    steps:\n" + etape


class Controle(unittest.TestCase):
    def verifier(self, etape, attendu):
        r = controler(workflow(etape))
        if attendu:
            self.assertEqual(len(r), 1, (etape, r))
            self.assertIn(attendu, r[0])
        else:
            self.assertEqual(r, [], etape)

    def test_actions(self):
        self.verifier(f"      - uses: actions/checkout@{SHA} # v4.4.0\n", None)
        self.verifier("      - uses: ./.github/actions/local\n", None)
        for ref in ("v4", "main", SHA[:12]):
            self.verifier(f"      - uses: actions/checkout@{ref} # v4.4.0\n", "SHA complet")
        self.verifier(f"      - name: x\n        uses: actions/checkout@{SHA}\n", "commentaire")

    def test_valeurs_externes(self):
        for v in ("inputs.url", "github.event.issue.title", "github.head_ref"):
            self.verifier(f"      - run: echo ${{{{ {v} }}}}\n", "passer par env")
        self.verifier("      - env:\n          URL: ${{ inputs.url }}\n        run: echo \"$URL\"\n", None)
        self.verifier("      - run: echo ${{ github.sha }}\n", None)

    def test_paquets(self):
        self.verifier("      - run: python -m pip install pyyaml==6.0.2\n", None)
        self.verifier("      - run: npm install --no-save @anthropic-ai/claude-code@2.1.286\n", None)
        self.verifier("      - run: pip install pyyaml\n", "sans version exacte")
        self.verifier("      - run: npm install -g playwright@latest\n", "sans version exacte")


if __name__ == "__main__":
    unittest.main()
