import { useState } from 'react';
import {
  Globe2,
  MessageCircle,
  Clock,
  CreditCard,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AcademicSubpageHeader } from '../components/AcademicSubpageHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ServiceIcon3D, type ServiceIcon3DKey } from '../components/ServiceIcon3D';
import { ScrollReveal } from '../components/ScrollReveal';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

interface CountryOption {
  name: string;
  code: string;
  styles: string;
  timezoneNote: string;
  delivery: string;
}

const countries: CountryOption[] = [
  { name: 'United Kingdom', code: 'UK', styles: 'Harvard, APA 7th, OSCOLA', timezoneNote: 'GMT / BST aligned updates', delivery: 'Digital DOCX, PDF & PPTX' },
  { name: 'United States', code: 'USA', styles: 'APA 7th, MLA 9th, Chicago, IEEE', timezoneNote: 'EST / CST / PST flexible', delivery: 'Digital DOCX, PDF & PPTX' },
  { name: 'Canada', code: 'CA', styles: 'APA 7th, MLA, Chicago', timezoneNote: 'EST / PST evening handovers', delivery: 'Digital DOCX, PDF & PPTX' },
  { name: 'Australia', code: 'AU', styles: 'APA 7th, Harvard AGPS, IEEE', timezoneNote: 'AEST quick morning turnaround', delivery: 'Digital DOCX, PDF & PPTX' },
  { name: 'Germany & Europe', code: 'EU', styles: 'IEEE, APA, DIN 1505, Harvard', timezoneNote: 'CET friendly scheduling', delivery: 'Digital DOCX, PDF & LaTeX notes' },
  { name: 'Ireland', code: 'IE', styles: 'Harvard, APA 7th, Vancouver', timezoneNote: 'IST / GMT coordinated', delivery: 'Digital DOCX, PDF & PPTX' },
  { name: 'UAE & Middle East', code: 'UAE', styles: 'APA 7th, Harvard, IEEE', timezoneNote: 'GST near-real-time chat', delivery: 'Digital DOCX, PDF & PPTX' },
  { name: 'Singapore & New Zealand', code: 'SG/NZ', styles: 'APA 7th, Harvard, IEEE', timezoneNote: 'SGT / NZST synced delivery', delivery: 'Digital DOCX, PDF & PPTX' },
];

const internationalServices: Array<{
  id: string;
  title: string;
  icon: ServiceIcon3DKey;
  desc: string;
  tint: string;
}> = [
  { id: 'international-assignment-support', title: 'International Assignment Support', icon: 'assignments', desc: 'Structured digital guidance and formatting aligned with international university marking rubrics.', tint: 'bg-white border-[#CBD5E1]' },
  { id: 'online-academic-assistance', title: 'Online Academic Assistance', icon: 'typing-docs', desc: 'Direct WhatsApp & email coordination across time zones for smooth remote academic support.', tint: 'bg-[#EEF4FA] border-[#BFDBFE]' },
  { id: 'research-paper-formatting', title: 'Research Paper Formatting', icon: 'thesis-research', desc: 'Manuscript alignment with APA 7th, Harvard, IEEE, MLA, Chicago, or Vancouver styles.', tint: 'bg-[#EAF6F5] border-[#99F6E4]' },
  { id: 'thesis-dissertation-support', title: 'Thesis & Dissertation Support', icon: 'thesis-research', desc: 'Master’s and doctoral formatting, chapter layout, referencing, and editing assistance.', tint: 'bg-[#FBF7F0] border-[#E6D5A9]' },
  { id: 'document-formatting-editing', title: 'Document Formatting & Editing', icon: 'proofreading', desc: 'Grammar refinement, academic tone consistency, margins, headings, and table cleanup.', tint: 'bg-white border-[#CBD5E1]' },
  { id: 'ppt-presentation-designing', title: 'PPT & Presentation Designing', icon: 'ppt-presentations', desc: 'Modern seminar and defense PowerPoint decks tailored for global academic standards.', tint: 'bg-[#EEF4FA] border-[#BFDBFE]' },
  { id: 'pdf-to-word-conversion', title: 'PDF to Word Conversion', icon: 'pdf-to-word', desc: 'Accurate conversion of scanned PDFs and notes into cleanly formatted editable Word files.', tint: 'bg-[#EAF6F5] border-[#99F6E4]' },
  { id: 'online-project-documentation', title: 'Online Project Documentation', icon: 'project-reports', desc: 'Capstone reports, technical documentation, charts, diagrams, and appendix formatting.', tint: 'bg-[#FBF7F0] border-[#E6D5A9]' },
  { id: 'university-application-documentation', title: 'University Application Documentation', icon: 'handwritten-records', desc: 'Polished layout and proofreading for Statements of Purpose, academic CVs, and cover letters.', tint: 'bg-white border-[#CBD5E1]' },
  { id: 'international-delivery-digital', title: 'International Delivery & Digital Services', icon: 'charts-models', desc: 'Fast encrypted digital delivery via email or WhatsApp; courier options quoted separately.', tint: 'bg-[#EEF4FA] border-[#BFDBFE]' },
];

