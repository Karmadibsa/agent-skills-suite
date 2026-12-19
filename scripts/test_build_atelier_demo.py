import json, unittest
import build_atelier_demo as b


class T(unittest.TestCase):
    def test_slugs_uniques_et_demos(self):
        items = b.load()
        self.assertEqual(len(items), len({i["slug"] for i in items}))
        self.assertGreaterEqual(len(items), 21)

    def test_data_a_jour(self):
        self.assertEqual(b.OUT.read_text(encoding="utf-8"), b.render(b.load()))


if __name__ == "__main__":
    unittest.main()
