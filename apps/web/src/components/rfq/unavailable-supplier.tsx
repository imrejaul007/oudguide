import Link from 'next/link';
export function UnavailableSupplier({locale}:{locale:string}) {
  const ar=locale==='ar';
  return <div className="container section">
    <h1 className="h1">{ar?'المورّد غير متاح':'Supplier unavailable'}</h1>
    <p>{ar?'تعذّر تحديد مورّد منشور من الرابط. لم يُرسل أي طلب. اختر مورّداً آخر أو ابدأ طلباً عاماً.':'This link does not identify a single published supplier. No request was sent. Choose another supplier or start a general request.'}</p>
    <div className="cluster" style={{gap:16,marginTop:18}}>
      <Link className="btn btn-primary" href={`/${locale}/directory`}>{ar?'اختيار مورّد':'Choose a supplier'}</Link>
      <Link href={`/${locale}/rfq`}>{ar?'بدء طلب عام':'Start a general request'}</Link>
    </div>
  </div>;
}
