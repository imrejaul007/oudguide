import { fieldCheck } from '@/lib/field-checks';
import { answerUpdated } from '@/lib/search-copy';
import { gramsPerUnit } from '@/lib/buyer-math';
import { OudUnitConverter } from './tools/oud-unit-converter';

export function AnswerContext({
  slug,
  locale,
}: {
  slug: string;
  locale: string;
}) {
  const date = answerUpdated(slug, locale);
  const check = fieldCheck(slug);
  if (!date && !check) return null;
  const ar = locale === 'ar';
  const fmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 4 });
  return (
    <aside style={{ marginBlock: '1.5rem' }}>
      {date && <small>
        {ar ? 'تحديث الإجابة' : 'Answer updated'}{' '}
        <time dateTime={date}>{date}</time>
      </small>}
      {check && <section id="buyer-check" style={{marginBlock:18,overflowWrap:'anywhere'}}>
        <h2>{check.title[ar ? 1 : 0]}</h2>
        <ul>{check.steps.map(([en,arabic])=><li key={en} style={{marginBlock:8}}>{ar ? arabic : en}</li>)}</ul>
        <p>
          {check.source && <a href={check.source[0]}>{check.source[1]}</a>}
          {!slug.startsWith('buying/in/') && <a href={'/'+locale+'/'+check.next}>{check.label[ar ? 1 : 0]}</a>}
          {check.market && <>{check.source && " · "}<a href={'/'+locale+'/rfq?market='+check.market+'&family=oud%20oil&samples=yes'}>
            {ar ? 'جهّز طلب عينة دهن من هذا السوق' : 'Prepare an oil sample brief for this market'}</a></>}
        </p>

      </section>}
      {slug.startsWith('buying/in/') ? (
        <nav aria-label={ar ? 'أدوات الشراء' : 'Buying resources'}>
          {slug === 'buying/in/saudi-arabia' && <>
            <a href={`/${locale}/market/saudi-arabia`}>{ar ? 'أسعار العود بالريال' : 'Saudi prices by pack weight'}</a>{' · '}
          </>}
          <a href={`/${locale}/tools`}>{ar ? 'قارن تكلفة العروض' : 'Compare delivered prices'}</a>
          {' · '}
          <a href={`/${locale}/guides/trade/agarwood-documentation`}>{ar ? 'وثائق تجارة العود' : 'Check shipment records'}</a>
          {' · '}
          <a href={`/${locale}/b2b/quote`}>{ar ? 'اطلب عرض سعر خاصاً' : 'Request a private quote'}</a>
        </nav>
      ) : slug === 'glossary/tola' ? (
        <>
          <h2>{ar ? 'أوزان دهن العود الشائعة' : 'Common oud oil weights'}</h2>
          <table
            style={{ width: '100%', textAlign: 'start', marginBottom: 20 }}
          >
            <caption>
              {ar
                ? 'الأونصة هنا وحدة وزن عادية وليست أونصة سائلة أو أونصة تروي.'
                : 'These are ordinary weight ounces. Fluid and troy ounces use different measures.'}
            </caption>
            <thead>
              <tr>
                <th scope="col">{ar ? 'تولة' : 'Tola'}</th>
                <th scope="col">{ar ? 'غرام' : 'Grams'}</th>
                <th scope="col">{ar ? 'أونصة' : 'Ounces'}</th>
              </tr>
            </thead>
            <tbody>
              {[0.25, 0.5, 1, 2, 5, 10].map((n) => {
                const g = n * gramsPerUnit.tola;
                return (
                  <tr key={n}>
                    <th scope="row">{fmt.format(n)}</th>
                    <td>{fmt.format(g)}</td>
                    <td>{fmt.format(g / gramsPerUnit.oz)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <OudUnitConverter locale={locale} />
        </>
      ) : slug.startsWith('glossary/') ? (
        <p>
          <a href={'/' + locale + '/glossary'}>
            {ar ? 'قارن مصطلحات العود' : 'Compare oud trade terms'}
          </a>{' '}
          ·{' '}
          <a href={'/' + locale + '/guides/trade/agarwood-documentation'}>
            {ar ? 'التحقق من وثائق الدفعة' : 'Check lot documents'}
          </a>
        </p>
      ) : slug === 'using-oud/how-to-burn-oud-and-bakhoor' ? null : slug.startsWith('using-oud/') ? (
        <p>
          {ar
            ? 'سجّل تاريخ الفتح وحالة العبوة والرائحة لتقارنها لاحقاً.'
            : 'Record the opening date, seal condition and aroma so you can compare the same batch later.'}{' '}
          <a href={'/' + locale + '/collection'}>
            {ar ? 'مجموعتي' : 'Open my collection'}
          </a>
        </p>
      ) : (
        <p>
          <a href="https://cites.org/eng/parties/country-profiles/national-authorities">
            {ar
              ? 'راجع سلطات سايتس في بلدَي التصدير والاستيراد'
              : 'Check the CITES authorities for both ends of the shipment'}
          </a>{' '}
          ·{' '}
          {slug === 'buying/in/thailand' ? (
            <a href={'/' + locale + '/guides/trade/agarwood-documentation'}>
              {ar ? 'وثائق تجارة العود' : 'Check the shipment documents'}
            </a>
          ) : (
            <a href={'/' + locale + '/guides/buying/in/thailand'}>
              {ar ? 'شراء العود من تايلاند' : 'Buying oud in Thailand'}
            </a>
          )}
        </p>
      )}
    </aside>
  );
}
