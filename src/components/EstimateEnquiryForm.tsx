import { useState, useEffect, type FormEvent } from 'react';
import { MessageCircle, Copy, Check, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import type { EstimatePrefill, EstimateServiceType } from '../context/EstimateModalContext';

export const ESTIMATE_SERVICE_OPTIONS: Array<{
  value: EstimateServiceType;
  label: string;
  priceTag: string;
  requiresPages: boolean;
}> = [
  {
    value: 'Handwritten Record',
    label: 'Handwritten Record',
    priceTag: 'From ₹400',
    requiresPages: true,
  },
  {
    value: 'Assignment',
    label: 'Assignment',
    priceTag: 'From ₹50',
    requiresPages: true,
  },
  {
    value: 'Other service',
    label: 'Other service',
    priceTag: 'Custom quotation',
    requiresPages: false,
  },
];

export const ESTIMATE_COURSE_OPTIONS = [
  'Intermediate',
  'Engineering',
  'Pharmacy',
  'MBBS / Medical',
  'Nursing',
  'Degree',
  'Postgraduate',
  'Other',
];

const YEAR_SEM_SUGGESTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Sem 1',
  'Sem 2',
  'Sem 3',
  'Sem 4',
  'Sem 5',
  'Sem 6',
  'Sem 7',
  'Sem 8',
];

export interface EstimateFormState {
  serviceType: EstimateServiceType;
  numberOfPages: string;
  course: string;
  yearOrSemester: string;
  subject: string;
  deadline: string;
  additionalRequirements: string;
}

export function buildEstimateWhatsAppMessage(form: EstimateFormState): string {
  const lines: string[] = [
    'Hello Record Writing 4YLL!',
    '',
    'I would like to request a price estimate.',
    '',
    `Service Type: ${form.serviceType}`,
  ];

  if (form.numberOfPages.trim()) {
    lines.push(`Number of Pages: ${form.numberOfPages.trim()}`);
  }

  lines.push(`Course: ${form.course.trim()}`);

  if (form.yearOrSemester.trim()) {
    lines.push(`Year/Semester: ${form.yearOrSemester.trim()}`);
  }

  if (form.subject.trim()) {
    lines.push(`Subject: ${form.subject.trim()}`);
  }

  if (form.deadline.trim()) {
    lines.push(`Deadline: ${form.deadline.trim()}`);
  }

  if (form.additionalRequirements.trim()) {
    lines.push(`Additional Requirements: ${form.additionalRequirements.trim()}`);
  }

  lines.push('');
  lines.push('Please share the quotation and delivery details.');
  lines.push('');
  lines.push('Thank you!');

  return lines.join('\n');
}

interface EstimateEnquiryFormProps {
  prefill?: EstimatePrefill;
  idPrefix?: string;
  compact?: boolean;
}

