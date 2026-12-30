'use client';
import { buyerEvent } from '../BuyerEvents';
import { Brief } from './brief';

import { useState, useMemo, useRef } from 'react';
import {
  PUBLIC_FIELD_LIST,
  PUBLIC_STAGES,
  PUBLIC_STAGE_LABELS,
  publicLabel,
  publicHelp,
  publicOptionLabel,
  type PublicField,
} from '../../../../../packages/contracts/src/rfq-public-schema.ts';
import { isFieldVisibleByKey } from '../../../../../packages/contracts/src/rfq-visibility.ts';
import { plannerDefaults, reviewAnswers, submissionBody } from '../../lib/rfq-review.ts';
import { initialRfqValues } from '../../lib/rfq-context.ts';
import { ChevronRight, ChevronLeft, Check, Loader2, ShieldCheck, Info, Lock } from 'lucide-react';

/**
 * Dynamic 67-field RFQ wizard.
 *
 * The reference schema (`apps/web/src/data/rfq_fields.json`) defines 67
 * conditionally-visible fields across 12 stages. This component renders the
 * real thing: it walks the stage list, evaluates `isFieldVisible()` for
 * every field against the current answers, and only shows what applies.
 *
 * The previously live form rendered roughly six fields and hard-coded two
 * stages. This restores the full specification, including:
 *   - the Wood / Oil / Perfume branches that appear once a product family
 *     is chosen,
 *   - the Sample branch that appears once samples are requested,
 *   - the contact-channel branch (email vs phone vs WhatsApp),
 *   - the Consent stage with its unticked opt-in controls, and
 *   - the Matching stage (request mode, recipient cap, redaction consent).
 */

/**
 * The public projection of the form, and nothing else.
 *
 * The wizard used to import the reference schema and the field map, which
 * put the internal `Q` identifiers and the internal handling notes into
 * the browser bundle. It now imports the projection, which carries no
 * internal vocabulary at all.
 */
const FIELDS = PUBLIC_FIELD_LIST;

/** Stages the buyer walks through, in order. */
const BUYER_STAGES = [...PUBLIC_STAGES.filter((s) => s !== 'Consent'), 'Consent', 'Review'];

const STAGE_LABELS: typeof PUBLIC_STAGE_LABELS = {
  ...PUBLIC_STAGE_LABELS,
  Review: { en: 'Review request', ar: 'مراجعة الطلب' },
};

/** Stages that only appear when their branch is triggered. */
const CONDITIONAL_STAGES = new Set(['Wood', 'Oil', 'Perfume', 'Sample']);

/**
 * The option values a field offers.
 *
 * These come from the projection, not from parsing the schema column. The
 * schema column mixes real options with prose instructions, and parsing it
 * produced three defects that were live: the acronyms "SDS" and "COA" were
 * lower-cased, the contact channel collapsed to a single option so that
 * neither the email nor the phone field ever appeared, and the request
 * mode became a prose string the server could not read.
 *
 * An option's VALUE is machine data. The server reads it: the product
 * branch tests `family.includes('wood')`, the introduction path tests
 * `request_mode === 'selected_supplier'`. Only the display text is
 * localised.
 */
const choicesOf = (field: PublicField) => field.options.map((o) => o.value);

