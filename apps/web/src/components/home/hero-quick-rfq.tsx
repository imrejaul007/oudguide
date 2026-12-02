'use client';

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroQuickRfqProps {
  locale: string;
  isAr: boolean;
}

export function HeroQuickRfq({ locale, isAr }: HeroQuickRfqProps) {
  const router = useRouter();
  const formId = useId();
  const [material, setMaterial] = useState('');
  const [quantity, setQuantity] = useState('');
  const [destination, setDestination] = useState('United Arab Emirates');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (material) params.set('family', material);
    if (quantity) params.set('volume', quantity);
    if (destination) params.set('country', destination);
    // The one-minute intake, not the 67-field wizard: the hero promises a
    // fast submission, and the wizard stays reachable from the form's
    // "detailed specification" link for buyers who want the full brief.
    router.push(`/${locale}/b2b/quote?${params.toString()}`);
  };

  return (
    <div className="tradeling-rfq-widget">
      <div className="tradeling-rfq-head">
        <div className="cluster" style={{ gap: 8 }}>
          <div className="tradeling-rfq-badge-icon">
            <FileText size={15} />
          </div>
          <span className="tradeling-rfq-head-title">
            {isAr ? 'طلب عرض سعر بالجملة' : 'Request a wholesale quote'}
          </span>
        </div>

      </div>

      <p className="tradeling-rfq-subtitle">
        {isAr
          ? 'اذكر المادة والكمية والوجهة. يراجع دليل العود طلبك قبل مطابقته مع الموردين.'
          : 'Provide the material, quantity and destination. OudGuide reviews your request before supplier matching.'}
      </p>

      <form onSubmit={handleSubmit} className="tradeling-rfq-form">
        <div className="tradeling-rfq-input-group">
          <label className="tradeling-rfq-label" htmlFor={`${formId}-material`}>
            {isAr ? 'المادة أو الصنف المطلوب' : 'Material or Product Family'}
          </label>
          <input
            type="text"
            maxLength={60}
            id={`${formId}-material`}
              value={material}
            onChange={(e) => setMaterial(e.target.value)}
            placeholder={isAr ? 'مثال: دهن عود هندي معتق، خشب غطاس...' : 'e.g., Aged Assam Oud Oil, Wild Sinking Wood...'}
            className="form-input"
            required
          />
        </div>

        <div className="tradeling-rfq-row">
          <div className="tradeling-rfq-input-group" style={{ flex: 1 }}>
            <label className="tradeling-rfq-label" htmlFor={`${formId}-quantity`}>
              {isAr ? 'الكمية التقديرية' : 'Estimated Volume'}
            </label>
            <input
              id={`${formId}-quantity`}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              maxLength={60}
              placeholder={isAr ? 'مثال: 100 مل' : 'e.g., 100 ml'}
              className="form-input"
            />
          </div>

          <div className="tradeling-rfq-input-group" style={{ flex: 1 }}>
            <label className="tradeling-rfq-label" htmlFor={`${formId}-destination`}>
              {isAr ? 'بلد التسليم' : 'Destination Country'}
            </label>
            <select
              id={`${formId}-destination`}
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="form-select"
            >
              <option value="United Arab Emirates">{isAr ? 'الإمارات العربية المتحدة (دبي / أبوظبي)' : 'United Arab Emirates (Dubai / Abu Dhabi)'}</option>
              <option value="Saudi Arabia">{isAr ? 'المملكة العربية السعودية (الرياض / جدة)' : 'Saudi Arabia (Riyadh / Jeddah)'}</option>
              <option value="Kuwait">{isAr ? 'دولة الكويت (مدينة الكويت)' : 'Kuwait (Kuwait City)'}</option>
              <option value="Qatar">{isAr ? 'دولة قطر (الدوحة)' : 'Qatar (Doha)'}</option>
              <option value="Oman">{isAr ? 'سلطنة عمان (مسقط)' : 'Oman (Muscat)'}</option>
              <option value="United Kingdom">{isAr ? 'المملكة المتحدة (لندن)' : 'United Kingdom (London)'}</option>
              <option value="United States">{isAr ? 'الولايات المتحدة الأمريكية' : 'United States (New York)'}</option>
              <option value="France">{isAr ? 'فرنسا (باريس / غراس)' : 'France (Paris / Grasse)'}</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg tradeling-rfq-submit">
          <span>{isAr ? 'متابعة الطلب' : 'Continue to quote request'}</span>
          <ArrowRight size={15} className="icon-dir-flip" />
        </button>

        <div className="tradeling-rfq-footer">
          <span className="cluster" style={{ gap: 5 }}>
            <ShieldCheck size={13} style={{ color: 'var(--green-700)' }} />
            <span>{isAr ? 'حماية بيانات المشتري' : 'Confidential Buyer Data'}</span>
          </span>

        </div>
      </form>
    </div>
  );
}
