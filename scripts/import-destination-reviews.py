"""Validate a completed editorial CSV against the current bilingual edition."""
import argparse, csv, io, json, subprocess, datetime, pathlib
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('csv')
parser.add_argument('--apply',action='store_true')
args=parser.parse_args()
path=pathlib.Path('apps/web/src/data/destination-reviews.json')
ledger=json.loads(path.read_text())
current=subprocess.check_output(['node','--experimental-strip-types','scripts/arabic-destination-review.mjs']).decode('utf-8-sig')
expected={r['iso']:r for r in csv.DictReader(io.StringIO(current))}
seen=set()
count=0
with open(args.csv,encoding='utf-8-sig',newline='') as f:
 for row in csv.DictReader(f):
  iso=row['iso']
  if iso in seen or iso not in expected: raise ValueError('Duplicate or unknown ISO '+iso)
  seen.add(iso)
  decision=row['decision'].strip().lower()
  if not decision: continue
  if decision not in ('approve','revise'): raise ValueError('Invalid decision '+iso)
  if any(row[k]!=v for k,v in expected[iso].items() if k not in ('status','decision','corrections','reviewer','date','evidence')):
   raise ValueError('Stale or edited source '+iso)
  if decision=='revise':
   ledger.pop(iso,None)
  else:
   record={k:row[k].strip() for k in ('digest','reviewer','date','evidence')}
   day=datetime.date.fromisoformat(record['date'])
   if (row['corrections'].strip() or not all(record.values()) or record['date']!=day.isoformat()
       or not datetime.date(2026,12,17)<=day<=datetime.date.today()):
    raise ValueError('Incomplete approval or unresolved edits '+iso)
   ledger[iso]=record
  count+=1
if args.apply and count:
 tmp=path.with_suffix('.tmp')
 tmp.write_text(json.dumps(ledger,ensure_ascii=False,sort_keys=True,indent=2)+'\n')
 tmp.replace(path)
print(count,'decisions', 'applied' if args.apply else 'validated')
