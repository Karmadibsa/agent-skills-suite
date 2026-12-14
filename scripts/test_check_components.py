#!/usr/bin/env python3
"""Tests du vérificateur de la bibliothèque de composants, sur une bibliothèque temporaire."""
from __future__ import annotations

import contextlib
import io
import json
import tempfile
import unittest
from unittest.mock import patch
from pathlib import Path

import check_components as cc

ENTRY = {
    "slug": "demo-x", "family": "Pointeur", "status": "ready", "name": "Démo X",
    "terms": ["demo x"], "what": "a", "use": "b", "avoid": "c", "phone": "d", "reduced": "e", "keyboard": "f",
    "code": {"css": "x.css", "js": "x.js", "note": "Collez le HTML."},
}
DEMO = '<meta name="viewport" content="width=device-width"><link rel="stylesheet" href="../tokens.css"><link rel="stylesheet" href="x.css"><div data-snippet></div><script src="x.js"></script>'
CSS = ":root { --x: var(--ui-bg, light-dark(#fff, #000)); } @media (prefers-reduced-motion: reduce) { * { animation: none; } }"


class CheckComponentsTest(unittest.TestCase):
    def test_duplicate_fields(self):
        with tempfile.TemporaryDirectory() as tmp:
            catalog = Path(tmp) / "catalog.js"
            catalog.write_text(cc.PREFIX + '[{"slug":"demo","question":"A","question":"B"}]', encoding="utf-8")
            errors = []
            with patch.object(cc, "CATALOG", catalog):
                cc.load_catalog(errors)
            self.assertEqual(errors, ["catalog.js : champ en double « question » dans demo"])

    def run_on(self, entries, files=None):
        with tempfile.TemporaryDirectory() as tmp:
            lib = Path(tmp)
            (lib / "catalog.js").write_text("window.COMPONENT_CATALOG = " + json.dumps(entries) + ";", encoding="utf-8")
            for rel, content in (files or {}).items():
                path = lib / rel
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(content, encoding="utf-8")
            cc.LIB, cc.CATALOG, cc.ROOT = lib, lib / "catalog.js", lib
            out = io.StringIO()
            with contextlib.redirect_stdout(out):
                code = cc.main()
            return code, out.getvalue()

    def files(self, **over):
        base = {"demo-x/demo.html": DEMO, "demo-x/x.css": CSS, "demo-x/x.js": "/* rien */"}
        base.update(over)
        return base

    def test_valid_ready_entry(self):
        code, out = self.run_on([ENTRY], self.files())
        self.assertEqual(code, 0, out)

    def test_missing_shared_tokens(self):
        html = DEMO.replace('<link rel="stylesheet" href="../tokens.css">', '')
        code, out = self.run_on([ENTRY], self.files(**{"demo-x/demo.html": html}))
        self.assertEqual(code, 1)
        self.assertIn("ne charge pas ../tokens.css", out)

    def test_idea_needs_no_folder(self):
        code, out = self.run_on([{**ENTRY, "status": "idea", "code": None}])
        self.assertEqual(code, 0, out)

    def test_empty_field_is_an_error(self):
        code, out = self.run_on([{**ENTRY, "phone": " "}], self.files())
        self.assertEqual(code, 1)
        self.assertIn("phone", out)

    def test_duplicate_slug(self):
        code, out = self.run_on([ENTRY, {**ENTRY, "status": "idea"}], self.files())
        self.assertIn("slug en double", out)

    def test_missing_reduced_motion(self):
        code, out = self.run_on([ENTRY], self.files(**{"demo-x/x.css": ":root { --x: light-dark(#fff, #000); }"}))
        self.assertEqual(code, 1)
        self.assertIn("prefers-reduced-motion", out)

    def test_external_font_is_refused(self):
        css = CSS + ' @font-face { src: url("https://fonts.example.com/f.woff2"); }'
        code, out = self.run_on([ENTRY], self.files(**{"demo-x/x.css": css}))
        self.assertEqual(code, 1)
        self.assertIn("ressource externe", out)

    def test_two_snippets_refused(self):
        code, out = self.run_on([ENTRY], self.files(**{"demo-x/demo.html": DEMO + "<div data-snippet></div>"}))
        self.assertIn("exactement un élément", out)

    def test_trailing_comma_is_invalid_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            lib = Path(tmp)
            (lib / "catalog.js").write_text('window.COMPONENT_CATALOG = [{"slug": "a"},];', encoding="utf-8")
            cc.LIB, cc.CATALOG, cc.ROOT = lib, lib / "catalog.js", lib
            with contextlib.redirect_stdout(io.StringIO()) as out:
                code = cc.main()
            self.assertEqual(code, 1)
            self.assertIn("JSON invalide", out.getvalue())


if __name__ == "__main__":
    unittest.main()
