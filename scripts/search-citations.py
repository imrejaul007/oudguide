"""Create a blank prompt panel or score recorded answers by market and model."""
import argparse
import csv
import datetime
import sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit

panel = Path(__file__).resolve().parents[1] / 'docs/global-search/queries.csv'
fields = 'id prompt date market language model run valid mentioned cited_urls evidence'.split()


def own(url):
    parsed = urlsplit(url)
    if parsed.scheme not in ('http', 'https') or not parsed.hostname:
        raise ValueError('Expected a full citation URL')
    return parsed.hostname.lower() in ('oudguide.com', 'www.oudguide.com')


def score(rows, prompts):
    groups, seen = defaultdict(lambda: [0, 0, 0, 0]), set()
    for r in rows:
        if not r['valid'].strip():
            continue
        if r['prompt'] != prompts[r['id']]:
            raise ValueError('Prompt changed. Keep a separate panel for variants.')
        date = datetime.date.fromisoformat(r['date'])
        group = tuple(r[k].strip() for k in ('market', 'language', 'model'))
        key = (date, *group, r['id'], r['run'])
        if not all(group) or not r['run'] or key in seen:
            raise ValueError(f'Missing or duplicate run information {key}')
        seen.add(key)
        counts = groups[group]
        if r['valid'] == 'no':
            counts[3] += 1
            continue
        if r['valid'] != 'yes' or r['mentioned'] not in ('yes', 'no') or not r['evidence'].strip():
            raise ValueError(f'Use yes/no flags and retain answer evidence for {key}')
        hits = [own(url) for url in r['cited_urls'].split()]
        counts[0] += 1
        counts[1] += int(r['mentioned'] == 'yes')
        counts[2] += int(any(hits))
    return groups


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('results', nargs='?', help='Completed panel CSV. Omit to print a blank panel.')
    args = parser.parse_args()
    with panel.open(encoding='utf-8') as f:
        prompts = {r['id']: r['tested_query'] for r in csv.DictReader(f)}
    writer = csv.writer(sys.stdout)
    if not args.results:
        writer.writerow(fields)
        for key, prompt in prompts.items():
            for run in range(1, 4):
                writer.writerow([key, prompt, '', '', '', '', run, '', '', '', ''])
        return
    with open(args.results, encoding='utf-8-sig') as f:
        groups = score(csv.DictReader(f), prompts)
    writer.writerow(['market', 'language', 'model', 'valid', 'mentions', 'linked', 'failed', 'mention_rate', 'citation_rate'])
    for group, (n, mentions, links, failed) in sorted(groups.items()):
        writer.writerow([*group, n, mentions, links, failed, mentions/n if n else '', links/n if n else ''])


if __name__ == '__main__':
    main()
