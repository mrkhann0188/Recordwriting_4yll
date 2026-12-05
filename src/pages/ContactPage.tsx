import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

interface EnquiryFormState {
  studentName: string;
  phoneNumber: string;
  course: string;
  collegeName: string;
  serviceRequired: string;
  contextualDetail: string;
  subject: string;
  quantity: string;
  numberOfPages: string;
  submissionDate: string;
  additionalRequirements: string;
}

const initialFormState: EnquiryFormState = {
  studentName: '',
  phoneNumber: '',
  course: '',
  collegeName: '',
  serviceRequired: 'Record Writing Services (Starting at ₹400)',
  contextualDetail: 'Custom Written from My Manual / Readings',
  subject: '',
  quantity: '1',
  numberOfPages: '',
  submissionDate: '',
  additionalRequirements: '',
};

const courseOptions = [
  'Intermediate (MPC)',
  'Intermediate (BiPC)',
  'Intermediate (CEC / MEC)',
  'Engineering (B.Tech / BE / Diploma)',
  'Pharmacy (B.Pharm / Pharm.D / M.Pharm)',
  'MBBS / Medical',
  'Nursing (B.Sc Nursing / GNM)',
  'Degree (B.Sc / B.Com / BBA / BCA / BA)',
  'Post-Graduation (M.Sc / MBA / MCA / M.Tech)',
  'PhD / Research Scholar',
  'Other',
];

const serviceOptions = [
  'Record Writing Services (Starting at ₹400)',
  'Readymade Intermediate Record Books (MPC / BiPC)',
  'Handwritten Assignments (Starting at ₹50)',
  'Online Assignment Assistance (Starting at ₹50)',
  'Assignment Help (Subject-Wise)',
  'Diagrams and Drawings (Quotation)',
  'Art and Craft / Charts / Models (Quotation)',
  'Academic Projects & Reports (Quotation)',
  'Document Services / Formatting / Typing (Quotation)',
  'Thesis & Dissertation Support (Quotation)',
];

function getContextualFieldConfig(service: string): {
  label: string;
  options: string[];
} | null {
  if (service.includes('Record')) {
    return {
      label: 'Record Format Preference',
      options: [
        'Custom Written from My Manual / Readings',
        'Readymade Intermediate Record (MPC / BiPC)',
        'Observation Book + Practical Record',
      ],
    };
  }
  if (service.includes('Thesis')) {
    return {
      label: 'Citation / Referencing Style',
      options: ['APA (7th)', 'Vancouver', 'IEEE', 'Harvard', 'MLA', 'University Custom Format'],
    };
  }
  if (service.includes('Online Assignment')) {
    return {
      label: 'Preferred Digital Deliverable',
      options: ['Word (.docx) + PDF', 'PDF Only', 'Programming / Code + Report', 'PPT / Presentation'],
    };
  }
  if (service.includes('Handwritten')) {
    return {
      label: 'Paper Format Preference',
      options: ['A4 Ruled Sheets', 'A4 Unruled Sheets', 'College Assignment Booklet'],
    };
  }
  return null;
}

/**
 * Contact Page styled per official specification:
 * Soft Blue (#EAF1FA) background, Pure White (#FFFFFF) contact form & info cards,
 * Deep Navy (#142B52) headings, and Gold (#D5A642) buttons.
 */
