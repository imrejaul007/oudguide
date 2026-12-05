'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  checks,
  states,
  type Review,
  type State,
} from '@/lib/supplier-research';
import { csv } from '@/lib/buyer-math';

type Candidate = {
  id: string;
  name: string;
  source: string;
  market: string;
  task: string;
  discovered: string;
  kind: string;
  lead: string;
  followUp: string;
  screened: string;
};
type Summary = {
  candidate: string;
  state: State;
  revision: number;
  review_by: string | null;
};
const api = '/api/v1/admin/research';
async function read<T>(suffix = ''): Promise<T[]> {
  const res = await fetch(api + suffix, { cache: 'no-store' });
  if (!res.ok) throw Error();
  return (await res.json()).rows;
}
export function ResearchQueue({
  ar,
  candidates,
}: {
  ar: boolean;
  candidates: Candidate[];
}) {
  const t = (e: string, a: string) => (ar ? a : e);
  const labels = {
    new: t('Unreviewed', 'لم يُراجع'),
    reviewing: t('In review', 'قيد المراجعة'),
    hold: t('Needs evidence', 'ينقصه دليل'),
    duplicate: t('Duplicate', 'مكرر'),
    declined: t('Declined', 'مرفوض'),
    ready: t('Ready for editorial decision', 'جاهز للقرار التحريري'),
    due: t('Review due', 'حان موعد المراجعة'),
  };
  const kinds: Record<string, string> = {
    business: t('Business website', 'موقع المنشأة'),
    external: t('Third-party listing', 'دليل خارجي'),
    ambiguous: t('Identity unclear', 'الهوية غير مؤكدة'),
    missing: t('No lead yet', 'لا يوجد مصدر إضافي'),
  };
  const [kind, setKind] = useState('');
  const checkLabels = {
    identity: t('Business identity checked', 'التحقق من هوية المنشأة'),
    location: t(
      'Office and facility locations distinguished',
      'تمييز المقر عن موقع الإنتاج',
    ),
    role: t(
      'Trading or production role checked',
      'التحقق من دور التجارة أو الإنتاج',
    ),
    materials: t('Material claims documented', 'توثيق المواد المعروضة'),
    permission: t(
      'Owner claim and permissions recorded',
      'تسجيل مطالبة المالك والأذونات',
    ),
    duplicates: t(
      'Aliases and duplicate records checked',
      'مراجعة الأسماء البديلة والتكرار',
    ),
  };
  const [rows, setRows] = useState<Summary[] | null>(null),
    [active, select] = useState<Candidate | null>(null),
    [history, setHistory] = useState<Review[]>([]),
    [busy, setBusy] = useState(false),
    [message, say] = useState('');
  const [q, search] = useState(''),
    [market, region] = useState(''),
    [status, filter] = useState('');
  const unavailable = t(
    'Review storage unavailable. Check the database, migration and operator session.',
    'تعذّر الوصول إلى السجلات. تحقق من قاعدة البيانات والتحديث وجلسة الإدارة.',
  );
  async function refresh() {
    try {
      setRows(await read<Summary>());
    } catch {
      setRows(null);
      say(unavailable);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  const today = new Date().toISOString().slice(0, 10);
  const items = candidates
    .map((c) => {
      const row = rows?.find((r) => r.candidate === c.id),
        due = row?.review_by?.slice(0, 10) ?? '';
      return {
        ...c,
        state:
          due && due <= today
            ? ('due' as const)
            : (row?.state ?? ('new' as const)),
        due,
        revision: row?.revision ?? 0,
      };
    })
    .filter(
      (c) =>
        (!market || c.market === market) &&
        (!status || status === c.state) &&
        (!kind || kind === c.kind) &&
        [c.name, c.task, c.followUp, c.lead, c.source]
          .join(' ')
          .toLowerCase()
          .includes(q.toLowerCase().trim()),
    );
  async function open(c: Candidate) {
    setBusy(true);
    say('');
    try {
      const records = await read<Review>('?id=' + encodeURIComponent(c.id));
      setHistory(records);
      select(c);
    } catch {
      say(unavailable);
    } finally {
      setBusy(false);
    }
  }
  const current = history[0];
  async function save(form: HTMLFormElement) {
    if (!active) return;
    const fields = new FormData(form);
    setBusy(true);
    say('');
    try {
      const response = await fetch(api, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(fields),
          checks: fields.getAll('checks'),
          id: active.id,
          revision: current?.revision ?? 0,
        }),
      });
      if (response.status === 409) {
        say(
          t(
            'Another review was saved. Copy your notes, close this record and reopen it.',
            'حُفظت مراجعة أخرى. انسخ ملاحظاتك ثم أغلق السجل وافتحه مجدداً.',
          ),
        );
        return;
      }
      if (response.status === 400) {
        say(
          t(
            'Check the fields. Readiness requires all checks, a public HTTPS source and a future review date.',
            'تحقق من الحقول. الجاهزية تتطلب كل الفحوص ومصدراً عاماً آمناً وموعد مراجعة مستقبلياً.',
          ),
        );
        return;
      }
      if (!response.ok) throw Error();
      select(null);
      say(t('Private review saved.', 'حُفظت المراجعة الخاصة.'));
      await refresh();
    } catch {
      say(unavailable);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="container">
      <div className="og-work">
        <Link href={(ar ? '/ar' : '/en') + '/admin/suppliers'}>
          {t('Supplier accounts', 'حسابات الموردين')}
        </Link>
        <h1>{t('Supplier research', 'مراجعة الموردين المرشحين')}</h1>
        <p>
          {t(
            'The research market is a starting point. Saving a decision never publishes a listing, grants access or sends a request. Keep personal details and confidential documents out of these notes.',
            'سوق البحث نقطة بداية. حفظ القرار لا ينشر الملف ولا يمنح صلاحية ولا يرسل طلباً. لا تضع معلومات شخصية أو وثائق سرية في الملاحظات.',
          )}
        </p>
        <p role="status">{message}</p>
        {active ? (
          <section className="og-panel">
            <button
              disabled={busy}
              onClick={() => {
                select(null);
                say('');
                void refresh();
              }}
            >
              {t('Close without saving', 'إغلاق دون حفظ')}
            </button>
            <h2>{active.name}</h2>
            <p>
              {active.market} · {active.discovered} ·{' '}
              <a href={active.source} target="_blank" rel="noreferrer">
                {t('Discovery source', 'مصدر البحث')}
              </a>
            </p>
            <p lang="en" dir="ltr">
              {active.task}
            </p>
            {active.lead && (
              <aside className="og-panel">
                <strong>
                  {kinds[active.kind]} · {active.screened}
                </strong>
                <p>
                  <a href={active.lead} target="_blank" rel="noreferrer">
                    {t('Inspect source', 'راجع المصدر')} (
                    {new URL(active.lead).hostname})
                  </a>
                </p>
                <p>
                  {t(
                    'Search lead only. Check the original record before recording evidence.',
                    'هذا رابط للبحث فقط. راجع السجل الأصلي قبل توثيق أي دليل.',
                  )}
                </p>
                <p lang="en" dir="ltr">
                  {active.followUp}
                </p>
              </aside>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void save(e.currentTarget);
              }}
            >
              <label>
                {t('Reviewer identifier', 'معرّف المراجع')}
                <input name="reviewer" required maxLength={100} />
              </label>
              <label>
                {t('Primary public evidence URL', 'رابط الدليل العام الأساسي')}
                <input
                  type="url"
                  name="source"
                  maxLength={1200}
                  defaultValue={current?.source}
                />
              </label>
              {checks.map((k) => (
                <div key={k}>
                  <label
                    style={{
                      display: 'inline-flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <input
                      type="checkbox"
                      name="checks"
                      value={k}
                      defaultChecked={current?.checks.includes(k)}
                    />
                    {checkLabels[k]}
                  </label>
                </div>
              ))}
              <label>
                {t(
                  'Evidence, limits and next action',
                  'الأدلة والقيود والخطوة التالية',
                )}
                <textarea
                  rows={5}
                  name="notes"
                  minLength={10}
                  maxLength={2000}
                  required
                />
              </label>
              <label>
                {t('Review again by', 'موعد المراجعة التالية')}
                <input
                  type="date"
                  name="reviewBy"
                  defaultValue={current?.reviewBy}
                />
              </label>
              <label>
                {t('Decision', 'القرار')}
                <select
                  name="state"
                  defaultValue={current?.state ?? 'reviewing'}
                >
                  {states.map((s) => (
                    <option key={s} value={s}>
                      {labels[s]}
                    </option>
                  ))}
                </select>
              </label>
              <button disabled={busy}>
                {t('Save private review', 'حفظ المراجعة الخاصة')}
              </button>
            </form>
            <h3>{t('Decision history', 'سجل القرارات')}</h3>
            {history.map((r) => (
              <details key={r.revision}>
                <summary>
                  {r.recorded.slice(0, 10)} · {labels[r.state]} · {r.reviewer} ·
                  #{r.revision}
                </summary>
                <p>{r.notes}</p>
                <p>{r.source}</p>
                <p>
                  {checks
                    .filter((k) => r.checks.includes(k))
                    .map((k) => checkLabels[k])
                    .join(' · ')}
                </p>
                <p>{r.reviewBy}</p>
              </details>
            ))}
          </section>
        ) : !rows ? (
          <button
            onClick={() => {
              say('');
              void refresh();
            }}
          >
            {t('Reload reviews', 'إعادة تحميل المراجعات')}
          </button>
        ) : (
          <>
            <div className="og-grid">
              <label>
                {t(
                  'Business, source or notes',
                  'المنشأة أو المصدر أو الملاحظات',
                )}
                <input
                  type="search"
                  value={q}
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              <label>
                {t('Research market', 'سوق البحث')}
                <select value={market} onChange={(e) => region(e.target.value)}>
                  <option value="">{t('All', 'الكل')}</option>
                  {[...new Set(candidates.map((c) => c.market))]
                    .sort()
                    .map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                </select>
              </label>
              <label>
                {t('Source type', 'نوع المصدر')}
                <select value={kind} onChange={(e) => setKind(e.target.value)}>
                  <option value="">{t('All', 'الكل')}</option>
                  {Object.entries(kinds).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v} ({candidates.filter((c) => c.kind === k).length})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t('Status', 'الحالة')}
                <select value={status} onChange={(e) => filter(e.target.value)}>
                  <option value="">{t('All', 'الكل')}</option>
                  {Object.entries(labels).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p>
              {items.length} / {candidates.length}
            </p>
            {!!items.length && (
              <a
                download="supplier-progress.csv"
                href={
                  'data:text/csv;charset=utf-8,' +
                  encodeURIComponent('\uFEFF' + csv(items))
                }
              >
                {t('Export filtered progress', 'تنزيل نتائج المراجعة')}
              </a>
            )}
            <div className="og-grid">
              {items.map((c) => (
                <section key={c.id} className="og-panel">
                  <small>
                    {c.market} · {labels[c.state]} · {c.due}
                  </small>
                  <h3>{c.name}</h3>
                  <p>{kinds[c.kind]}</p>
                  <button disabled={busy} onClick={() => void open(c)}>
                    {t('Review', 'مراجعة')}
                  </button>
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
