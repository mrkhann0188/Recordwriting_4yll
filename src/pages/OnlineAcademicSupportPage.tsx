import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Calculator,
  CheckCircle2,
  ArrowRight,
  Laptop,
  Send,
  FileCheck2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AcademicSubpageHeader } from '../components/AcademicSubpageHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ServiceIcon3D, type ServiceIcon3DKey } from '../components/ServiceIcon3D';
import { ScrollReveal } from '../components/ScrollReveal';
import { EditorialImage } from '../components/EditorialImage';
import { DocumentUploadCard } from '../components/DocumentUploadCard';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { buildQuickEstimationWhatsAppUrl } from '../data/navigationData';
import { useEstimateModal } from '../context/EstimateModalContext';

interface OnlineSupportItem {
  id: string;
  title: string;
  priceHint: string;
  icon: ServiceIcon3DKey;
  description: string;
  features: string[];
  tint: string;
}

const onlineSupportItems: OnlineSupportItem[] = [
  {
    id: 'assignment-writing-support',
    title: 'Assignment Writing Support',
    priceHint: 'From ₹50',
    icon: 'assignments',
    description:
      'Clear, structured digital assignment assistance across Management, Engineering, Science, Nursing, Law, Commerce, and Humanities subjects.',
    features: ['Word & PDF deliverables', 'Rubric-aligned structure', 'Hours turnaround option'],
    tint: 'bg-white border-[#CBD5E1]',
  },
  {
    id: 'pdf-to-word-conversion',
    title: 'PDF to Word Conversion',
    priceHint: 'Custom quotation',
    icon: 'pdf-to-word',
    description:
      'Accurate manual conversion of scanned PDFs, image sheets, and fixed documents into clean, fully editable Microsoft Word files.',
    features: ['Tables & formatting preserved', 'Manual proofreading check', 'Clean DOCX output'],
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
  },
  {
    id: 'document-typing-formatting',
    title: 'Document Typing & Formatting',
    priceHint: 'Custom quotation',
    icon: 'typing-docs',
    description:
      'Fast, error-free typing of handwritten notes, lab manuals, question banks, and academic files with uniform fonts, margins, and headers.',
    features: ['Equations & tables formatted', 'Auto table of contents', 'Print-ready PDF export'],
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
  },
  {
    id: 'ppt-presentation-designing',
    title: 'PPT & Presentation Designing',
    priceHint: 'Custom quotation',
    icon: 'ppt-presentations',
    description:
      'Clean, visually engaging seminar, viva, and project defense PowerPoint presentations designed with custom academic themes and charts.',
    features: ['Editable PPTX slides', 'Custom visual hierarchy', 'Charts & infographics'],
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
  },
  {
    id: 'research-paper-formatting',
    title: 'Research Paper Formatting',
    priceHint: 'Custom quotation',
    icon: 'thesis-research',
    description:
      'Journal- and conference-ready manuscript layout aligned with IEEE, APA, MLA, Harvard, Chicago, or Vancouver style guidelines.',
    features: ['Reference & citation sync', 'Two-column & figure layout', 'Strict style accuracy'],
    tint: 'bg-white border-[#CBD5E1]',
  },
  {
    id: 'proofreading-grammar-correction',
    title: 'Proofreading & Grammar Correction',
    priceHint: 'Custom quotation',
    icon: 'proofreading',
    description:
      'Detailed grammar, spelling, punctuation, clarity, and academic tone review to polish drafts prior to university submission.',
    features: ['Clarity & flow polish', 'Consistent terminology', 'Tracked edits option'],
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
  },
  {
    id: 'excel-spss-data-analysis',
    title: 'Excel & SPSS Data Analysis',
    priceHint: 'Custom quotation',
    icon: 'project-reports',
    description:
      'Clean spreadsheet formulas, chart generation, descriptive/inferential tables, and SPSS output formatting for project and thesis chapters.',
    features: ['Structured statistical tables', 'Clean publication charts', 'Result interpretation guide'],
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
  },
  {
    id: 'charts-models-creative-projects',
    title: 'Charts, Models & Creative Projects',
    priceHint: 'Custom quotation',
    icon: 'charts-models',
    description:
      'Visual poster charts, labeled digital & hand-crafted academic diagrams, science exhibition visuals, and custom creative presentation boards.',
    features: ['Neat lettering & layout', 'Digital & print options', 'Tailored to subject brief'],
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
  },
  {
    id: 'project-reports-documentation',
    title: 'Project Reports & Documentation',
    priceHint: 'Custom quotation',
    icon: 'project-reports',
    description:
      'Major and Minor academic project documentation formatted with structured chapters, flow diagrams, annexures, and bibliography.',
    features: ['B.Tech, MBA, Degree & PG', 'List of figures & tables', 'Binding-ready PDF'],
    tint: 'bg-white border-[#CBD5E1]',
  },
  {
    id: 'sop-admission-documentation',
    title: 'SOP & Admission Documentation',
    priceHint: 'Custom quotation',
    icon: 'handwritten-records',
    description:
      'Professional formatting, proofreading, and structural editing for Statements of Purpose, academic CVs, and university admission documents.',
    features: ['Polished formal tone', 'Clean executive layout', 'Confidential handling'],
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
  },
];