export function ContactPage() {
  const [form, setForm] = useState<EnquiryFormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const contextualConfig = getContextualFieldConfig(form.serviceRequired);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};

    if (!form.studentName.trim()) {
      nextErrors.studentName = 'Please enter your full name.';
    }

    const digitsOnly = form.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phoneNumber = 'Please enter a valid 10-digit mobile or WhatsApp number.';
    }

    if (!form.course.trim()) {
      nextErrors.course = 'Please select your course.';
    }

    if (!form.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select the service required.';
    }

    if (!form.subject.trim()) {
      nextErrors.subject = 'Please enter the subject name.';
    }

    const qty = Number(form.quantity);
    if (!form.quantity.trim() || Number.isNaN(qty) || qty < 1) {
      nextErrors.quantity = 'Please enter at least 1 record or assignment.';
    }

    const pages = Number(form.numberOfPages);
    if (!form.numberOfPages.trim() || Number.isNaN(pages) || pages < 1) {
      nextErrors.numberOfPages = 'Please enter the approximate number of pages.';
    }

    if (!form.submissionDate.trim()) {
      nextErrors.submissionDate = 'Please choose your required submission date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Hello ${siteConfig.businessName},`,
      'I would like to submit a new academic enquiry:',
      '',
      `*Full Name:* ${form.studentName.trim()}`,
      `*Mobile Number:* ${form.phoneNumber.trim()}`,
      `*Course:* ${form.course.trim()}`,
      form.collegeName.trim() ? `*College Name:* ${form.collegeName.trim()}` : null,
      `*Service Required:* ${form.serviceRequired.trim()}`,
      contextualConfig && form.contextualDetail.trim()
        ? `*${contextualConfig.label}:* ${form.contextualDetail.trim()}`
        : null,
      `*Subject:* ${form.subject.trim()}`,
      `*Quantity:* ${form.quantity.trim()}`,
      `*Number of Pages:* ${form.numberOfPages.trim()}`,
      `*Submission Date:* ${form.submissionDate.trim()}`,
      form.additionalRequirements.trim()
        ? `*Additional Requirements:* ${form.additionalRequirements.trim()}`
        : null,
      '',
      'Please confirm pricing, availability, and delivery details.',
    ].filter(Boolean) as string[];

    const formattedMessage = lines.join('\n');
    const waUrl = buildWhatsAppUrl(formattedMessage);

    setSubmittedMessage(formattedMessage);
    setSubmittedWhatsAppUrl(waUrl);
    setCopied(false);

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const updateField = <K extends keyof EnquiryFormState>(key: K, value: EnquiryFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us & WhatsApp Enquiry Form | Record Writing 4YLL Hyderabad"
        description="Contact Record Writing 4YLL in Habsiguda, Tarnaka, Hyderabad via WhatsApp (8019612300), email (recordwriting4yll@gmail.com), phone, Instagram (@recordwriting_4yll), or our enquiry form."
        keywords="Contact Record Writing 4YLL, Habsiguda Record Writing, Tarnaka Record Writing, Record Writing WhatsApp Hyderabad, Assignment Enquiry Form Hyderabad"
      />

      {/* Page Header — Deep Navy to Royal Blue */}
      <section className="bg-gradient-to-br from-[#142B52] via-[#1b3a6b] to-[#244A7C] text-[#FFFFFF] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#D5A642]">
            Direct Communication · Habsiguda, Tarnaka, Hyderabad
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFFFFF] tracking-tight">
            Contact <span className="text-[#D5A642]">{siteConfig.businessName}</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EAF1FA]/90 max-w-2xl leading-relaxed">
            Fill out the enquiry form below to automatically generate a neatly formatted WhatsApp
            message with all your academic details, or reach out directly via WhatsApp, Phone,
            Email, or Instagram.
          </p>
        </div>
      </section>

      {/* Main Content Split — Soft Blue (#EAF1FA) background with Pure White cards & form */}
      <section className="py-14 sm:py-16 bg-[#EAF1FA] text-[#202938]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Information Column */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#142B52]/12 shadow-sm p-6 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#142B52]/10">
                <img
                  src={siteConfig.logoPath}
                  alt="Record Writing 4YLL logo"
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#D5A642]/70 bg-white shrink-0"
                />
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#142B52]">
                    {siteConfig.businessName}
                  </h2>
                  <p className="text-xs font-medium text-[#D5A642]">{siteConfig.tagline}</p>
                </div>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D5A642] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#667085]">Address</dt>
                    <dd className="text-[#142B52] font-semibold">{siteConfig.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#667085]">WhatsApp (Price Details &amp; Orders)</dt>
                    <dd>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${siteConfig.businessName}, please share price details for your services.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#142B52] font-semibold hover:text-[#D5A642] transition-colors tabular-nums"
                      >
                        {siteConfig.whatsappRawDisplay} ({siteConfig.displayPhone})
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D5A642] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#667085]">Phone</dt>
                    <dd>
                      <a
                        href={siteConfig.telHref}
                        className="text-[#142B52] font-semibold hover:text-[#D5A642] transition-colors tabular-nums"
                      >
                        {siteConfig.displayPhone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D5A642] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#667085]">Email</dt>
                    <dd>
                      <a
                        href={siteConfig.emailHref}
                        className="text-[#142B52] font-semibold hover:text-[#D5A642] transition-colors break-all"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-4 h-4 text-[#D5A642] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#667085]">Instagram</dt>
                    <dd>
                      <a
                        href={siteConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#142B52] font-semibold hover:text-[#D5A642] transition-colors"
                      >
                        {siteConfig.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#142B52]/10 grid grid-cols-1 gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.businessName}, I would like to know the price details for records / assignments.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#142B52] text-[#FFFFFF] text-sm font-semibold hover:bg-[#244A7C] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
                  <span>DM on Instagram</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF6E8] border border-[#F5EBDD] p-6">
              <h3 className="font-display text-base font-semibold text-[#142B52]">
                Starting Price Reference
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#202938] tabular-nums">
                <li>• Record Writing: Starting at ₹400 / record</li>
                <li>• Assignments (Handwritten &amp; Online): Starting at ₹50</li>
                <li>• Thesis, Diagrams &amp; Projects: Custom quotation</li>
              </ul>
            </div>
          </aside>

          {/* Right Pure White Enquiry Form Column */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#142B52]/12 shadow-sm p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#142B52]">
                Student Enquiry Form
              </h2>
              <p className="mt-1.5 text-sm text-[#667085]">
                Submitting this form prepares a complete WhatsApp enquiry message for{' '}
                <span className="text-[#142B52] font-semibold">{siteConfig.businessName}</span>.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 1. Student Name */}
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      1. Student Name <span className="text-[#D5A642]">*</span>
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      required
                      value={form.studentName}
                      onChange={(e) => updateField('studentName', e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.studentName)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] placeholder:text-[#667085]/70 focus:bg-[#FFFFFF] focus:border-[#D5A642]"
                    />
                    {errors.studentName && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>

                  {/* 2. Phone Number */}
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      2. Phone Number <span className="text-[#D5A642]">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      value={form.phoneNumber}
                      onChange={(e) => updateField('phoneNumber', e.target.value)}
                      placeholder="e.g., 9876543210"
                      aria-invalid={Boolean(errors.phoneNumber)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] placeholder:text-[#667085]/70 focus:bg-[#FFFFFF] focus:border-[#D5A642] tabular-nums"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phoneNumber}</span>
                      </p>
                    )}
                  </div>

                  {/* 3. Course */}
                  <div>
                    <label
                      htmlFor="course"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      3. Course <span className="text-[#D5A642]">*</span>
                    </label>
                    <select
                      id="course"
                      required
                      value={form.course}
                      onChange={(e) => updateField('course', e.target.value)}
                      aria-invalid={Boolean(errors.course)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] focus:bg-[#FFFFFF] focus:border-[#D5A642]"
                    >
                      <option value="">Select your course</option>
                      {courseOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.course && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.course}</span>
                      </p>
                    )}
                  </div>

                  {/* 4. College Name (optional) */}
                  <div>
                    <label
                      htmlFor="collegeName"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      4. College Name <span className="text-[#667085] font-normal">(optional)</span>
                    </label>
                    <input
                      id="collegeName"
                      type="text"
                      value={form.collegeName}
                      onChange={(e) => updateField('collegeName', e.target.value)}
                      placeholder="Your college or university name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] placeholder:text-[#667085]/70 focus:bg-[#FFFFFF] focus:border-[#D5A642]"
                    />
                  </div>

                  {/* 5. Service Required */}
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      5. Service Required <span className="text-[#D5A642]">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      required
                      value={form.serviceRequired}
                      onChange={(e) => {
                        const nextService = e.target.value;
                        const nextConfig = getContextualFieldConfig(nextService);
                        setForm((prev) => ({
                          ...prev,
                          serviceRequired: nextService,
                          contextualDetail: nextConfig ? nextConfig.options[0] : '',
                        }));
                      }}
                      aria-invalid={Boolean(errors.serviceRequired)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] focus:bg-[#FFFFFF] focus:border-[#D5A642]"
                    >
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dynamic Service-Specific Field */}
                  {contextualConfig && (
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contextualDetail"
                        className="block text-xs font-semibold text-[#244A7C] mb-1.5"
                      >
                        {contextualConfig.label}
                      </label>
                      <select
                        id="contextualDetail"
                        value={form.contextualDetail}
                        onChange={(e) => updateField('contextualDetail', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FFF6E8] border border-[#D5A642]/50 text-sm text-[#142B52] font-medium focus:border-[#D5A642]"
                      >
                        {contextualConfig.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* 6. Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      6. Subject <span className="text-[#D5A642]">*</span>
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      placeholder="e.g., Physics, Botany, Anatomy, Python"
                      aria-invalid={Boolean(errors.subject)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] placeholder:text-[#667085]/70 focus:bg-[#FFFFFF] focus:border-[#D5A642]"
                    />
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* 7. Number of Records or Assignments */}
                  <div>
                    <label
                      htmlFor="quantity"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      7. Number of Records or Assignments <span className="text-[#D5A642]">*</span>
                    </label>
                    <input
                      id="quantity"
                      type="number"
                      min={1}
                      max={100}
                      required
                      value={form.quantity}
                      onChange={(e) => updateField('quantity', e.target.value)}
                      aria-invalid={Boolean(errors.quantity)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] focus:bg-[#FFFFFF] focus:border-[#D5A642] tabular-nums"
                    />
                    {errors.quantity && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.quantity}</span>
                      </p>
                    )}
                  </div>

                  {/* 8. Number of Pages */}
                  <div>
                    <label
                      htmlFor="numberOfPages"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      8. Number of Pages <span className="text-[#D5A642]">*</span>
                    </label>
                    <input
                      id="numberOfPages"
                      type="number"
                      min={1}
                      max={2000}
                      required
                      value={form.numberOfPages}
                      onChange={(e) => updateField('numberOfPages', e.target.value)}
                      placeholder="e.g., 100 pages (1 record = 24 hrs)"
                      aria-invalid={Boolean(errors.numberOfPages)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] placeholder:text-[#667085]/70 focus:bg-[#FFFFFF] focus:border-[#D5A642] tabular-nums"
                    />
                    {errors.numberOfPages && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.numberOfPages}</span>
                      </p>
                    )}
                  </div>

                  {/* 9. Required Submission Date */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="submissionDate"
                      className="block text-xs font-semibold text-[#142B52] mb-1.5"
                    >
                      9. Required Submission Date <span className="text-[#D5A642]">*</span>
                    </label>
                    <input
                      id="submissionDate"
                      type="date"
                      required
                      value={form.submissionDate}
                      onChange={(e) => updateField('submissionDate', e.target.value)}
                      aria-invalid={Boolean(errors.submissionDate)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] focus:bg-[#FFFFFF] focus:border-[#D5A642] tabular-nums"
                    />
                    {errors.submissionDate && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.submissionDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* 10. Additional Requirements */}
                <div>
                  <label
                    htmlFor="additionalRequirements"
                    className="block text-xs font-semibold text-[#142B52] mb-1.5"
                  >
                    10. Additional Requirements{' '}
                    <span className="text-[#667085] font-normal">
                      (diagrams, readymade Inter record, college/Rapido delivery area, etc.)
                    </span>
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows={4}
                    value={form.additionalRequirements}
                    onChange={(e) => updateField('additionalRequirements', e.target.value)}
                    placeholder="Mention number of experiments, diagrams needed, ruled/unruled sheets, citation style, or pickup/delivery location in Hyderabad..."
                    className="w-full px-4 py-3 rounded-xl bg-[#EAF1FA]/45 border border-[#142B52]/15 text-sm text-[#202938] placeholder:text-[#667085]/70 focus:bg-[#FFFFFF] focus:border-[#D5A642]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Generate &amp; Send WhatsApp Enquiry</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(initialFormState);
                      setErrors({});
                      setSubmittedMessage(null);
                      setSubmittedWhatsAppUrl(null);
                    }}
                    className="px-4 py-3.5 rounded-xl text-xs font-semibold text-[#667085] hover:text-[#142B52] transition-colors"
                  >
                    Reset Form
                  </button>
                </div>
              </form>

              {/* Confirmation & Formatted WhatsApp Preview Box */}
              {submittedMessage && submittedWhatsAppUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-xl bg-[#FFF6E8] border border-[#D5A642] p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg font-semibold text-[#142B52]">
                        WhatsApp Enquiry Prepared (Not Yet Confirmed as an Order)
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#667085] leading-relaxed">
                        Submitting this form prepares your enquiry message—it does not automatically
                        confirm an order. Send the message below to{' '}
                        <span className="text-[#142B52] font-semibold tabular-nums">
                          {siteConfig.whatsappRawDisplay}
                        </span>{' '}
                        so our team can confirm exact pricing, availability, and delivery details
                        with you on WhatsApp.
                      </p>

                      <pre className="mt-4 p-4 rounded-lg bg-[#FFFFFF] border border-[#F5EBDD] text-xs text-[#202938] whitespace-pre-wrap font-sans leading-relaxed">
                        {submittedMessage}
                      </pre>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={submittedWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-[#FFFFFF] text-sm font-semibold hover:bg-[#15803d] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Open in WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#142B52]/15 text-[#142B52] text-xs font-semibold hover:border-[#D5A642] transition-colors"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
