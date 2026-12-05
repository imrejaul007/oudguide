"""Regenerate the operator candidate list from the reviewed research CSV."""
import csv
import json
import re
from pathlib import Path
from urllib.parse import urlparse

root = Path(__file__).resolve().parents[1]
with (root / 'docs/supplier-research-2026-12-05.csv').open(encoding='utf8') as source:
    rows = list(csv.DictReader(source))
items = []
seen = set()
for row in rows:
    key = re.sub('[^a-z0-9]+', '-', (row['research_market']+'-'+row['candidate']).lower()).strip('-')
    url = urlparse(row['discovery_source'])
    if key in seen or url.scheme != 'https' or not url.hostname or row['status'] != 'unconfirmed_do_not_route':
        raise ValueError(key)
    seen.add(key)
    items.append(dict(id=key, market=row['research_market'], name=row['candidate'],
                      source=row['discovery_source'], task=row['next_check'], discovered=row['reviewed_on']))
(root / 'apps/web/src/data/supplier-candidates.json').write_text(
    json.dumps(items, indent=2, ensure_ascii=False)+'\n', encoding='utf8')
