import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ArrowRight,
  FileCheck2,
  ShieldCheck,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AcademicSubpageHeader } from '../components/AcademicSubpageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ServiceIcon3D, type ServiceIcon3DKey } from '../components/ServiceIcon3D';
import { ScrollReveal } from '../components/ScrollReveal';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

interface ThesisSubItem {
  id: string;
  title: string;
  icon: ServiceIcon3DKey;
  description: string;
  focus: string;
  tint: string;
}

const thesisSubServices: ThesisSubItem[] = [
  {
    id: 'thesis-writing-assistance',
    title: 'Thesis Writing Assistance',
    icon: 'thesis-research',
    description:
      'Structured academic guidance, outline planning, chapter organization, and drafting support tailored for Master’s, MD/MS, and doctoral researchers.',
    focus: 'PG, Medical & PhD chapter guidance',
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
  },
  {
    id: 'dissertation-formatting',
    title: 'Dissertation Formatting',
    icon: 'typing-docs',
    description:
      'Strict university template compliance including margins, heading styles, auto-generated table of contents, list of figures/tables, and page numbering.',
    focus: 'University guideline alignment',
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
  },
  {
    id: 'research-proposal-preparation',
    title: 'Research Proposal Preparation',
    icon: 'handwritten-records',
    description:
      'Clear structuring and formatting of research synopses, problem statements, objectives, hypotheses, and timeline charts for guide approval.',
    focus: 'Synopsis & proposal formatting',
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
  },
  {
    id: 'literature-review-assistance',
    title: 'Literature Review Assistance',
    icon: 'assignments',
    description:
      'Organizing reference papers into clear thematic tables, citation consistency checks, and clean bibliography styling across major academic formats.',
    focus: 'Reference matrices & APA/IEEE sync',
    tint: 'bg-white border-[#CBD5E1]',
  },
  {
    id: 'research-methodology-support',
    title: 'Research Methodology Support',
    icon: 'practical-lab',
    description:
      'Clean presentation of research design flowcharts, sampling frames, questionnaire layouts, and methodology tables for clear examiner review.',
    focus: 'Design diagrams & variable tables',
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
  },
  {
    id: 'data-analysis-interpretation',
    title: 'Data Analysis & Interpretation',
    icon: 'project-reports',
    description:
      'Statistical table formatting, Excel & SPSS chart design, clear visual graphs, and structured interpretation summaries for your findings chapter.',
    focus: 'SPSS & Excel outputs formatted neatly',
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
  },
  {
    id: 'research-paper-formatting',
    title: 'Research Paper Formatting',
    icon: 'pdf-to-word',
    description:
      'Journal- and conference-ready manuscript layout in single- or two-column templates aligned with IEEE, APA, MLA, Harvard, or Vancouver rules.',
    focus: 'Publication-ready layout check',
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
  },
  {
    id: 'plagiarism-similarity-review',
    title: 'Plagiarism & Similarity Review',
    icon: 'proofreading',
    description:
      'Detailed citation auditing, paraphrasing guidance, and similarity-reduction suggestions to strengthen academic integrity prior to submission.',
    focus: 'Originality & proper attribution',
    tint: 'bg-white border-[#CBD5E1]',
  },
  {
    id: 'editing-proofreading',
    title: 'Editing & Proofreading',
    icon: 'proofreading',
    description:
      'Careful grammar, spelling, punctuation, academic tone, flow, and consistency editing across all chapters and appendices.',
    focus: 'Language & clarity polish',
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
  },
  {
    id: 'final-thesis-printing-binding',
    title: 'Final Thesis Printing & Binding',
    icon: 'charts-models',
    description:
      'Print-ready PDF preparation with bleed/margin checks plus local Hyderabad guidance for spiral, soft-bound, and gold-embossed hard binding.',
    focus: 'Final export & Hyderabad binding support',
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
  },
];

