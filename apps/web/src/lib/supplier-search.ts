import type { PublicBusinessSummary } from './data.ts';

export function supplierStatus(state: string, ar: boolean) {
  if (state === 'owner_verified') return ar ? 'أكد المالك بيانات الملف' : 'Owner-confirmed profile';
  if (state === 'seller_declared') return ar ? 'بيانات مقدمة من المورد' : 'Supplier-declared details';
  return ar ? 'لم يتم التحقق من الملف' : 'Unverified profile';
}

export function supplierDescription(record: PublicBusinessSummary | undefined, ar: boolean) {
  if (!record?.publishable) return ar ? 'دليل موردي الجملة' : 'Wholesale supplier directory';
  const name = [record.displayTitle, record.locationLabel].filter(Boolean).join(' · ');
  const status = supplierStatus(record.verificationState, ar);
  return ar
    ? `${name}. ${status}. اطلب عرض سعر خاصاً وحدّد الكمية والعينة المطلوبة ووجهة التسليم.`
    : `${name}. ${status}. Request a private wholesale quote with your quantity, sample requirements and delivery destination.`;
}
