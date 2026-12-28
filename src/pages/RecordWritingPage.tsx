import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  Calculator,
  Clock,
  CheckCircle2,
  Zap,
  Truck,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  MapPin,
  Navigation,
  Users,
  ShieldCheck,
  Gift,
  BookOpen,
  PenTool,
  CreditCard,
  Layers,
  Sparkles,
  Phone,
  Bike,
  Globe2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroAcademicScene3D } from '../components/HeroAcademicScene3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ServiceIcon3D, type ServiceIcon3DKey } from '../components/ServiceIcon3D';
import { ScrollReveal } from '../components/ScrollReveal';
import { EditorialImage } from '../components/EditorialImage';
import { EstimateEnquiryForm } from '../components/EstimateEnquiryForm';
import { HandwritingStrokeDemo } from '../components/record-writing/HandwritingStrokeDemo';
import { RecordWritingGallery } from '../components/record-writing/RecordWritingGallery';
import { HyderabadAreasDirectory } from '../components/record-writing/HyderabadAreasDirectory';
import { RecordOrderEnquiryForm } from '../components/record-writing/RecordOrderEnquiryForm';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import {
  RECORD_WRITING_OFFICE,
  courseYearMatrix,
  qualityStandards,
  materialsAndSpecs,
  orderingSteps,
  recordWritingFaqs,
} from '../data/recordWritingPageData';
import { useEstimateModal } from '../context/EstimateModalContext';

interface RecordServiceCardItem {
  id: string;
  code: string;
  title: string;
  priceHint: string;
  icon: ServiceIcon3DKey;
  description: string;
  bullets: string[];
  image?: string;
  imageAlt?: string;
  tint: string;
  span?: string;
}