export function ThesisDissertationPage() {
  const thesisAssistanceUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}!\n\nI would like to Request Thesis Assistance (academic guidance, formatting & documentation support).\n\n• Degree / Course: \n• Service Needed: \n• Approximate Pages: \n• Target Submission Date: \n\nPlease share timeline and quotation details.`,
  );

  return (
    <>
      <SeoHead
        title="Thesis & Dissertation Support – Formatting, Editing & Guidance | Record Writing 4YLL"
        description="Dedicated Thesis & Dissertation support in Hyderabad: academic guidance, formatting, research proposal preparation, literature review, SPSS data presentation, similarity review, proofreading, and printing support."
        keywords="Thesis Writing Assistance, Dissertation Formatting Hyderabad, Research Proposal Preparation, Literature Review Assistance, Data Analysis Interpretation, Plagiarism Review, Final Thesis Printing Binding"
      />

      <AcademicSubpageHeader
        eyebrow="Dedicated Research & Postgraduate Division · Custom Quotation"
        breadcrumbLabel="Thesis & Dissertation"
        title={
          <>
            <span className="italic font-semibold text-[#D4AF37]">Thesis &amp; Dissertation</span>{' '}
            Guidance &amp; Formatting
          </>
        }
        description="Sophisticated academic guidance, editing, formatting, data presentation, and documentation support tailored for Postgraduate, Medical (MD/MS), and PhD scholars."
        actions={
          <>
            <a
              href={thesisAssistanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] hover:from-[#0F766E] hover:to-[#1E40AF] text-white text-xs sm:text-sm font-bold border border-[#2DD4BF]/40 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Request Thesis Assistance</span>
            </a>
            <Link
              to="/contact#upload-requirements"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/25 hover:border-[#D4AF37] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Share Draft / Guidelines</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            </Link>
          </>
        }
        aside={
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#D4AF37]/50 bg-[#071224] shadow-2xl">
            <div className="aspect-[4/3] overflow-hidden">
              <EditorialImage
                src={siteConfig.editorialImages.thesisVolumes}
                alt="Hardcover academic thesis volumes and formatted research documentation"
                className="w-full h-full object-cover"
                fallbackTitle="Thesis & Dissertation Volumes"
              />
            </div>
            <div className="p-4 bg-[#112647] flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-white">PG · MD/MS · PhD Scholars</span>
              <span className="text-[#D4AF37] font-bold">Confidential Support</span>
            </div>
          </div>
        }
      />

      {/* Academic Scope Notice */}
      <section className="py-6 bg-[#FBF7F0] border-b border-[#E6D5A9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-[#D4AF37]/60 p-5 flex items-start gap-3.5 shadow-sm">
            <ShieldCheck className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
              <strong className="text-[#0B1B34]">Academic Guidance &amp; Support Scope:</strong>{' '}
              Our Thesis &amp; Dissertation services are positioned strictly as{' '}
              <strong className="text-[#0B1B34]">
                academic guidance, editing, formatting, citation styling, visual data presentation,
                and documentation support
              </strong>{' '}
              to help researchers present their original work clearly and meet university template
              requirements.
            </p>
          </div>
        </div>
      </section>

      {/* All 10 Thesis & Dissertation Subsections */}
      <section className="py-16 bg-[#F4F7FB] border-b border-[#CBD5E1]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              10 Specialized Research Support Services
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              End-to-End Thesis Documentation &amp; Editorial Precision
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Every research project is quoted individually based on chapter volume, formatting
              requirements, citation style, and target review date.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {thesisSubServices.map((service, idx) => (
              <ScrollReveal key={service.id} delay={Math.min(idx * 0.04, 0.24)} className="h-full">
                <article id={service.id} className="scroll-mt-28 h-full">
                  <Tilt3DCard
                    maxTilt={5}
                    className={`rounded-2xl border p-6 shadow-sm hover:shadow-xl transition-shadow ${service.tint}`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <ServiceIcon3D icon={service.icon} className="w-12 h-12" />
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-[#CBD5E1] text-[11px] font-bold text-[#0B1B34] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B1B34]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-4 rounded-xl bg-white/85 border border-[#CBD5E1]/80 px-3.5 py-2 text-xs text-[#334155] flex items-center gap-2">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
                      <span>{service.focus}</span>
                    </div>

                    <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#0B1B34]/10">
                      <span className="text-xs font-semibold text-[#475569]">Custom quotation</span>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${siteConfig.businessName}!\n\nI would like to enquire about: ${service.title} (Thesis & Dissertation Division).\nPlease share timeline and quotation.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Request Assistance</span>
                      </a>
                    </div>
                  </Tilt3DCard>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Citation Styles & Consultation Process */}
      <section className="py-14 bg-[#EEF4FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#0B1B34] to-[#12326B] text-white p-7 sm:p-10 border border-[#D4AF37]/40 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2DD4BF]">
                Citation &amp; Referencing Standards
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Compatible With All Major University Formats
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {siteConfig.referencingStyles.map((style) => (
                  <span
                    key={style}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold text-[#FDE68A]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
                    <span>{style}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={thesisAssistanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Request Thesis Assistance</span>
              </a>
              <Link
                to="/our-work?cat=Thesis+%26+Dissertation+Samples"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#0B1B34] hover:bg-[#EAF6F5] text-xs font-bold transition-colors"
              >
                <span>View Formatting Examples</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