export function OnlineAcademicSupportPage() {
  const { openEstimateModal } = useEstimateModal();

  return (
    <>
      <SeoHead
        title="Online Academic Support – Typed Assignments, PDF to Word, PPT, SPSS | Record Writing 4YLL"
        description="Remote academic support via WhatsApp & email: assignment support from ₹50, PDF to Word conversion, typing & formatting, PPT designing, SPSS analysis, proofreading, project reports, and SOP formatting."
        keywords="Online Academic Support Hyderabad, PDF to Word Conversion, PPT Designing Students, Excel SPSS Data Analysis, Document Typing Formatting, Proofreading Grammar Correction, SOP Admission Documentation"
      />

      <AcademicSubpageHeader
        eyebrow="Dedicated Digital Academic Division · Remote & Fast"
        breadcrumbLabel="Online Academic Support"
        title={
          <>
            Modern <span className="italic font-semibold text-[#D4AF37]">Online Academic</span>{' '}
            Support &amp; Documentation
          </>
        }
        description="Clean, submission-ready digital files — from assignments starting from ₹50 to PPT decks, PDF-to-Word conversions, SPSS tables, proofreading, and admission documentation delivered straight to your WhatsApp or email."
        actions={
          <>
            <a
              href={buildQuickEstimationWhatsAppUrl('Online Academic Support')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Quick Enquiry</span>
            </a>
            <button
              type="button"
              onClick={() => openEstimateModal({ serviceType: 'Assignment' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-[#2DD4BF]/50 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Get Price Estimation</span>
            </button>
          </>
        }
        aside={
          <div className="rounded-2xl overflow-hidden border-2 border-[#14B8A6]/50 bg-[#071224] shadow-2xl">
            <div className="aspect-[4/3] overflow-hidden">
              <EditorialImage
                src={siteConfig.editorialImages.onlineWorkspace}
                alt="Clean academic digital study workspace displaying formatted documents"
                className="w-full h-full object-cover"
                fallbackTitle="Online Academic Desk"
              />
            </div>
            <div className="p-4 bg-[#112647] flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-white">Assignments Starting from ₹50</span>
              <span className="text-[#FDE68A] font-bold">Word · PDF · PPT · Excel</span>
            </div>
          </div>
        }
      />

      {/* 3-Step Remote Workflow */}
      <section className="py-10 bg-[#FBF7F0] border-b border-[#E6D5A9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: Send, step: '01', title: 'Share Your Files', text: 'Send PDF, DOC, or prompt images on WhatsApp or Email.' },
            { icon: Laptop, step: '02', title: 'Confirm Estimate', text: 'Receive clear upfront pricing & target delivery time.' },
            { icon: FileCheck2, step: '03', title: 'Receive Digital Files', text: 'Download formatted DOCX, PDF, PPTX, or Excel sheets.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="rounded-2xl bg-white border border-[#CBD5E1] p-5 flex items-start gap-4 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#0B1B34] text-[#2DD4BF] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">Step {item.step}</p>
                  <h2 className="font-display text-lg font-bold text-[#0B1B34]">{item.title}</h2>
                  <p className="text-xs text-[#475569] mt-1">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* All 10 Subsections */}
      <section className="py-16 bg-[#F4F7FB] border-b border-[#CBD5E1]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
                10 Digital Support Services
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
                Fast, Reliable Digital Academic Assistance
              </h2>
            </div>
            <Link
              to="/assignment-help"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#0D9488] transition-colors whitespace-nowrap"
            >
              <span>Browse Subject-Wise Help</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {onlineSupportItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={Math.min(idx * 0.04, 0.24)} className="h-full">
                <article id={item.id} className="scroll-mt-28 h-full">
                  <Tilt3DCard
                    maxTilt={5}
                    className={`rounded-2xl border p-6 shadow-sm hover:shadow-xl transition-shadow ${item.tint}`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <ServiceIcon3D icon={item.icon} className="w-12 h-12" />
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#D4AF37]/60 text-xs font-bold text-[#0B1B34] whitespace-nowrap">
                        {item.priceHint}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B1B34]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#334155] leading-relaxed">{item.description}</p>

                    <ul className="mt-4 space-y-1.5 text-xs font-medium text-[#0F172A]">
                      {item.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-5 flex items-center gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${siteConfig.businessName}!\n\nI would like to enquire about: ${item.title} (${item.priceHint}).\nPlease share timeline and quotation.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    </div>
                  </Tilt3DCard>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Upload Requirements Right From Online Support Page */}
      <section className="py-14 bg-[#EEF4FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <DocumentUploadCard id="online-upload" />
        </div>
      </section>
    </>
  );
}
