import runpy
import unittest
from pathlib import Path

score = runpy.run_path(str(Path(__file__).resolve().parents[1] / 'scripts/search-citations.py'))['score']


class CitationTests(unittest.TestCase):
    def test_only_actual_links_count_once(self):
        row = dict(id='1', prompt='oud', date='2026-12-06', market='AE', language='ar',
                   model='test', run='1', valid='yes', mentioned='yes', evidence='local capture',
                   cited_urls='https://oudguide.com.example.org/ https://agarwoodguide.com/')
        rows = [row, dict(row, run='2', mentioned='no', cited_urls='https://www.oudguide.com/en https://oudguide.com/ar'),
                dict(row, run='3', valid='no'), dict(row, valid='')]
        self.assertEqual(list(score(rows, {'1':'oud'}).values()), [[2, 1, 1, 1]])
        with self.assertRaises(ValueError):
            score([row, row], {'1':'oud'})


if __name__ == '__main__':
    unittest.main()