export function RfqWizard({
  locale,
  isAr,
  selectedSupplier,
  selectedName,
  initialMarket,
  initialFamily,
  initialDestination,
  initialQuantity,
  initialSamples,
  initialPurpose,
  initialBottles,
  submissionAvailable = true,
}: {
  locale: string;
  isAr: boolean;
  selectedSupplier?: string;
  selectedName?: string;
  initialMarket?: string;
  initialFamily?: string;
  initialDestination?: string;
  initialQuantity?: string;
  initialSamples?: string;
  initialPurpose?: string;
  initialBottles?: string;
  submissionAvailable?: boolean;
}) {
  const [values, setValues] = useState<Record<string, any>>(() => ({
    ...plannerDefaults(isAr, initialMarket, initialFamily, initialSamples),
    ...initialRfqValues({
      supplier: selectedSupplier,
      family: initialFamily,
      destination: initialDestination,
      quantity: initialQuantity,
      samples: initialSamples,
      purpose: initialPurpose,
      bottles: initialBottles,
    }),
  }));
  const [stageIndex, setStageIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const stageHeading = useRef<HTMLHeadingElement>(null);
  const [error, setError] = useState<string | null>(null);

  // Which stages have any visible field right now?
  const visibleStages = useMemo(() => {
    return BUYER_STAGES.filter((stage) => {
      if (!submissionAvailable && ['Contact','Consent','Matching'].includes(stage)) return false;
      if (!CONDITIONAL_STAGES.has(stage)) return true;
      return FIELDS.some((f) => f.stage === stage && isFieldVisibleByKey(f.key, values as any));
    });
  }, [values, submissionAvailable]);

  const currentStage = visibleStages[Math.min(stageIndex, visibleStages.length - 1)];

  const stageFields = useMemo(
    () => FIELDS.filter((f) => f.stage === currentStage && isFieldVisibleByKey(f.key, values as any)),
    [currentStage, values],
  );

  const totalVisible = useMemo(
    () => FIELDS.filter((f) => visibleStages.includes(f.stage) && isFieldVisibleByKey(f.key, values as any)).length +
      Number(values.samples_requested === 'yes') +
      Number(submissionAvailable && values.request_mode === 'selected_supplier' && !selectedSupplier),
    [values,selectedSupplier,visibleStages,submissionAvailable],
  );

  const setValue = (key: string, value: any) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'product_family' && value !== prev.product_family) {
        next.questionDrafts = { ...prev.questionDrafts, [prev.product_family]: prev.sample_questions ?? '' };
        next.sample_questions =
          next.questionDrafts[value] ??
          plannerDefaults(isAr, initialMarket, value, 'yes').sample_questions ??
          '';
      }
      if (currentStage !== 'Consent' && prev.consent_approved) next.consent_approved = false;
      return next;
    });
  };
  const answers = reviewAnswers(values, selectedSupplier);
  const questionLabel = isAr ? 'أسئلة للبائع عن الدفعة' : 'Lot questions for the seller';
  const supplierLabel = isAr ? 'اسم المورد المطلوب' : 'Requested supplier name';

  // Production intake requires acknowledgement even though the legacy field map marks it optional.
  const isRequired = (f: PublicField) => f.required || f.key === 'consent_approved';

  const isLast = stageIndex >= visibleStages.length - 1;

  function navigateStage(index: number) {
    if (index === stageIndex || (index > stageIndex && !formRef.current?.reportValidity())) return;
    setStageIndex(index);
    setError(null);
    requestAnimationFrame(() => stageHeading.current?.focus());
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLast) {
      navigateStage(stageIndex + 1);
      return;
    }
    if (!submissionAvailable || submitting) return;
    setError(null);

    // Consent controls must be affirmatively ticked (Q55).
    if (!values.consent_approved) {
      setError(
        isAr
          ? 'يلزم الموافقة على معالجة بيانات الطلب للمتابعة.'
          : 'You must acknowledge the inquiry processing notice to continue.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const body = submissionBody(answers, locale);

      const res = await fetch('/api/v1/inquiries/form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: body.toString(),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.inquiry_id !== 'string') {
        setError(data.error || (isAr ? 'تعذّر إرسال الطلب.' : 'Could not submit the request.'));
        return;
      }

      buyerEvent(data.manual_review ? 'manual_review' : 'quote_accepted');
      window.location.assign(
        data.manual_review
          ? `/${locale}/inquiries/received?submitted=${encodeURIComponent(data.inquiry_id)}`
          : `/${locale}/inquiries/${encodeURIComponent(data.inquiry_id)}`,
      );
    } catch {
      setError(
        isAr
          ? 'تعذّر الاتصال بالخدمة. يرجى المحاولة بعد قليل.'
          : 'Could not reach the service. Please try again shortly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const stageNumber = visibleStages.indexOf(currentStage) + 1;

  return (
    <form className="rfq-wizard" ref={formRef} onSubmit={handleSubmit}>
      <Brief ar={isAr} rows={[
        ...FIELDS.filter(f => !['Contact','Consent','Matching'].includes(f.stage) && Object.hasOwn(answers,f.key))
          .map((f): [string,string] => [publicLabel(f.key,isAr),publicOptionLabel(f.key,String(answers[f.key]),isAr)]),
        [questionLabel,answers.sample_questions],
        [supplierLabel,selectedName || selectedSupplier],
      ]} />
      {/* PROGRESS */}
      <div className="rfq-progress">
        <div className="row-between" style={{ marginBottom: 12 }}>
          <span className="meta" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
            {isAr
              ? `المرحلة ${stageNumber} من ${visibleStages.length}`
              : `Stage ${stageNumber} of ${visibleStages.length}`}
          </span>
          <span className="meta rfq-field-total" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
            {isAr
              ? `${totalVisible} حقلاً منطبقاً على إجاباتك`
              : `${totalVisible} fields apply to your answers`}
          </span>
        </div>
        <div
          style={{
            height: 3,
            background: 'var(--line)',
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${(stageNumber / visibleStages.length) * 100}%`,
              background: 'linear-gradient(90deg, var(--green-600), var(--green-400, var(--green-500)))',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
        {/* Stage chips */}
        <div className="filter-chip-row rfq-stage-tabs" style={{ marginTop: 14 }}>
          {visibleStages.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => navigateStage(i)}
              disabled={submitting || i > stageIndex}
              aria-current={i === stageIndex ? 'step' : undefined}
              className={`filter-chip ${i === stageIndex ? 'active' : ''}`}
              style={{ fontSize: '0.72rem', padding: '5px 11px' }}
            >
              {i < stageIndex ? <Check size={11} /> : null}
              {isAr ? (STAGE_LABELS[s]?.ar ?? s) : (STAGE_LABELS[s]?.en ?? s)}
            </button>
          ))}
        </div>
      </div>

      {/* STAGE CARD */}
      <section className="card-frame rfq-stage-card">
        <div className="row-between" style={{ marginBottom: 22 }}>
          <h2 className="h3" ref={stageHeading} tabIndex={-1} style={{ margin: 0 }}>
            {isAr
              ? (STAGE_LABELS[currentStage]?.ar ?? currentStage)
              : (STAGE_LABELS[currentStage]?.en ?? currentStage)}
          </h2>
          <span className="badge badge-locked">
            {isLast
              ? isAr
                ? 'قبل الإرسال'
                : 'Before sending'
              : stageFields.length +
                Number(
                  currentStage === 'Sample' ||
                    (currentStage === 'Matching' &&
                      values.request_mode === 'selected_supplier' &&
                      !selectedSupplier),
                ) +
                (isAr ? ' حقول' : ' fields')}
          </span>
        </div>

        <div className="stack-6">
          {stageFields.map((f) => (
            <RfqField
              key={f.key}
              field={f}
              value={values[f.key]}
              onChange={(v) => setValue(f.key, v)}
              isAr={isAr}
              required={isRequired(f)}
            />
          ))}
        </div>

        {currentStage === 'Sample' && (
          <div className="form-field">
            <label className="form-label" htmlFor="lot-questions">
              {questionLabel}
            </label>
            <p id="lot-help">
              {isAr
                ? 'عدّل الأسئلة أو احذفها. راجعها إذا غيّرت المادة. لا تضف بيانات اتصال هنا.'
                : 'Edit or remove these questions. Check them again if you change material. Leave contact details out.'}
            </p>
            <textarea
              id="lot-questions"
              className="form-textarea"
              rows={8}
              maxLength={1800}
              aria-describedby="lot-help"
              value={values.sample_questions ?? ''}
              onChange={(e) => setValue('sample_questions', e.target.value)}
            />
          </div>
        )}
        {currentStage === 'Matching' &&
          values.request_mode === 'selected_supplier' &&
          (selectedSupplier ? (
            <p>
              {supplierLabel} · {selectedName || selectedSupplier}
            </p>
          ) : (
            <label className="form-label">
              {supplierLabel}
              <input
                className="form-input"
                name="requested_supplier_name"
                required
                pattern=".*\S.*"
                maxLength={160}
                value={values.requested_supplier_name ?? ''}
                onChange={(e) => setValue('requested_supplier_name', e.target.value)}
              />
            </label>
          ))}
        {isLast && (
          <div className="og-work">
            <p>
              {!submissionAvailable
                ? (isAr ? 'انسخ الموجز من أعلى الصفحة وأرسله بالبريد الإلكتروني.' : 'Copy the brief above and send it by email.')
                : isAr
                ? 'راجع الإجابات قبل إرسالها لفريق دليل العود. الإرسال لا يؤكد الطلبية ولا يرسلها مباشرة إلى المورد.'
                : 'Check your answers before sending them to Oud Guide for review. Submission does not place an order or send it directly to a supplier.'}
            </p>
            {visibleStages.slice(0, -1).map((stage, index) => {
              const rows = FIELDS.filter((f) => f.stage === stage && Object.hasOwn(answers, f.key)).map(
                (f) => {
                  const value = answers[f.key];
                  return [
                    publicLabel(f.key, isAr),
                    typeof value === 'boolean'
                      ? value
                        ? isAr
                          ? 'نعم'
                          : 'Yes'
                        : isAr
                          ? 'لا'
                          : 'No'
                      : publicOptionLabel(f.key, String(value), isAr),
                  ];
                },
              );
              if (stage === 'Sample' && answers.sample_questions)
                rows.push([questionLabel, String(answers.sample_questions)]);
              if (stage === 'Matching' && answers.request_mode === 'selected_supplier')
                rows.push([
                  supplierLabel,
                  selectedName || String(answers.requested_supplier_name || selectedSupplier || ''),
                ]);
              const title = isAr ? STAGE_LABELS[stage].ar : STAGE_LABELS[stage].en;
              return (
                <section className="og-panel" key={stage}>
                  <h3>{title}</h3>
                  {rows.length ? (
                    <dl>
                      {rows.map(([label, answer]) => (
                        <div key={label} style={{ marginBlock: 12 }}>
                          <dt style={{ fontWeight: 600 }}>{label}</dt>
                          <dd dir="auto" style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
                            {answer}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p>{isAr ? 'لم تُضف تفاصيل' : 'No details added'}</p>
                  )}
                  <button type="button" disabled={submitting} onClick={() => navigateStage(index)}>
                    {isAr ? 'تعديل' : 'Edit'} {title}
                  </button>
                </section>
              );
            })}
          </div>
        )}
        {!isLast && stageFields.length === 0 && (
          <p className="text-body" style={{ fontSize: '0.88rem' }}>
            {isAr
              ? 'لا توجد حقول إضافية لهذه المرحلة بناءً على إجاباتك الحالية.'
              : 'No additional fields apply at this stage given your current answers.'}
          </p>
        )}
      </section>

      {/* ERROR */}
      {error && (
        <div
          className="cluster"
          role="alert"
          style={{
            gap: 8,
            marginBottom: 16,
            padding: '12px 16px',
            background: 'var(--terracotta-tint)',
            border: '1px solid var(--terracotta-line)',
            borderRadius: 6,
            color: 'var(--terracotta)',
            fontSize: '0.86rem',
          }}
        >
          <Info size={15} />
          {error}
        </div>
      )}

      {/* NAVIGATION */}
      <div className="rfq-stage-actions">
        <button
          type="button"
          onClick={() => navigateStage(stageIndex - 1)}
          disabled={submitting || stageIndex === 0}
          className="btn btn-outline btn-sm rfq-nav-back"
        >
          <ChevronLeft size={14} className="icon-dir-flip" />
          {isAr ? 'السابق' : 'Back'}
        </button>

        <div className="rfq-privacy-note">
          <span className="meta" style={{ textTransform: 'none', letterSpacing: '0.02em' }}>
            <Lock size={11} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: 4 }} />
            {isAr
              ? 'تبقى بياناتك محجوبة حتى تعتمد على مستلم محدد بالاسم'
              : 'Your contact details stay withheld until you approve a named recipient'}
          </span>
        </div>

        {isLast && !submissionAvailable ? <button type="button" className="btn btn-outline" onClick={()=>{ const panel=formRef.current?.querySelector("details[data-request-brief]") as HTMLDetailsElement | null; if(panel){panel.open=true; panel.querySelector("textarea")?.focus();} }}>{isAr ? "عرض الموجز" : "View brief"}</button> : isLast ? (
          <button
            type="submit"
            disabled={submitting || !submissionAvailable}
            className="btn btn-primary btn-lg rfq-nav-submit"
          >
            {submitting ? <Loader2 size={16} className="spin" /> : <ShieldCheck size={16} />}
            {isAr ? 'إرسال الطلب ←' : 'Submit inquiry →'}
          </button>
        ) : (
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              navigateStage(stageIndex + 1);
            }}
            className="btn btn-primary btn-lg"
          >
            {isAr ? 'التالي' : 'Continue'}
            <ChevronRight size={15} className="icon-dir-flip" />
          </button>
        )}
      </div>
    </form>
  );
}

/* ==========================================================================
   Individual field renderer
   ========================================================================== */

function RfqField({
  field,
  value,
  onChange,
  isAr,
  required,
}: {
  field: PublicField;
  value: any;
  onChange: (v: any) => void;
  isAr: boolean;
  required: boolean;
}) {
  const choices = choicesOf(field);
  // The DOM id is the PUBLIC key, not the internal Q identifier.
  //
  // OG-A10 removed the Q identifiers from the customer-facing form, but the
  // element ids still carried them, so `id="Q01"` and `for="Q01"` were in
  // the served HTML and in the RSC payload. The internal schema id stays
  // where it belongs — in the admin schema and in the field map — and the
  // buyer-facing document carries only the public key. The key is also the
  // field's form name, so the two were already the same string.
  const name = field.key;
  const id = name;
  const label = publicLabel(field.key, isAr);
  const help =
    field.inputType === 'File'
      ? isAr
        ? 'رفع الملفات غير متاح حالياً. صف المرجع في خانة المواصفات؛ لن يتم إرسال أي ملف.'
        : 'File uploads are not available yet. Describe your reference in the specification fields; no file will be sent.'
      : publicHelp(field.key, isAr);
  const isChoice = field.inputType === 'Select';

  // Affirmative controls (consent, opt-ins, redaction permission) must be
  // unticked checkboxes, never free text.
  const isAffirmative = field.inputType === 'Checkbox';

  // The processing notice is a read-only recipient banner, not an input.
  const isNotice = field.inputType === 'Read-only';

  if (isNotice) {
    return (
      <div className="privacy-shield" style={{ margin: 0, display: 'block' }}>
        <div className="privacy-shield-body">
          <h4>{label}</h4>
          <p>{help}</p>
        </div>
      </div>
    );
  }

  if (isAffirmative) {
    return (
      <div className="form-field" style={{ marginBottom: 0 }}>
        <label
          className="form-label"
          htmlFor={id}
          style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer' }}
        >
          <input
            id={id}
            name={name}
            type="checkbox"
            required={required}
            checked={value === true || value === 'true'}
            onChange={(e) => onChange(e.target.checked)}
            style={{ marginTop: 3, width: 16, height: 16, accentColor: 'var(--green-700)', flexShrink: 0 }}
          />
          <span>
            {label}
            {required && <span style={{ color: 'var(--terracotta)', marginInlineStart: 4 }}>*</span>}
          </span>
        </label>
        {help && (
          <p className="form-help">
            <Lock size={10} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: 4 }} />
            {help}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="form-field" style={{ marginBottom: 0 }}>
      <label className="form-label" htmlFor={id}>
        {label}
        {required && <span style={{ color: 'var(--terracotta)', marginInlineStart: 4 }}>*</span>}
      </label>

      {isChoice && choices.length > 0 ? (
        <select
          id={id}
          name={name}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className="form-select"
          required={required}
        >
          <option value="">{isAr ? 'اختر...' : 'Select...'}</option>
          {choices.map((c) => (
            <option key={c} value={c}>
              {publicOptionLabel(field.key, c, isAr)}
            </option>
          ))}
        </select>
      ) : field.inputType === 'Textarea' ? (
        <textarea
          id={id}
          name={name}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className="form-textarea"
          rows={3}
          required={required}
        />
      ) : field.inputType === 'Number' ? (
        <input
          id={id}
          name={name}
          type="number"
          min={1}
          step={1}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className="form-input"
          required={required}
        />
      ) : field.inputType === 'Date' ? (
        <input
          id={id}
          name={name}
          type="date"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className="form-input"
          required={required}
        />
      ) : field.inputType === 'File' ? (
        <input
          id={id}
          name={name}
          type="file"
          disabled
          aria-describedby={`${id}-help`}
          className="form-input"
          style={{ padding: 8 }}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={field.key === 'buyer_email' ? 'email' : field.key === 'buyer_phone' ? 'tel' : 'text'}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className="form-input"
          required={required}
        />
      )}

      {help && (
        <p className="form-help" id={`${id}-help`}>
          <Lock size={10} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: 4 }} />
          {help}
        </p>
      )}
    </div>
  );
}