const coreRecordServices: RecordServiceCardItem[] = [
  {
    id: 'engineering-practical-records',
    code: '01',
    title: 'Engineering Practical Records',
    priceHint: 'From ₹400',
    icon: 'practical-lab',
    description:
      'B.Tech, BE, and Diploma practical laboratory record books covering CSE, ECE, EEE, Mechanical, Civil, and IT subjects with neat wiring diagrams, code listings, and observation tables.',
    bullets: ['Aim, apparatus & procedure', 'Clean circuit & block diagrams', 'Semester-batch support'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.27_PM_af07b8a6.jpeg',
    imageAlt: 'Open engineering practical record books with neat circuit diagrams',
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
    span: 'lg:col-span-7',
  },
  {
    id: 'degree-university-records',
    code: '02',
    title: 'Degree & University Records',
    priceHint: 'From ₹400',
    icon: 'thesis-research',
    description:
      'Neatly written B.Sc, BCA, B.Com, BBA, BA, M.Sc, and university-level practical records formatted cleanly to your department manual.',
    bullets: ['Consistent single-hand writing', 'Structured tables & outputs', 'College format compliance'],
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
    span: 'lg:col-span-5',
  },
  {
    id: 'intermediate-practical-records',
    code: '03',
    title: 'Intermediate Practical Records (MPC & BiPC)',
    priceHint: 'From ₹400',
    icon: 'handwritten-records',
    description:
      'Custom handwritten and readymade Junior & Senior Intermediate practical records for Physics, Chemistry, Botany, and Zoology aligned to TS & AP board syllabi.',
    bullets: ['Custom & readymade Inter sets', 'Sharp labelled Botany & Zoology', 'Syllabus-aligned index'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM__2__48c4986c.jpeg',
    imageAlt: 'Intermediate BiPC Botany and Zoology practical record pages',
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
    span: 'lg:col-span-6',
  },
  {
    id: 'pharmacy-medical-records',
    code: '04',
    title: 'Pharmacy & Medical Records',
    priceHint: 'From ₹400',
    icon: 'practical-lab',
    description:
      'B.Pharm, Pharm.D, M.Pharm, MBBS, and B.Sc Nursing practical records, physiology case sheets, clinical logbooks, and detailed anatomical pencil diagrams.',
    bullets: ['Clinical & lab logbook precision', 'Neat anatomy pencil shading', 'Department-ready layout'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.06_PM_5a5b0f4b.jpeg',
    imageAlt: 'MBBS Medical practical record books for Department of Physiology',
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
    span: 'lg:col-span-6',
  },
  {
    id: 'lab-records-observation-books',
    code: '05',
    title: 'Lab Records & Observation Books',
    priceHint: 'From ₹400',
    icon: 'typing-docs',
    description:
      'Paired lab manuals and rough observation notebooks completed neatly with calculations, readings, graph sheets, and clear headings.',
    bullets: ['Observation + fair record pairing', 'Calculations & result checks', 'Neat ruler borders'],
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
    span: 'lg:col-span-4',
  },
  {
    id: 'handwritten-assignments',
    code: '06',
    title: 'Handwritten Assignments',
    priceHint: 'From ₹50',
    icon: 'assignments',
    description:
      'Urgent and regular handwritten assignments on A4 ruled/unruled sheets or college booklets delivered neatly within hours.',
    bullets: ['A4 ruled, unruled or booklet', 'Same-day urgent delivery', 'Legible blue/black ink finish'],
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
    span: 'lg:col-span-4',
  },
  {
    id: 'project-files-documentation',
    code: '07',
    title: 'Project Files & Documentation',
    priceHint: 'Custom quotation',
    icon: 'project-reports',
    description:
      'Handwritten and formatted project files, seminar documentation, front pages, certificates, and appendices ready for spiral or hard binding.',
    bullets: ['Front page & index formatting', 'Chapter & figure organization', 'Print & binding ready'],
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
    span: 'lg:col-span-4',
  },
  {
    id: 'diagrams-graphs-illustrations',
    code: '08',
    title: 'Diagrams, Graphs & Illustrations',
    priceHint: 'Custom quotation',
    icon: 'charts-models',
    description:
      'Precision hand-drawn Anatomy, Botany, Zoology, Microbiology, Engineering schematics, and graph sheets with crisp horizontal labelling.',
    bullets: ['HB/2B pencil shading', 'Ruler-straight callout lines', 'Inside books or loose sheets'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.28_PM__1__7ed079fe.jpeg',
    imageAlt: 'Hand-drawn human circulatory system diagram inside practical record book',
    tint: 'bg-[#FBF7F0] border-[#E6D5A9]',
    span: 'lg:col-span-6',
  },
  {
    id: 'record-correction-completion',
    code: '09',
    title: 'Record Correction & Completion',
    priceHint: 'Custom quotation',
    icon: 'proofreading',
    description:
      'Running behind on pending chapters or half-written practical books? We finish leftover experiments, add missing diagrams, and complete index tables neatly.',
    bullets: ['Matched neat handwriting', 'Missing diagrams completed', 'Fast deadline rescue'],
    tint: 'bg-[#EAF6F5] border-[#99F6E4]',
    span: 'lg:col-span-3',
  },
  {
    id: 'custom-handwritten-work',
    code: '10',
    title: 'Custom Handwritten Work',
    priceHint: 'Custom quotation',
    icon: 'handwritten-records',
    description:
      'Notes copying, case studies, reflective journals, classroom notebooks, and tailored handwriting projects matched to your instructions.',
    bullets: ['Custom pen & paper choices', 'Flexible page volumes', 'Confidential handling'],
    tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
    span: 'lg:col-span-3',
  },
];

export function RecordWritingPage() {
  const { openEstimateModal } = useEstimateModal();
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courseYearMatrix[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(recordWritingFaqs[0].id);

  const selectedCourse =
    courseYearMatrix.find((c) => c.id === selectedCourseId) ?? courseYearMatrix[0];

  const bulkOfferUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}!\n\nI would like to enquire about the BUY 4 GET 1 FREE bulk record-writing offer.\n\n• Course / Stream: \n• Number of Records: \n• Deadline: \n• Hyderabad Area / City: \n\nPlease confirm eligibility, final quotation, and pickup/delivery options.`,
  );

  return (
    <>
      <SeoHead
        title="Record Writing Services – Neat Handwriting, Premium Records & 24-Hr Delivery | Record Writing 4YLL"
        description="Handwritten practical records starting from ₹400 and assignments from ₹50. Intermediate MPC & BiPC, Engineering, Degree, Pharmacy, MBBS, Nursing, readymade records, BUY 4 GET 1 FREE bulk offer, and Hyderabad + pan-India delivery."
        keywords="Record Writing Hyderabad, Record Writing 4YLL, Intermediate MPC BiPC Records, Engineering Practical Records, Pharmacy Medical Records, Readymade Practical Records Hyderabad, Handwritten Assignments, BUY 4 GET 1 FREE Records, Tarnaka Habsiguda"
      />

      {/* ───────────────────────────────────────────────────────────────────
          1. PREMIUM 3D HERO SECTION
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071224] via-[#0B1B34] to-[#0E3148] text-white border-b-2 border-[#D4AF37]/50">
        {/* Subtle radial highlights (no neon pink/purple) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#1D4ED8]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-10 w-80 h-80 rounded-full bg-[#0D9488]/20 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:pt-12 lg:pb-16">
          {/* Quiet Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#CBD5E1]">
            <Link to="/" className="hover:text-[#FDE68A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span className="text-[#FDE68A] font-semibold">Record Writing</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2DD4BF]">
                Record Writing Division · Tarnaka, Habsiguda, Hyderabad
              </p>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.1] tracking-tight text-white">
                Neat Handwriting.{' '}
                <span className="italic font-semibold text-[#D4AF37]">Premium Records.</span>{' '}
                On-Time Delivery.
              </h1>

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-xl">
                Handwritten practical records starting from{' '}
                <strong className="text-[#FDE68A]">₹400</strong> and handwritten assignments from{' '}
                <strong className="text-[#FDE68A]">₹50</strong> — prepared cleanly by our
                subject-wise writing team with accurate pencil diagrams and reliable delivery.
              </p>

              {/* 5 Key Highlights */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm text-[#F1F5F9]">
                {[
                  'Same-day and urgent delivery',
                  'Handwritten records, assignments & practical files',
                  'Hyderabad and pan-India service',
                  'Professional subject-wise writing team',
                  'Premium quality at affordable starting prices',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* 2 Primary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#pricing-estimation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] hover:from-[#0F766E] hover:to-[#1E40AF] text-white text-xs sm:text-sm font-bold border border-[#2DD4BF]/40 shadow-lg transition-all whitespace-nowrap"
                >
                  <Calculator className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>Get Price Estimation</span>
                </a>
                <a
                  href="#real-work-gallery"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FBF7F0] hover:bg-white text-[#0B1B34] text-xs sm:text-sm font-bold border border-[#D4AF37]/60 shadow-md transition-colors whitespace-nowrap"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                </a>
              </div>

              {/* Clean unboxed metadata row */}
              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#CBD5E1] tabular-nums">
                <span>Records from ₹400</span>
                <span aria-hidden="true">·</span>
                <span>Assignments from ₹50</span>
                <span aria-hidden="true">·</span>
                <a
                  href={siteConfig.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FDE68A] hover:underline font-semibold"
                >
                  WhatsApp {siteConfig.displayPhone}
                </a>
              </div>
            </div>

            {/* Interactive Three.js 3D Academic Scene */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-[#D4AF37]/30 bg-[#071224]/55 overflow-hidden shadow-2xl">
                <HeroAcademicScene3D />
                <div className="px-4 py-2.5 bg-[#071224] border-t border-white/10 flex items-center justify-between text-[11px] text-[#CBD5E1]">
                  <span>Interactive 3D view · Move cursor to tilt</span>
                  <span className="text-[#FDE68A] font-semibold">BUY 4 GET 1 FREE Bulk Offer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          2. OUR RECORD WRITING SERVICES (All 10 Services + Preserved Anchor IDs)
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="record-writing-services"
        className="py-16 sm:py-20 bg-[#F8F5EE] border-b border-[#0B1B34]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
                Our Record Writing Services
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
                Complete Handwritten Record &amp; Lab Book Solutions
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                Every record book is completed neatly to college format with uniform handwriting,
                clean margins, verified experiment indexing, and crisp pencil diagrams.
              </p>
            </div>
            <div className="text-xs font-semibold text-[#0B1B34] tabular-nums">
              10 specialized categories · Records from ₹400 · Assignments from ₹50
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {coreRecordServices.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                delay={Math.min(idx * 0.03, 0.18)}
                className={item.span ?? 'lg:col-span-6'}
              >
                <article id={item.id} className="scroll-mt-28 h-full">
                  <Tilt3DCard
                    maxTilt={4}
                    className={`rounded-2xl border shadow-sm hover:shadow-xl transition-shadow ${item.tint}`}
                  >
                    <div
                      className={`grid grid-cols-1 ${
                        item.image ? 'sm:grid-cols-12' : ''
                      } h-full items-stretch`}
                    >
                      {item.image && (
                        <div className="sm:col-span-5 min-h-[200px] bg-[#0B1B34] overflow-hidden">
                          <EditorialImage
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            className="w-full h-full object-cover"
                            fallbackTitle={item.title}
                          />
                        </div>
                      )}
                      <div
                        className={`${
                          item.image ? 'sm:col-span-7' : ''
                        } p-6 flex flex-col justify-between`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <ServiceIcon3D icon={item.icon} className="w-11 h-11" />
                            <div className="text-right text-xs tabular-nums">
                              <span className="font-bold text-[#0D9488]">{item.priceHint}</span>
                              <span className="block text-[11px] text-[#64748B]">
                                {item.code}. Service
                              </span>
                            </div>
                          </div>

                          <h3 className="font-display text-xl font-bold text-[#0B1B34] leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                            {item.description}
                          </p>

                          <ul className="mt-3.5 space-y-1.5 text-xs font-medium text-[#0F172A]">
                            {item.bullets.map((b) => (
                              <li key={b} className="flex items-center gap-2">
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-[#0D9488] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#0B1B34]/10 flex flex-wrap items-center gap-2">
                          <a
                            href={buildWhatsAppUrl(
                              `Hello ${siteConfig.businessName}!\n\nI would like to enquire about: ${item.title} (${item.priceHint}).\nPlease share availability, timeline, and quotation.`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1B34] hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                            <span>Enquire Now</span>
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              openEstimateModal({
                                serviceType:
                                  item.id === 'handwritten-assignments'
                                    ? 'Assignment'
                                    : 'Handwritten Record',
                                subject: item.title,
                              })
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/90 border border-[#CBD5E1] hover:border-[#1D4ED8] text-[#0B1B34] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                            <span>Estimate</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          3. RECORDS BY COURSE AND YEAR
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="records-by-course"
        className="py-16 sm:py-20 bg-[#EEF4FA] border-b border-[#BFDBFE]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              Records by Course and Year
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Syllabus-Matched Practical Records Across Every Stream
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Select your stream to inspect covered years, semesters, subjects, and typical
              turnaround options.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter courses and years"
            className="flex flex-wrap gap-2 mb-6"
          >
            {courseYearMatrix.map((c) => {
              const active = c.id === selectedCourseId;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCourseId(c.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0B1B34] text-white border-[#D4AF37] shadow-md'
                      : 'bg-white/80 text-[#0B1B34] border-[#CBD5E1] hover:border-[#0D9488]'
                  }`}
                >
                  {c.stream}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCourse.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="rounded-2xl bg-[#0B1B34] text-white border border-[#D4AF37]/45 p-6 sm:p-8 shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2DD4BF]">
                    {selectedCourse.turnaround}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {selectedCourse.stream}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/15 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-[#FDE68A] mb-1">
                        Years &amp; Semesters Covered
                      </p>
                      <p className="text-[#E2E8F0] leading-relaxed">
                        {selectedCourse.years.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#FDE68A] mb-1">
                        Subjects Supported
                      </p>
                      <p className="text-[#E2E8F0] leading-relaxed">{selectedCourse.subjects}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#CBD5E1]">
                    <strong className="text-white">Record Formats:</strong>{' '}
                    {selectedCourse.recordTypes}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.businessName}!\n\nI need record writing assistance for: ${selectedCourse.stream}.\nSubjects: ${selectedCourse.subjects}\nPlease share availability and pricing.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire for {selectedCourse.stream.split(' ')[0]}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      openEstimateModal({
                        serviceType: 'Handwritten Record',
                        course: selectedCourse.stream,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-[#D4AF37]/50 transition-colors cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
                    <span>Request Free Estimation</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          4. INTERMEDIATE MPC & BiPC RECORDS
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#EAF6F5] border-b border-[#99F6E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#0D9488]/30 shadow-md bg-[#0B1B34]">
                <EditorialImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.07_PM_3bb3a686.jpeg"
                  alt="Intermediate 1st Year Chemistry and Physics practical record books"
                  className="w-full h-full object-cover"
                  fallbackTitle="Inter MPC Records"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-md bg-[#0B1B34] mt-6">
                <EditorialImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM_1865319c.jpeg"
                  alt="Physics, Chemistry, Botany and Zoology practical records"
                  className="w-full h-full object-cover"
                  fallbackTitle="Inter BiPC Records"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
                Intermediate Board Syllabus · TS &amp; AP
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
                Intermediate MPC and BiPC Practical Records
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                Junior &amp; Senior Intermediate practical records written neatly from your lab
                manual or available as ready-to-submit handwritten sets — complete with index pages,
                observation tables, ray/circuit diagrams, and pencil-shaded Botany &amp; Zoology
                specimens.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] p-5">
                  <h3 className="font-display text-lg font-bold text-[#0B1B34]">
                    Intermediate MPC Records
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Physics &amp; Chemistry practical records, titration logs, salt analysis tables,
                    graph sheets, ray optics &amp; circuit schematics, plus Mathematics assignments.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FBF7F0] border border-[#E6D5A9] p-5">
                  <h3 className="font-display text-lg font-bold text-[#0B1B34]">
                    Intermediate BiPC Records
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Botany, Zoology, Physics &amp; Chemistry records featuring crisp HB/2B pencil
                    specimens (Amoeba, Euglena, Dicot Root, Metridium, Aranea) with right-side labels.
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}! I need Intermediate MPC / BiPC practical records (1st or 2nd Year). Please share availability for custom or readymade sets.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1B34] hover:bg-[#0D9488] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                <span>Order Inter MPC / BiPC Records</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          5. ENGINEERING, DEGREE, PHARMACY & MEDICAL RECORDS
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#FBF7F0] border-b border-[#E6D5A9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B45309]">
              Higher Education Practical Records
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Engineering, Degree, Pharmacy &amp; Medical Records
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Engineering',
                sub: 'B.Tech, BE & Diploma',
                detail:
                  'CSE, IT, ECE, EEE, Mechanical & Civil lab manuals, wiring schematics, code listings, and observation books.',
                tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
                img: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.27_PM__1__ce12a75b.jpeg',
              },
              {
                title: 'Degree',
                sub: 'B.Sc, BCA, B.Com, BBA, BA',
                detail:
                  'University-compliant practical records, computer lab manuals, science observation books, and semester assignments.',
                tint: 'bg-[#EAF6F5] border-[#99F6E4]',
                img: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.07_PM__2__f3e7c620.jpeg',
              },
              {
                title: 'Pharmacy',
                sub: 'B.Pharm, Pharm.D & M.Pharm',
                detail:
                  'Pharmaceutics, Pharmacology, Pharmaceutical Chemistry & Pharmacognosy records with titration logs & chemical structures.',
                tint: 'bg-[#EEF4FA] border-[#BFDBFE]',
                img: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.08_PM__1__1ba18571.jpeg',
              },
              {
                title: 'Medical & Nursing',
                sub: 'MBBS, B.Sc Nursing & GNM',
                detail:
                  'Anatomy, Physiology, Biochemistry & Pathology practical records, clinical logbooks, care plans & labelled diagrams.',
                tint: 'bg-[#EAF6F5] border-[#99F6E4]',
                img: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.30_PM__1__21229015.jpeg',
              },
            ].map((stream) => (
              <Tilt3DCard
                key={stream.title}
                maxTilt={4}
                className={`rounded-2xl border overflow-hidden shadow-sm hover:shadow-lg ${stream.tint}`}
              >
                <div className="aspect-[4/3] bg-[#0B1B34] overflow-hidden border-b border-[#0B1B34]/10">
                  <EditorialImage
                    src={stream.img}
                    alt={`${stream.title} practical record samples`}
                    className="w-full h-full object-cover"
                    fallbackTitle={stream.title}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#0D9488]">{stream.sub}</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0B1B34]">
                      {stream.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {stream.detail}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.businessName}! I need ${stream.title} (${stream.sub}) practical record writing assistance.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#0B1B34] transition-colors"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          6. HANDWRITTEN ASSIGNMENTS  &  7. READYMADE PRACTICAL RECORDS
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#EEF4FA] border-b border-[#BFDBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Section 6: Handwritten Assignments */}
          <div className="rounded-2xl bg-[#0B1B34] text-white border border-[#D4AF37]/45 p-7 sm:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2DD4BF]">
                Fast Turnaround · Completed in Hours
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Handwritten Assignments
              </h2>
              <p className="text-sm text-[#E2E8F0] leading-relaxed">
                Clean, legible handwritten assignments starting from{' '}
                <strong className="text-[#FDE68A]">₹50 per assignment</strong> — written on A4 ruled
                sheets, unruled sheets, or college booklets across Intermediate, Engineering,
                Pharmacy, MBBS, Nursing, Degree, and PG courses.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#CBD5E1]">
                {[
                  'Long-answer & short-answer neatly structured with headings',
                  'Blue ink body text, black ink titles & clear margin rules',
                  'Urgent same-day turnaround completed within hours',
                  'Optional supporting diagrams, equations & graph sheets',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}! I need Handwritten Assignments (Starting from ₹50). Please share quote and same-day availability.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order Assignment (From ₹50)</span>
              </a>
              <button
                type="button"
                onClick={() => openEstimateModal({ serviceType: 'Assignment' })}
                className="text-xs font-semibold text-[#FDE68A] hover:underline cursor-pointer"
              >
                Estimate by page count
              </button>
            </div>
          </div>

          {/* Section 7: Readymade Practical Records */}
          <div className="rounded-2xl bg-[#FBF7F0] border border-[#D4AF37]/55 overflow-hidden shadow-lg flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 min-h-[220px] bg-[#0B1B34] overflow-hidden">
                <EditorialImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM__1__b3dd19ac.jpeg"
                  alt="Readymade Intermediate MPC and BiPC practical record books"
                  className="w-full h-full object-cover"
                  fallbackTitle="Readymade Practical Records"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B45309]">
                  Quick Pick · Board Aligned
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]">
                  Readymade Practical Records
                </h2>
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                  Short on time before practical exams? Enquire for readymade handwritten
                  Intermediate 1st &amp; 2nd Year MPC and BiPC practical records covering Physics,
                  Chemistry, Botany, and Zoology with labelled diagrams.
                </p>
                <ul className="space-y-1.5 text-xs text-[#0F172A] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
                    <span>TS &amp; AP board syllabus aligned</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
                    <span>Ready-to-submit neat handwriting &amp; pencil sketches</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
                    <span>Check live stock &amp; subject set on WhatsApp</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="px-6 py-4 bg-[#0B1B34]/5 border-t border-[#E6D5A9] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#0B1B34] tabular-nums">
                Check stock for your college &amp; year
              </span>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}! Please confirm availability for Readymade Practical Records (MPC / BiPC / Subjects).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1B34] hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                <span>Check Readymade Stock</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          8. OUR QUALITY STANDARDS (+ Animated Pen-Writing SVG Preview)
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#F8F5EE] border-b border-[#0B1B34]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
                  Our Quality Standards
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
                  Clean Margins, Uniform Ink &amp; Verified Before Dispatch
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {qualityStandards.map((q) => (
                  <div
                    key={q.number}
                    className="rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] p-5"
                  >
                    <p className="text-xs font-bold text-[#0D9488] tabular-nums">{q.number}.</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0B1B34]">
                      {q.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {q.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <HandwritingStrokeDemo />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          9. OUR TEAM OF ACADEMIC WRITERS  &  10. RECORD BOOKS AND MATERIALS
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#EAF6F5] border-b border-[#99F6E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Section 9: Team */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Our Team of Academic Writers</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
                100+ Subject-Wise Writers Working Across Hyderabad
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                Whether you need one urgent 100-page record within 24 hours or a bulk batch of
                semester lab manuals for your entire classmate group, our 100-member writing team
                across Hyderabad lets us assign the right writer quickly without mixing hand styles
                inside the same book.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-xl bg-[#0B1B34] text-white p-4">
                  <p className="font-display text-2xl font-bold text-[#FDE68A] tabular-nums">100+</p>
                  <p className="text-xs text-[#CBD5E1] mt-1">Hyderabad Writers</p>
                </div>
                <div className="rounded-xl bg-[#0B1B34] text-white p-4">
                  <p className="font-display text-2xl font-bold text-[#2DD4BF] tabular-nums">24 Hr</p>
                  <p className="text-xs text-[#CBD5E1] mt-1">Express 100-Page Slot</p>
                </div>
                <div className="rounded-xl bg-[#0B1B34] text-white p-4 col-span-2 sm:col-span-1">
                  <p className="font-display text-2xl font-bold text-[#FDE68A] tabular-nums">All</p>
                  <p className="text-xs text-[#CBD5E1] mt-1">Major Academic Streams</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-xl bg-[#0B1B34]">
                <div className="aspect-[4/3] overflow-hidden">
                  <EditorialImage
                    src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.07_PM__1__19e80433.jpeg"
                    alt="Organized stacks of completed college practical record books handled by Record Writing 4YLL team"
                    className="w-full h-full object-cover"
                    fallbackTitle="100+ Writers Team Capacity"
                  />
                </div>
                <div className="px-5 py-3 bg-[#0B1B34] text-xs text-[#E2E8F0] flex items-center justify-between">
                  <span>Real completed batch stacks</span>
                  <span className="text-[#2DD4BF] font-semibold">Subject-wise allocation</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 10: Record Books & Materials */}
          <div id="record-materials" className="pt-10 border-t border-[#0D9488]/25">
            <div className="max-w-2xl mb-8">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Record Books and Materials</span>
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]">
                Neat Pens, Proper Paper &amp; Clean Binding Readiness
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {materialsAndSpecs.map((mat, i) => (
                <div
                  key={mat.title}
                  className={`rounded-2xl border p-5 ${
                    i % 2 === 0
                      ? 'bg-[#FBF7F0] border-[#E6D5A9]'
                      : 'bg-[#EEF4FA] border-[#BFDBFE]'
                  }`}
                >
                  <PenTool className="w-5 h-5 text-[#0D9488] mb-3" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#0B1B34]">{mat.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {mat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          11. BUY 4 GET 1 FREE BULK RECORD-WRITING OFFER
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="bulk-offer"
        className="py-14 sm:py-16 bg-gradient-to-r from-[#071224] via-[#112647] to-[#0D3B4C] text-white border-y-2 border-[#D4AF37]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FDE68A]">
                <Gift className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Bulk Record-Writing Offer</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight">
                <span className="text-[#D4AF37]">BUY 4 GET 1 FREE</span> — Bulk Record Writing
                Orders
              </h2>
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Submitting a full semester set or ordering together with friends and classmates?
                Enquire on WhatsApp (<strong className="text-[#FDE68A] tabular-nums">{siteConfig.displayPhone}</strong>)
                to claim the <strong>BUY 4 GET 1 FREE</strong> bulk record-writing offer. Exact
                eligibility, comparable page scope, and combined pickup/delivery are confirmed
                upfront before booking.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={bulkOfferUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#071224] text-sm font-bold shadow-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Claim BUY 4 GET 1 FREE on WhatsApp</span>
              </a>
              <a
                href="#order-enquiry-form"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/25 transition-colors whitespace-nowrap"
              >
                <span>Or Use Order Enquiry Form</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          12. PRICING AND GET PRICE ESTIMATION
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="pricing-estimation"
        className="py-16 sm:py-20 bg-[#EEF4FA] border-b border-[#BFDBFE] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
                  Pricing &amp; Get Price Estimation
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
                  Affordable Starting Prices &amp; Upfront WhatsApp Quote
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  Exact pricing depends on course, record type, page count, diagrams required, and
                  deadline — always shared clearly on WhatsApp before writing begins.
                </p>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl bg-[#0B1B34] text-white border border-[#D4AF37]/50 p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#2DD4BF]">Handwritten Records</p>
                    <p className="font-display text-2xl font-bold mt-0.5 tabular-nums">
                      Starting from ₹400
                    </p>
                    <p className="text-xs text-[#CBD5E1] mt-1">
                      24-hour express option for one 100-page record
                    </p>
                  </div>
                  <BookOpen className="w-8 h-8 text-[#D4AF37] shrink-0" aria-hidden="true" />
                </div>

                <div className="rounded-2xl bg-[#FBF7F0] border border-[#E6D5A9] p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0D9488]">Handwritten Assignments</p>
                    <p className="font-display text-2xl font-bold text-[#0B1B34] mt-0.5 tabular-nums">
                      Starting from ₹50
                    </p>
                    <p className="text-xs text-[#475569] mt-1">
                      Completed in hours for urgent college deadlines
                    </p>
                  </div>
                  <PenTool className="w-8 h-8 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                </div>

                <div className="rounded-2xl bg-[#EAF6F5] border border-[#99F6E4] p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0D9488]">
                      Bulk Orders (BUY 4 GET 1 FREE)
                    </p>
                    <p className="font-display text-xl font-bold text-[#0B1B34] mt-0.5">
                      Custom Bulk Quotation
                    </p>
                    <p className="text-xs text-[#475569] mt-1">
                      Ideal for semester sets &amp; classmate group bookings
                    </p>
                  </div>
                  <Gift className="w-7 h-7 text-[#B45309] shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#FBF7F0] border border-[#D4AF37]/50 shadow-md p-6 sm:p-8">
              <div className="pb-4 mb-5 border-b border-[#0B1B34]/12 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1B34]">
                  WhatsApp Price Estimation Tool
                </h3>
                <span className="text-xs font-semibold text-[#0D9488] tabular-nums">
                  {siteConfig.displayPhone}
                </span>
              </div>
              <EstimateEnquiryForm idPrefix="rw-page-estimate" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          13. OUR REAL WORK GALLERY (36 Actual Photos + All 10 Filters + Zoom)
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="real-work-gallery"
        className="py-16 sm:py-20 bg-[#F8F5EE] border-b border-[#0B1B34]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
              Our Real Work Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Actual Completed Practical Records &amp; Hand-Drawn Diagrams
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Every photograph shown below is real completed work by Record Writing 4YLL. Categories
              without uploaded photos display honest layout previews — never stock or fake samples.
            </p>
          </div>

          <RecordWritingGallery />
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          14. HOW OUR ORDERING PROCESS WORKS
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#0B1B34] text-white border-b border-[#D4AF37]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2DD4BF]">
              How Our Ordering Process Works
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              From Syllabus Photo to Finished Record in 4 Clear Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {orderingSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-[#112647] border border-white/15 hover:border-[#D4AF37]/60 transition-colors p-6"
              >
                <p className="font-display text-3xl font-bold text-[#D4AF37] tabular-nums">
                  {s.step}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          15. PAYMENT INFORMATION  &  16. DELIVERY AND PICKUP OPTIONS
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#EAF6F5] border-b border-[#99F6E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Section 15: Payment Information */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FBF7F0] border border-[#E6D5A9] p-6 sm:p-7 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B45309]">
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Payment Information</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]">
                Clear, Upfront Confirmation Before Starting
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed">
                No hidden charges and no surprise billing. Once you share your syllabus and page
                count on WhatsApp, we send your final quotation, timeline, and payment confirmation
                instructions directly before writing starts.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#0F172A]">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Upfront quote confirmed before any booking</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Advance &amp; balance payment terms shared transparently on WhatsApp</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Rapido delivery fare confirmed per distance before dispatch</span>
                </li>
              </ul>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello ${siteConfig.businessName}! Please share your quotation and payment details for record writing.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              <span>Confirm Payment Details on WhatsApp</span>
            </a>
          </div>

          {/* Section 16: Delivery and Pickup Options */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: Zap,
                title: '24-Hour Express Completion',
                desc: 'Same-day / 24-hour completion available for one 100-page practical record (slot confirmed on WhatsApp).',
                bg: 'bg-[#EEF4FA] border-[#BFDBFE]',
              },
              {
                icon: Clock,
                title: 'Assignments in Hours',
                desc: 'Urgent handwritten assignments completed within hours for tight college submission schedules.',
                bg: 'bg-[#FBF7F0] border-[#E6D5A9]',
              },
              {
                icon: Bike,
                title: 'Rapido Delivery & College Pickup',
                desc: 'Direct college pickup, office drop-off at Tarnaka/Habsiguda, and fast Rapido delivery across Hyderabad.',
                bg: 'bg-[#FBF7F0] border-[#E6D5A9]',
              },
              {
                icon: Globe2,
                title: 'Pan-India Dispatch & Digital Support',
                desc: 'Courier dispatch for physical records outside Hyderabad plus fast digital delivery for online work.',
                bg: 'bg-[#EEF4FA] border-[#BFDBFE]',
              },
            ].map((opt) => {
              const Icon = opt.icon;
              return (
                <div
                  key={opt.title}
                  className={`rounded-2xl border p-6 shadow-sm flex flex-col gap-3 ${opt.bg}`}
                >
                  <span className="w-11 h-11 rounded-xl bg-[#0B1B34] text-[#FDE68A] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B1B34]">{opt.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{opt.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          17. AREAS WE SERVE – HYDERABAD & SECUNDERABAD (9 Searchable Regions)
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="service-areas-hyderabad"
        className="py-16 sm:py-20 bg-[#F8F5EE] border-b border-[#0B1B34]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
              Areas We Serve · 9 Regional Zones
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Hyderabad and Secunderabad Service Areas
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Search your college, hostel, or residential locality below. Tap any area to check
              live writer availability and Rapido delivery timing on WhatsApp.
            </p>
          </div>

          <HyderabadAreasDirectory />
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          18. OUR OFFICE LOCATION
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="office-location"
        className="py-16 sm:py-20 bg-[#EEF4FA] border-b border-[#BFDBFE]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-2xl bg-[#0B1B34] text-white border border-[#D4AF37]/50 p-7 flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2DD4BF]">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Our Office Location</span>
                </p>
                <h2 className="font-display text-3xl font-bold text-white">
                  {RECORD_WRITING_OFFICE.name}
                </h2>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {RECORD_WRITING_OFFICE.address}.
                </p>

                <div className="pt-4 border-t border-white/15 space-y-2.5 text-xs sm:text-sm text-[#CBD5E1]">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                    <a
                      href={siteConfig.telHref}
                      className="hover:text-[#FDE68A] transition-colors tabular-nums"
                    >
                      {siteConfig.displayPhone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                    <span>Drop off blank record books or collect finished orders after confirmation</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={RECORD_WRITING_OFFICE.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#071224] text-xs sm:text-sm font-bold transition-colors"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.businessName}! I would like to visit your Tarnaka / Habsiguda office to drop off or collect my record book. Please share your available timing.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message Before Visit</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#CBD5E1] shadow-md min-h-[340px] bg-white">
              <iframe
                title="Record Writing 4YLL Office Location – VST Colony Park, Tarnaka, Habsiguda, Hyderabad"
                src={RECORD_WRITING_OFFICE.mapEmbedUrl}
                className="w-full h-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          19. RECORD ORDER ENQUIRY FORM
      ──────────────────────────────────────────────────────────────────── */}
      <section
        id="order-enquiry-form"
        className="py-16 sm:py-20 bg-[#FBF7F0] border-b border-[#E6D5A9] scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
              Record Order Enquiry Form
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Book Your Record Writing Slot Today
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Fill in your record details below. Submitting validates your form and prepares a clean
              order summary directly inside WhatsApp ({siteConfig.displayPhone}).
            </p>
          </div>

          <div className="rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] shadow-md p-6 sm:p-8">
            <RecordOrderEnquiryForm />
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          20. FREQUENTLY ASKED QUESTIONS
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#F8F5EE] border-b border-[#0B1B34]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Common Questions About Record Writing
            </h2>
          </div>

          <div className="space-y-3">
            {recordWritingFaqs.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border overflow-hidden transition-shadow ${
                    isOpen ? 'shadow-md' : 'shadow-xs'
                  } ${
                    idx % 2 === 0
                      ? 'bg-[#EEF4FA] border-[#BFDBFE]'
                      : 'bg-[#EAF6F5] border-[#99F6E4]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/40 transition-colors"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#0B1B34]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0D9488] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-sm text-[#334155] leading-relaxed border-t border-[#0B1B34]/10">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          21. FINAL WHATSAPP CALL-TO-ACTION
      ──────────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#071224] via-[#0B1B34] to-[#0E3148] text-white border-t-2 border-[#D4AF37]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2DD4BF]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Ready to Submit With Confidence?</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Send Your Lab Manual on WhatsApp for an{' '}
            <span className="italic font-semibold text-[#D4AF37]">Instant Quotation</span>
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            Records starting from <strong className="text-white">₹400</strong> · Assignments from{' '}
            <strong className="text-white">₹50</strong> ·{' '}
            <strong className="text-[#FDE68A]">BUY 4 GET 1 FREE</strong> bulk record-writing offer ·
            Hyderabad pickup, Rapido delivery &amp; pan-India support.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={buildWhatsAppUrl(
                `Hello ${siteConfig.businessName}! I would like to book a record writing slot. Please share availability and quotation.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold shadow-xl transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Chat on WhatsApp ({siteConfig.displayPhone})</span>
            </a>
            <Link
              to="/our-work"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-[#D4AF37]/50 transition-colors"
            >
              <Layers className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Browse Full Portfolio</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