export function EstimateEnquiryForm({
  prefill,
  idPrefix = 'estimate',
  compact = false,
}: EstimateEnquiryFormProps) {
  const [form, setForm] = useState<EstimateFormState>({
    serviceType: prefill?.serviceType ?? 'Handwritten Record',
    numberOfPages: '',
    course: prefill?.course ?? '',
    yearOrSemester: '',
    subject: prefill?.subject ?? '',
    deadline: '',
    additionalRequirements: prefill?.additionalRequirements ?? '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EstimateFormState, string>>>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      serviceType: prefill.serviceType ?? prev.serviceType,
      course: prefill.course ?? prev.course,
      subject: prefill.subject ?? prev.subject,
      additionalRequirements: prefill.additionalRequirements ?? prev.additionalRequirements,
    }));
  }, [prefill]);

  const activeServiceMeta =
    ESTIMATE_SERVICE_OPTIONS.find((opt) => opt.value === form.serviceType) ??
    ESTIMATE_SERVICE_OPTIONS[0];
  const requiresPages = activeServiceMeta.requiresPages;

  const updateField = <K extends keyof EstimateFormState>(
    key: K,
    value: EstimateFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (preparedMessage) {
      setPreparedMessage(null);
      setPreparedUrl(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EstimateFormState, string>> = {};

    if (requiresPages) {
      const parsed = Number(form.numberOfPages.trim());
      if (!form.numberOfPages.trim() || Number.isNaN(parsed) || parsed < 1) {
        nextErrors.numberOfPages =
          'Please enter the number of pages before requesting an estimate.';
      }
    } else if (form.numberOfPages.trim()) {
      const parsed = Number(form.numberOfPages.trim());
      if (Number.isNaN(parsed) || parsed < 1) {
        nextErrors.numberOfPages = 'Please enter a valid number of pages or leave it blank.';
      }
    }

    if (!form.course.trim()) {
      nextErrors.course = 'Please select your course.';
    }

    if (!form.yearOrSemester.trim()) {
      nextErrors.yearOrSemester = 'Please enter your year or semester.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildEstimateWhatsAppMessage(form);
    const waUrl = buildWhatsAppUrl(message);

    setPreparedMessage(message);
    setPreparedUrl(waUrl);
    setCopied(false);

    // Open WhatsApp safely via anchor click (works on desktop & mobile, avoids window.open)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const labelClass =
    'block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-1.5';
  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FB] border border-[#0B1B34]/20 text-sm text-[#0F172A] placeholder:text-[#475569]/75 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* 1. Service Type Selector */}
      <div>
        <span className={labelClass}>
          1. Service Type <span className="text-[#D4AF37]">*</span>
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {ESTIMATE_SERVICE_OPTIONS.map((opt) => {
            const active = form.serviceType === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateField('serviceType', opt.value)}
                aria-pressed={active}
                className={`text-left px-3.5 py-3 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0B1B34] border-[#0B1B34] text-[#F4F7FB] shadow-md'
                    : 'bg-[#F8F5EE] border-[#0B1B34]/15 text-[#0B1B34] hover:border-[#D4AF37]'
                }`}
              >
                <span className="block text-sm font-semibold leading-snug">{opt.label}</span>
                <span
                  className={`mt-0.5 block text-xs font-medium ${
                    active ? 'text-[#D4AF37]' : 'text-[#0D9488]'
                  }`}
                >
                  {opt.priceTag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2–6 Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Number of Pages */}
        <div>
          <label htmlFor={`${idPrefix}-pages`} className={labelClass}>
            2. Number of Pages{' '}
            {requiresPages ? (
              <span className="text-[#D4AF37]">*</span>
            ) : (
              <span className="font-normal normal-case tracking-normal text-[#475569]">
                (optional for other services)
              </span>
            )}
          </label>
          <input
            id={`${idPrefix}-pages`}
            type="number"
            inputMode="numeric"
            min={1}
            max={5000}
            required={requiresPages}
            value={form.numberOfPages}
            onChange={(e) => updateField('numberOfPages', e.target.value)}
            placeholder={requiresPages ? 'e.g., 40 or 100 pages' : 'Optional — leave blank if N/A'}
            aria-invalid={Boolean(errors.numberOfPages)}
            className={`${inputClass} tabular-nums`}
          />
          {errors.numberOfPages && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#0B1B34]">
              <AlertCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>{errors.numberOfPages}</span>
            </p>
          )}
        </div>

        {/* Course */}
        <div>
          <label htmlFor={`${idPrefix}-course`} className={labelClass}>
            3. Course <span className="text-[#D4AF37]">*</span>
          </label>
          <select
            id={`${idPrefix}-course`}
            required
            value={form.course}
            onChange={(e) => updateField('course', e.target.value)}
            aria-invalid={Boolean(errors.course)}
            className={inputClass}
          >
            <option value="">Select your course</option>
            {ESTIMATE_COURSE_OPTIONS.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
          {errors.course && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#0B1B34]">
              <AlertCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>{errors.course}</span>
            </p>
          )}
        </div>

        {/* Year / Semester */}
        <div>
          <label htmlFor={`${idPrefix}-year`} className={labelClass}>
            4. Year or Semester <span className="text-[#D4AF37]">*</span>
          </label>
          <input
            id={`${idPrefix}-year`}
            type="text"
            list={`${idPrefix}-year-list`}
            required
            value={form.yearOrSemester}
            onChange={(e) => updateField('yearOrSemester', e.target.value)}
            placeholder="e.g., 2nd Year / Sem 3"
            aria-invalid={Boolean(errors.yearOrSemester)}
            className={inputClass}
          />
          <datalist id={`${idPrefix}-year-list`}>
            {YEAR_SEM_SUGGESTIONS.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
          {errors.yearOrSemester && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#0B1B34]">
              <AlertCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>{errors.yearOrSemester}</span>
            </p>
          )}
        </div>

        {/* Subject Name (optional) */}
        <div>
          <label htmlFor={`${idPrefix}-subject`} className={labelClass}>
            5. Subject Name{' '}
            <span className="font-normal normal-case tracking-normal text-[#475569]">
              (optional)
            </span>
          </label>
          <input
            id={`${idPrefix}-subject`}
            type="text"
            value={form.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            placeholder="e.g., Physics, Botany, Anatomy"
            className={inputClass}
          />
        </div>

        {/* Deadline (optional) */}
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-deadline`} className={labelClass}>
            6. Deadline{' '}
            <span className="font-normal normal-case tracking-normal text-[#475569]">
              (optional)
            </span>
          </label>
          <input
            id={`${idPrefix}-deadline`}
            type="date"
            value={form.deadline}
            onChange={(e) => updateField('deadline', e.target.value)}
            className={`${inputClass} tabular-nums`}
          />
        </div>
      </div>

      {/* 7. Additional Requirements (optional) */}
      <div>
        <label htmlFor={`${idPrefix}-notes`} className={labelClass}>
          7. Additional Requirements{' '}
          <span className="font-normal normal-case tracking-normal text-[#475569]">
            (optional)
          </span>
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={compact ? 2 : 3}
          value={form.additionalRequirements}
          onChange={(e) => updateField('additionalRequirements', e.target.value)}
          placeholder="Mention diagrams, ruled/unruled sheets, pickup/delivery area in Hyderabad, or specific formatting notes..."
          className={inputClass}
        />
      </div>

      {/* Honest Notice */}
      <div className="rounded-xl bg-[#EAF6F5] border border-[#0D9488]/20 px-3.5 py-2.5 flex items-start gap-2 text-xs text-[#0F172A] leading-relaxed">
        <Info className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          No automatic total price is calculated here. Submitting opens WhatsApp ({siteConfig.displayPhone}) with your details pre-filled—<strong>please tap Send in WhatsApp</strong> to share your enquiry and receive our exact quotation.
        </p>
      </div>

      {/* Submit */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-sm font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
          <span>Get Estimate on WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setForm({
              serviceType: prefill?.serviceType ?? 'Handwritten Record',
              numberOfPages: '',
              course: '',
              yearOrSemester: '',
              subject: '',
              deadline: '',
              additionalRequirements: '',
            });
            setErrors({});
            setPreparedMessage(null);
            setPreparedUrl(null);
          }}
          className="px-4 py-3 rounded-xl text-xs font-semibold text-[#475569] hover:text-[#0B1B34] transition-colors cursor-pointer"
        >
          Reset
        </button>
      </div>

      {/* Prepared WhatsApp Preview */}
      {preparedMessage && preparedUrl && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl bg-[#F8F5EE] border border-[#D4AF37] shadow-sm p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#0B1B34]">
                WhatsApp Estimate Message Ready
              </p>
              <p className="mt-0.5 text-xs text-[#475569]">
                Tap below if WhatsApp did not open automatically, then press Send in WhatsApp to
                message <span className="font-semibold text-[#0B1B34] tabular-nums">{siteConfig.displayPhone}</span>.
              </p>
            </div>
          </div>

          <pre className="p-3.5 rounded-xl bg-[#F4F7FB] border border-[#0B1B34]/15 text-xs text-[#0F172A] whitespace-pre-wrap leading-relaxed font-sans">
            {preparedMessage}
          </pre>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={preparedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Open in WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] text-xs font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
