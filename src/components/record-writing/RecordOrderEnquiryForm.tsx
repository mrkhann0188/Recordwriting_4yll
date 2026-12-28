import { useState, type FormEvent } from 'react';
import {
  MessageCircle,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../../config/siteConfig';

interface OrderFormState {
  studentName: string;
  phone: string;
  course: string;
  yearOrSem: string;
  recordType: string;
  quantityOrPages: string;
  deadline: string;
  locality: string;
  deliveryPreference: string;
  requirements: string;
}

const RECORD_TYPE_OPTIONS = [
  'Handwritten Practical Record (From ₹400)',
  'BUY 4 GET 1 FREE – Bulk Record Order',
  'Intermediate MPC / BiPC Readymade Record',
  'Handwritten Assignment (From ₹50)',
  'Lab Record + Observation Book',
  'Diagrams, Graphs & Illustrations Only',
  'Record Correction & Completion',
  'Custom Handwritten Work',
];

const COURSE_OPTIONS = [
  'Intermediate MPC',
  'Intermediate BiPC',
  'Engineering (B.Tech / BE / Diploma)',
  'Degree (B.Sc / BCA / B.Com / BBA / BA)',
  'Pharmacy (B.Pharm / Pharm.D / M.Pharm)',
  'MBBS / Medical / Allied Health',
  'Nursing (B.Sc Nursing / GNM)',
  'Post-Graduation (M.Sc / M.Tech / MBA / MCA)',
  'Other',
];

const DELIVERY_OPTIONS = [
  'Rapido Delivery (Hyderabad / Secunderabad)',
  'College Pickup & Delivery (Hyderabad)',
  'Self Collect at Tarnaka / Habsiguda Office',
  'Pan-India Courier Dispatch',
  'Online / Digital Copy Only',
];

const INITIAL_FORM: OrderFormState = {
  studentName: '',
  phone: '',
  course: '',
  yearOrSem: '',
  recordType: 'Handwritten Practical Record (From ₹400)',
  quantityOrPages: '',
  deadline: '',
  locality: '',
  deliveryPreference: 'Rapido Delivery (Hyderabad / Secunderabad)',
  requirements: '',
};

export function RecordOrderEnquiryForm() {
  const [form, setForm] = useState<OrderFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormState, string>>>({});
  const [preparedMsg, setPreparedMsg] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const update = <K extends keyof OrderFormState>(key: K, value: OrderFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (preparedMsg) {
      setPreparedMsg(null);
      setPreparedUrl(null);
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof OrderFormState, string>> = {};
    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      next.studentName = 'Please enter your name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit WhatsApp or mobile number.';
    }
    if (!form.course.trim()) {
      next.course = 'Please select your course.';
    }
    if (!form.quantityOrPages.trim()) {
      next.quantityOrPages = 'Please mention number of records or approximate pages.';
    }
    if (!form.deadline.trim()) {
      next.deadline = 'Please choose your expected submission date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Hello ${siteConfig.businessName}!`,
      '',
      'New Record Writing Order Enquiry:',
      '',
      `Name: ${form.studentName.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Service / Record Type: ${form.recordType}`,
      `Course: ${form.course}`,
      form.yearOrSem.trim() ? `Year / Semester: ${form.yearOrSem.trim()}` : '',
      `Records / Pages: ${form.quantityOrPages.trim()}`,
      `Deadline: ${form.deadline}`,
      `Delivery Option: ${form.deliveryPreference}`,
      form.locality.trim() ? `Area / City: ${form.locality.trim()}` : '',
      form.requirements.trim() ? `Special Instructions: ${form.requirements.trim()}` : '',
      '',
      'Please confirm writer availability, final quotation, and pickup/delivery slot.',
    ].filter(Boolean);

    const msg = lines.join('\n');
    const url = buildWhatsAppUrl(msg);
    setPreparedMsg(msg);
    setPreparedUrl(url);
    setCopied(false);

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopy = async () => {
    if (!preparedMsg) return;
    try {
      await navigator.clipboard.writeText(preparedMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const labelClass = 'block text-xs font-bold text-[#0B1B34] mb-1.5';
  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rw-order-name" className={labelClass}>
            Your Name <span className="text-[#B45309]">*</span>
          </label>
          <input
            id="rw-order-name"
            type="text"
            value={form.studentName}
            onChange={(e) => update('studentName', e.target.value)}
            placeholder="Full name"
            aria-invalid={Boolean(errors.studentName)}
            className={inputClass}
          />
          {errors.studentName && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.studentName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rw-order-phone" className={labelClass}>
            WhatsApp / Mobile Number <span className="text-[#B45309]">*</span>
          </label>
          <input
            id="rw-order-phone"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="e.g., 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputClass} tabular-nums`}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rw-order-course" className={labelClass}>
            Course / Stream <span className="text-[#B45309]">*</span>
          </label>
          <select
            id="rw-order-course"
            value={form.course}
            onChange={(e) => update('course', e.target.value)}
            aria-invalid={Boolean(errors.course)}
            className={inputClass}
          >
            <option value="">Select course</option>
            {COURSE_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.course && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.course}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rw-order-year" className={labelClass}>
            Year / Semester (optional)
          </label>
          <input
            id="rw-order-year"
            type="text"
            value={form.yearOrSem}
            onChange={(e) => update('yearOrSem', e.target.value)}
            placeholder="e.g., 2nd Year / Sem 4"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="rw-order-type" className={labelClass}>
            Record / Service Type
          </label>
          <select
            id="rw-order-type"
            value={form.recordType}
            onChange={(e) => update('recordType', e.target.value)}
            className={inputClass}
          >
            {RECORD_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rw-order-pages" className={labelClass}>
            Number of Records / Pages <span className="text-[#B45309]">*</span>
          </label>
          <input
            id="rw-order-pages"
            type="text"
            value={form.quantityOrPages}
            onChange={(e) => update('quantityOrPages', e.target.value)}
            placeholder="e.g., 2 records (~100 pages each)"
            aria-invalid={Boolean(errors.quantityOrPages)}
            className={inputClass}
          />
          {errors.quantityOrPages && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.quantityOrPages}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rw-order-deadline" className={labelClass}>
            Submission Deadline <span className="text-[#B45309]">*</span>
          </label>
          <input
            id="rw-order-deadline"
            type="date"
            value={form.deadline}
            onChange={(e) => update('deadline', e.target.value)}
            aria-invalid={Boolean(errors.deadline)}
            className={`${inputClass} tabular-nums`}
          />
          {errors.deadline && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.deadline}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rw-order-delivery" className={labelClass}>
            Pickup / Delivery Preference
          </label>
          <select
            id="rw-order-delivery"
            value={form.deliveryPreference}
            onChange={(e) => update('deliveryPreference', e.target.value)}
            className={inputClass}
          >
            {DELIVERY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rw-order-area" className={labelClass}>
            Locality / City (optional)
          </label>
          <input
            id="rw-order-area"
            type="text"
            value={form.locality}
            onChange={(e) => update('locality', e.target.value)}
            placeholder="e.g., Tarnaka, Kukatpally, or City"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="rw-order-notes" className={labelClass}>
          Subject Names, Diagrams &amp; Special Instructions (optional)
        </label>
        <textarea
          id="rw-order-notes"
          rows={3}
          value={form.requirements}
          onChange={(e) => update('requirements', e.target.value)}
          placeholder="Mention subject list, number of diagrams, own book vs readymade record, pen preference, or bulk classmate order details..."
          className={inputClass}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1B34] hover:bg-[#0D9488] text-white text-sm font-semibold border border-[#D4AF37]/60 shadow-md transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
          <span>Send Order Enquiry on WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_FORM);
            setErrors({});
            setPreparedMsg(null);
            setPreparedUrl(null);
          }}
          className="px-4 py-3 text-xs font-semibold text-[#475569] hover:text-[#0B1B34] cursor-pointer"
        >
          Clear Form
        </button>
      </div>

      {preparedMsg && preparedUrl && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl bg-[#EAF6F5] border border-[#0D9488]/40 p-5 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#0B1B34]">
                Order Enquiry Prepared for WhatsApp
              </p>
              <p className="text-xs text-[#475569] mt-0.5">
                Tap Open WhatsApp below if it did not launch automatically, then tap Send to reach{' '}
                <span className="font-semibold text-[#0B1B34] tabular-nums">
                  {siteConfig.displayPhone}
                </span>
                .
              </p>
            </div>
          </div>

          <pre className="p-3.5 rounded-xl bg-white border border-[#CBD5E1] text-xs text-[#0F172A] whitespace-pre-wrap leading-relaxed font-sans">
            {preparedMsg}
          </pre>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={preparedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Open WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1B34] hover:bg-[#112647] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#FDE68A]" aria-hidden="true" />
                  <span>Copy Details</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