const internationalFaqs = [
  {
    q: 'How do international students pay for services?',
    a: 'We confirm the exact payment method and currency details directly on WhatsApp or email before work begins. Common options include international bank transfers, UPI (for Indian families abroad), and mutually confirmed digital transfer methods.',
  },
  {
    q: 'How do you handle time-zone differences?',
    a: 'All deadlines are logged strictly in your local university time zone alongside IST. We share milestone previews on WhatsApp or email so you can review comfortably.',
  },
  {
    q: 'Which referencing formats do you support?',
    a: 'We format APA (6th & 7th), Harvard, IEEE, MLA, Chicago, Vancouver, Oxford, and custom university-specific referencing guides.',
  },
  {
    q: 'Is my academic document kept confidential?',
    a: 'Yes. Files shared for formatting, editing, or academic guidance are never reused, published, or shared with third parties.',
  },
];

export function InternationalStudentsPage() {
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(countries[0]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const intlWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}!\n\nI am an INTERNATIONAL STUDENT enquiry:\n• Country / Region: ${selectedCountry.name}\n• Preferred Citation Style: ${selectedCountry.styles}\n• Service Needed: \n• Deadline (with time zone): \n\nPlease share international quotation and payment options.`,
  );

  return (
    <>
      <SeoHead
        title="International Students – Global Online Academic Support | Record Writing 4YLL"
        description="Dedicated digital academic support for students in the UK, USA, Canada, Australia, Germany, Ireland, UAE, and Singapore: formatting, assignments, PPTs, thesis editing & SOP polish."
        keywords="International Students Academic Support, UK USA Canada Australia Student Formatting, APA Harvard IEEE Formatting, Online Dissertation Support, SOP Document Formatting"
      />

      <AcademicSubpageHeader
        eyebrow="Global Digital Academic Desk · UK · USA · Canada · Australia · UAE"
        breadcrumbLabel="International Students"
        title={
          <>
            Trusted Support for{' '}
            <span className="italic font-semibold text-[#D4AF37]">International Students</span>{' '}
            Worldwide
          </>
        }
        description="Time-zone aware digital academic formatting, editing, presentation design, thesis documentation, and admission paperwork polish — delivered reliably via WhatsApp and email."
        actions={
          <>
            <a
              href={intlWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Contact for International Enquiries</span>
            </a>
            <a
              href="#countries-we-serve"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-[#2DD4BF]/50 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <Globe2 className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
              <span>Select Your Country</span>
            </a>
          </>
        }
        aside={
          <div className="rounded-2xl bg-gradient-to-br from-[#112647] to-[#071224] border-2 border-[#14B8A6]/45 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0D9488]/20 border border-[#2DD4BF]/40 flex items-center justify-center">
                <Globe2 className="w-6 h-6 text-[#2DD4BF]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Global Delivery
                </p>
                <p className="font-display text-xl font-bold text-white">8+ Regions Served</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {['UK & Ireland', 'USA & Canada', 'Australia & NZ', 'UAE & Europe'].map((region) => (
                <div
                  key={region}
                  className="rounded-xl bg-white/8 border border-white/15 px-3 py-2.5 text-[#E2E8F0] font-semibold flex items-center gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                  <span>{region}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* Interactive Countries We Serve Selector */}
      <section
        id="countries-we-serve"
        className="scroll-mt-24 py-14 bg-[#FBF7F0] border-b border-[#E6D5A9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              Interactive Region Selector
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Countries We Serve
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Select your study region to preview citation standards, time-zone sync, and prepare a
              tailored WhatsApp enquiry.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 mb-7">
            {countries.map((c) => {
              const active = c.code === selectedCountry.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setSelectedCountry(c)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B1B34] text-white border-[#D4AF37] shadow-md'
                      : 'bg-white text-[#0B1B34] border-[#CBD5E1] hover:border-[#0D9488]'
                  }`}
                >
                  <span className="text-[#2DD4BF] mr-1.5">{c.code}</span>
                  {c.name}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#0B1B34] via-[#112647] to-[#12326B] text-white border border-[#14B8A6]/40 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-xl">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-white/8 border border-white/15 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2DD4BF]">
                  Selected Region
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  {selectedCountry.name}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/15 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
                  Citation Styles
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{selectedCountry.styles}</p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/15 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">
                  Scheduling &amp; Format
                </p>
                <p className="mt-1 text-xs font-medium text-[#E2E8F0]">
                  {selectedCountry.timezoneNote} · {selectedCountry.delivery}
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={intlWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire for {selectedCountry.code}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* All 10 International Subsections */}
      <section className="py-16 bg-[#F4F7FB] border-b border-[#CBD5E1]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              10 International Digital Services
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Tailored for Global Academic Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internationalServices.map((srv, idx) => (
              <ScrollReveal key={srv.id} delay={Math.min(idx * 0.04, 0.24)} className="h-full">
                <article id={srv.id} className="scroll-mt-28 h-full">
                  <Tilt3DCard
                    maxTilt={5}
                    className={`rounded-2xl border p-6 shadow-sm hover:shadow-xl transition-shadow ${srv.tint}`}
                  >
                    <ServiceIcon3D icon={srv.icon} className="w-12 h-12 mb-4" />
                    <h3 className="font-display text-xl font-bold text-[#0B1B34]">{srv.title}</h3>
                    <p className="mt-2 text-sm text-[#334155] leading-relaxed">{srv.desc}</p>
                    <div className="mt-auto pt-5">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${siteConfig.businessName}!\n\nInternational enquiry (${selectedCountry.name}) for: ${srv.title}.\nPlease share timeline and quotation.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] hover:text-[#1D4ED8] transition-colors"
                      >
                        <span>Enquire on WhatsApp</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </Tilt3DCard>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works, Delivery Timelines & Payment Options */}
      <section className="py-16 bg-white border-b border-[#CBD5E1]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] p-6 space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#0B1B34]">How It Works</h3>
            <ol className="space-y-3 text-sm text-[#334155]">
              {[
                'Share university brief & rubric via WhatsApp or email.',
                'Receive time-zone matched delivery quote & confirmation.',
                'Review formatting milestones cleanly in chat.',
                'Download final polished DOCX, PDF, or PPTX files.',
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#0B1B34] text-[#FDE68A] text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-[#EAF6F5] border border-[#99F6E4] p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#0D9488]">
              <Clock className="w-5 h-5" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-[#0B1B34]">Delivery Timelines</h3>
            </div>
            <ul className="space-y-3 text-sm text-[#334155]">
              <li className="border-b border-[#0D9488]/20 pb-2.5">
                <strong className="text-[#0B1B34]">Short Assignments / PPTs:</strong> Fast turnaround aligned to your local submission time.
              </li>
              <li className="border-b border-[#0D9488]/20 pb-2.5">
                <strong className="text-[#0B1B34]">Formatting &amp; Proofreading:</strong> Scheduled by page count and citation style.
              </li>
              <li>
                <strong className="text-[#0B1B34]">Thesis &amp; Research Projects:</strong> Chapter-wise milestone delivery confirmed upfront.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-[#FBF7F0] border border-[#E6D5A9] p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#B45309]">
              <CreditCard className="w-5 h-5" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-[#0B1B34]">International Payment Options</h3>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              We share transparent custom quotations and confirm convenient payment instructions
              directly on WhatsApp or email before starting work.
            </p>
            <div className="rounded-xl bg-white border border-[#E6D5A9] p-3.5 text-xs text-[#334155] flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Supported options include UPI (via India), bank transfer, and confirmed international transfer methods.</span>
            </div>
          </div>
        </div>
      </section>

      {/* International FAQs */}
      <section className="py-14 bg-[#F4F7FB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#0B1B34] mb-6 text-center">
            International Student FAQs
          </h2>
          <div className="space-y-3">
            {internationalFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-[#CBD5E1] overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-bold text-[#0B1B34] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0D9488] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
