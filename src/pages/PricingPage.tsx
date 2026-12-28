import { MessageCircle, Calculator, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { AcademicSubpageHeader } from '../components/AcademicSubpageHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ServiceIcon3D, type ServiceIcon3DKey } from '../components/ServiceIcon3D';
import { QuickPriceEstimator } from '../components/QuickPriceEstimator';
import { ScrollReveal } from '../components/ScrollReveal';
import { buildQuickEstimationWhatsAppUrl } from '../data/navigationData';
import { useEstimateModal } from '../context/EstimateModalContext';

interface PricingCategory {
  id: string;
  title: string;
  indicator: string;
  icon: ServiceIcon3DKey;
  description: string;
  factors: string[];
  tint: string;
  estimateService: 'Handwritten Record' | 'Assignment' | 'Other service';
}

const pricingCategories: PricingCategory[] = [
  {
    id: 'record-writing-pricing',
    title: 'Record Writing',
    indicator: 'Starting from ₹400',
    icon: 'handwritten-records',
    description:
      'Handwritten practical records, lab manuals, and Intermediate MPC/BiPC sets tailored cleanly to your college syllabus.',
    factors: ['Number of pages', 'Diagram complexity', 'Standard vs. 24-hr express delivery'],
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
    estimateService: 'Handwritten Record',
  },
  {
    id: 'assignment-support-pricing',
    title: 'Assignment Support',
    indicator: 'Starting from ₹50',
    icon: 'assignments',
    description:
      'Neat handwritten or formatted digital assignments completed efficiently in hours for college deadlines.',
    factors: ['Subject & word/page count', 'Handwritten vs. Word/PDF format', 'Submission urgency'],
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
    estimateService: 'Assignment',
  },
  {
    id: 'project-documentation-pricing',
    title: 'Project Documentation',
    indicator: 'Custom quotation',
    icon: 'project-reports',
    description:
      'Major and Minor project report formatting, diagrams, annexures, front pages, and print-ready PDF exports.',
    factors: ['Chapter volume', 'Charts / technical diagrams', 'Binding guidance needed'],
    tint: 'bg-white border-[#CBD5E1]',
    estimateService: 'Other service',
  },
  {
    id: 'ppt-designing-pricing',
    title: 'PPT & Presentation Designing',
    indicator: 'Custom quotation',
    icon: 'ppt-presentations',
    description:
      'Custom seminar, viva, and project defense slide decks designed with clear hierarchy and charts.',
    factors: ['Total number of slides', 'Custom charts & visuals', 'Turnaround schedule'],
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
    estimateService: 'Other service',
  },
  {
    id: 'thesis-pricing',
    title: 'Thesis & Dissertation Services',
    indicator: 'Custom quotation',
    icon: 'thesis-research',
    description:
      'Dedicated PG, Medical (MD/MS), and PhD formatting, editing, citation styling, and similarity-check guidance.',
    factors: ['Degree level & university guide', 'SPSS/Excel tables scope', 'Referencing style'],
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
    estimateService: 'Other service',
  },
  {
    id: 'international-pricing',
    title: 'International Student Pricing',
    indicator: 'Custom quotation',
    icon: 'pdf-to-word',
    description:
      'Transparent quotations for students in the UK, USA, Canada, Australia, Europe, UAE, and Singapore.',
    factors: ['Local rubric & citation style', 'Time-zone delivery window', 'Document scope'],
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
    estimateService: 'Other service',
  },
  {
    id: 'bulk-discounts-pricing',
    title: 'Bulk Order Discounts',
    indicator: 'Custom quotation',
    icon: 'charts-models',
    description:
      'Special batch pricing for student groups, lab batches, and classmates submitting multiple practical records together.',
    factors: ['Number of records / files', 'Shared deadline window', 'Single pickup point'],
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
    estimateService: 'Handwritten Record',
  },
  {
    id: 'custom-estimation-pricing',
    title: 'Custom Price Estimation',
    indicator: 'Request on WhatsApp',
    icon: 'proofreading',
    description:
      'Unique combination of typing, PDF-to-Word, diagrams, charts, or proofreading? Share your exact list for a fast quote.',
    factors: ['Exact service required', 'Pages & subject / course', 'Target submission date'],
    tint: 'bg-white border-[#CBD5E1]',
    estimateService: 'Other service',
  },
];

export function PricingPage() {
  const { openEstimateModal } = useEstimateModal();
  const estimationWhatsApp = buildQuickEstimationWhatsAppUrl('Academic / Record Writing Services');

  return (
    <>
      <SeoHead
        title="Pricing & Free Price Estimation – Records from ₹400, Assignments from ₹50 | Record Writing 4YLL"
        description="Transparent starting-price indicators for Record Writing 4YLL: practical records starting from ₹400, assignments starting from ₹50, and custom WhatsApp quotations for projects, PPTs, thesis, and bulk orders."
        keywords="Record Writing Price Hyderabad, Record Writing 4YLL Pricing, Practical Record Starting ₹400, Assignment Starting ₹50, Custom Price Estimation WhatsApp"
      />

      <AcademicSubpageHeader
        eyebrow="Transparent Starting Indicators · Zero Hidden Charges"
        breadcrumbLabel="Pricing"
        title={
          <>
            Clear Starting Rates &amp;{' '}
            <span className="italic font-semibold text-[#D4AF37]">Free Price Estimation</span>
          </>
        }
        description="Because academic work varies by page count, diagram complexity, course, and submission urgency, we share starting indicators here and confirm exact quotations directly on WhatsApp."
        actions={
          <>
            <a
              href={estimationWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>GET PRICE ESTIMATION</span>
            </a>
            <button
              type="button"
              onClick={() => openEstimateModal()}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-[#2DD4BF]/50 text-sm font-semibold cursor-pointer transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Use Quick Enquiry Form</span>
            </button>
          </>
        }
        aside={
          <div className="rounded-2xl bg-[#112647] border-2 border-[#D4AF37]/50 p-6 shadow-2xl space-y-4 text-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Starting Indicators</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-sm text-[#CBD5E1]">Record Writing</span>
              <span className="font-display text-2xl font-bold text-[#D4AF37] tabular-nums">
                From ₹400
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-sm text-[#CBD5E1]">Assignment Support</span>
              <span className="font-display text-2xl font-bold text-[#2DD4BF] tabular-nums">
                From ₹50
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#CBD5E1]">All Other Services</span>
              <span className="text-sm font-bold text-white">Custom quotation</span>
            </div>
          </div>
        }
      />

      {/* 8 Pricing Category Cards */}
      <section className="py-16 bg-[#F4F7FB] border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              8 Pricing Categories
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Flexible Student-Friendly Quotations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Every quote is confirmed upfront before writing begins. Tap{' '}
              <strong className="text-[#0B1B34]">Get Price Estimation</strong> on any category to
              open WhatsApp with a pre-filled checklist.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricingCategories.map((cat, idx) => (
              <ScrollReveal key={cat.id} delay={Math.min(idx * 0.04, 0.24)} className="h-full">
                <article id={cat.id} className="scroll-mt-28 h-full">
                  <Tilt3DCard
                    maxTilt={5}
                    className={`rounded-2xl border p-6 shadow-sm hover:shadow-xl transition-shadow ${cat.tint}`}
                  >
                    <ServiceIcon3D icon={cat.icon} className="w-12 h-12 mb-4" />
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0B1B34] text-[#FDE68A] text-xs font-bold tabular-nums mb-3 self-start">
                      {cat.indicator}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0B1B34] leading-snug">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {cat.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#0F172A]">
                      {cat.factors.map((f) => (
                        <li key={f} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5">
                      <a
                        href={buildQuickEstimationWhatsAppUrl(cat.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1B34] hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                        <span>Get Estimate</span>
                      </a>
                    </div>
                  </Tilt3DCard>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Prominent Estimation Banner */}
      <section className="py-12 bg-[#0B1B34] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2DD4BF]">
            Instant WhatsApp Quotation · +91 80196 12300
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Ready for Your Custom Price Estimate?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto">
            Our pre-filled WhatsApp message prompts you for Service Required, Number of Pages,
            Subject/Course, Submission Date, and Special Requirements.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={estimationWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>GET PRICE ESTIMATION</span>
            </a>
            <Link
              to="/contact#upload-requirements"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white text-[#0B1B34] hover:bg-[#EAF6F5] text-sm font-bold transition-colors"
            >
              <span>Upload Your Requirements</span>
              <ArrowRight className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Starting Price Enquiry Section */}
      <QuickPriceEstimator />
    </>
  );
}
