import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Instagram,
  Phone,
  Mail,
  BookOpen,
  PenTool,
  GraduationCap,
  Laptop,
  Compass,
  FolderKanban,
  Clock,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { HandwrittenRecordPreviewCard } from '../components/HandwrittenRecordPreviewCard';
import { SmartServiceFinder } from '../components/SmartServiceFinder';
import { RealRecordsShowcase } from '../components/RealRecordsShowcase';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { QuickPriceEstimator } from '../components/QuickPriceEstimator';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { CoursesSection } from '../components/CoursesSection';
import { RecordAnatomyGuide } from '../components/RecordAnatomyGuide';
import { InteractiveDiagramShowcase } from '../components/InteractiveDiagramShowcase';
import { StudentOffersSection } from '../components/StudentOffersSection';
import { ServiceAreasSection } from '../components/ServiceAreasSection';
import { CustomerFeedbackSection } from '../components/CustomerFeedbackSection';
import { BlogPreviewSection } from '../components/BlogPreviewSection';
import { FaqSection } from '../components/FaqSection';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { faqItems } from '../data/faqsData';

const quickJumpLinks = [
  { href: '#service-finder', label: 'Service Finder' },
  { href: '#real-records-showcase', label: 'Real Records' },
  { href: '#diagrams-preview', label: 'Hand-Drawn Diagrams' },
  { href: '#price-estimator', label: 'Price Estimator' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#courses-supported', label: 'Courses' },
  { href: '#student-offers', label: 'Pricing' },
  { href: '#service-areas', label: 'Hyderabad Areas' },
  { href: '#faq', label: 'FAQ' },
];

export function HomePage() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I am enquiring from your website regarding record writing / assignment services in Hyderabad.`,
  );

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Record Writing 4YLL – Professional Record Writing & Academic Assistance in Hyderabad"
        description="Practical record writing starting at ₹400 (24-hour delivery for one 100-page record) and assignments starting at ₹50 in Hyderabad. Intermediate MPC/BiPC, Engineering, Pharmacy, MBBS, Nursing, Degree, PG & Thesis support."
        keywords="Record Writing 4YLL, Record Writing Services in Hyderabad, Intermediate Record Writing Hyderabad, MPC Records Hyderabad, BiPC Records Hyderabad, Engineering Record Writing, Pharmacy Record Writing, MBBS Record Writing, Assignment Writing Services Hyderabad, Handwritten Assignments Hyderabad, Practical Record Writing, Thesis and Dissertation Support"
        jsonLd={faqJsonLd}
      />

      {/* 1. HERO SECTION — Deep Navy (#17243D) */}
      <section className="relative overflow-hidden bg-[#17243D] text-[#F7F0E8]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 w-[520px] h-[520px] rounded-full bg-[#D94F87]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#C5A46D]/10 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium">
                <span className="text-[#C5A46D] font-semibold">
                  {siteConfig.businessName} · Habsiguda, Tarnaka, Hyderabad
                </span>
                <span aria-hidden="true" className="text-[#F7F0E8]/35">
                  ·
                </span>
                <span className="text-[#F2DCE6]">100+ Writers Team</span>
              </div>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#F7F0E8] leading-[1.08] tracking-tight">
                Your Academic Work,{' '}
                <span className="text-[#F2DCE6]">Our Commitment to Quality.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#DDE5F1] leading-relaxed max-w-2xl">
                From handwritten practical records and assignments to academic projects, diagrams
                and digital documentation – find all your student services in one place.
              </p>

              {/* Prominent Starting Price & Express Turnaround Highlights */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                <div className="rounded-xl bg-[#203152]/90 backdrop-blur-sm border border-[#C5A46D]/45 px-5 py-4 shadow-md">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#C5A46D] tracking-wide">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>RECORD WRITING</span>
                    </span>
                    <span className="text-[11px] font-semibold text-[#F2DCE6]">24-Hr Same-Day</span>
                  </div>
                  <p className="mt-1.5 text-lg sm:text-xl font-semibold text-[#F7F0E8] tabular-nums">
                    Starting at <span className="text-[#F2DCE6]">₹400</span> per record
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DDE5F1]">
                    <Clock className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" aria-hidden="true" />
                    <span>Same-day / 24-hour delivery for one 100-page record</span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#203152]/90 backdrop-blur-sm border border-[#DDE5F1]/25 px-5 py-4 shadow-md">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#C5A46D] tracking-wide">
                    <span className="inline-flex items-center gap-1.5">
                      <PenTool className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>ASSIGNMENTS</span>
                    </span>
                    <span className="text-[11px] font-semibold text-[#DDE5F1]">In Hours</span>
                  </div>
                  <p className="mt-1.5 text-lg sm:text-xl font-semibold text-[#F7F0E8] tabular-nums">
                    Starting at <span className="text-[#F2DCE6]">₹50</span> per assignment
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DDE5F1]">
                    <Clock className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" aria-hidden="true" />
                    <span>Handwritten &amp; online assignments delivered in hours</span>
                  </p>
                </div>
              </div>

              {/* Primary Dusty Rose Button + Secondary Cream/Navy + WhatsApp CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#price-estimator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors whitespace-nowrap shrink-0 shadow-md shadow-[#D94F87]/25"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4 text-[#FFFFFF]" aria-hidden="true" />
                </a>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F7F0E8] text-[#17243D] text-sm font-semibold hover:bg-[#F2DCE6] transition-colors whitespace-nowrap shrink-0 shadow-md"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                </Link>

                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#16a34a] text-[#FFFFFF] text-sm font-semibold hover:bg-[#15803d] transition-colors whitespace-nowrap shrink-0 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp {siteConfig.whatsappRawDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Tactile Ruled Notebook Card */}
            <div className="lg:col-span-5 flex flex-col">
              <HandwrittenRecordPreviewCard />
            </div>
          </div>

          {/* Verified Facts Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl bg-[#203152]/85 border border-[#C5A46D]/30 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F2DCE6]">
                <AnimatedCounter target={100} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-medium text-[#F7F0E8] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" aria-hidden="true" />
                <span>Writers Across Hyderabad</span>
              </p>
            </div>
            <div className="rounded-xl bg-[#203152]/85 border border-[#DDE5F1]/20 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F0E8]">
                <AnimatedCounter target={24} suffix=" hrs" />
              </p>
              <p className="mt-1 text-xs font-medium text-[#DDE5F1]">
                Delivery for 1 × 100-Page Record
              </p>
            </div>
            <div className="rounded-xl bg-[#203152]/85 border border-[#C5A46D]/30 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F2DCE6]">
                <AnimatedCounter target={400} prefix="₹" />
              </p>
              <p className="mt-1 text-xs font-medium text-[#DDE5F1]">
                Record Writing Starting Price
              </p>
            </div>
            <div className="rounded-xl bg-[#203152]/85 border border-[#DDE5F1]/20 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F0E8]">
                <AnimatedCounter target={50} prefix="₹" />
              </p>
              <p className="mt-1 text-xs font-medium text-[#DDE5F1]">
                Assignments Starting Price
              </p>
            </div>
          </div>

          {/* Clean Section Quick-Jump Bar */}
          <nav
            aria-label="On-page sections"
            className="mt-8 pt-5 border-t border-[#F7F0E8]/15 flex items-center gap-x-6 gap-y-2 overflow-x-auto text-xs font-medium text-[#DDE5F1]"
          >
            <span className="text-[#C5A46D] font-semibold whitespace-nowrap shrink-0">Jump to:</span>
            {quickJumpLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#F7F0E8] hover:text-[#F2DCE6] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. SMART SERVICE FINDER — Warm Cream (#F7F0E8) */}
      <SmartServiceFinder />

      {/* 3. RECORD WRITING SHOWCASE & READYMADE INTER RECORDS — Warm Stone (#E7E0D5) */}
      <RealRecordsShowcase />

      {/* 4. SERVICES OVERVIEW — Soft Blush (#FAF1F5) with Blush Pink, Powder Blue, Warm Stone & Soft Lavender cards */}
      <section
        id="services-overview"
        aria-labelledby="services-overview-heading"
        className="py-16 sm:py-20 bg-[#FAF1F5] text-[#302B32] border-y border-[#17243D]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                  Core Academic Divisions
                </p>
                <h2
                  id="services-overview-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
                >
                  Dedicated Services for Every Academic Requirement
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
                  Handwritten practical records, handwritten assignments, online assignment
                  assistance, and thesis documentation are maintained in separate, structured
                  divisions.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>View all services</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Marquee Card 1: Record Writing — Blush Pink (#F2DCE6) */}
              <article className="lg:col-span-2 rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 hover:border-[#D94F87] hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 min-h-[210px] bg-[#E7E0D5]">
                  <EditorialImage
                    src={siteConfig.editorialImages.practicalRecords}
                    alt="Open science practical lab record book with neat botanical and geometric pencil drawings"
                    className="w-full h-full object-cover"
                    fallbackTitle="Practical Lab Record Book"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between bg-[#F2DCE6]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#625966]">
                      <span className="text-[#D94F87] font-semibold">01. Record Writing</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-semibold text-[#17243D]">
                        Starting at ₹400 / record
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#17243D]">
                      Handwritten Practical Records &amp; Lab Manuals
                    </h3>
                    <p className="mt-2.5 text-sm text-[#302B32] leading-relaxed">
                      Intermediate MPC &amp; BiPC (custom &amp; readymade), Physics, Chemistry,
                      Botany, Zoology, Engineering, Pharmacy, MBBS, Nursing, Degree, and PG records
                      with neat diagrams and observation logs.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to="/services#record-writing"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors shadow-xs"
                    >
                      <span>Explore 16 record services</span>
                      <ArrowRight className="w-4 h-4 text-[#FFFFFF]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Card 2: Handwritten Assignments — Powder Blue (#DDE5F1) */}
              <article className="rounded-2xl bg-[#DDE5F1] border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 hover:border-[#17243D]/40 hover:shadow-lg hover:-translate-y-0.5 transition-all p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#17243D] font-semibold">02. Handwritten Work</span>
                    <span className="w-9 h-9 rounded-lg bg-[#17243D] text-[#C5A46D] flex items-center justify-center shadow-xs">
                      <PenTool className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#17243D]">
                    Handwritten Assignments
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-[#D94F87] tabular-nums">
                    Starting from ₹50 per assignment
                  </p>
                  <p className="mt-3 text-sm text-[#302B32] leading-relaxed">
                    Cleanly handwritten Intermediate, Engineering, Pharmacy, MBBS, Nursing, Degree,
                    and PG assignments completed in hours for college submission.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#17243D]/15">
                  <Link
                    to="/services#handwritten-assignments"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                  >
                    <span>View handwritten options</span>
                    <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Card 3: Dedicated Thesis & Dissertation — Warm Stone (#E7E0D5) */}
              <article className="rounded-2xl bg-[#E7E0D5] border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 hover:border-[#C5A46D] hover:shadow-lg hover:-translate-y-0.5 transition-all p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#17243D] font-semibold">03. Research &amp; PG</span>
                    <span className="w-9 h-9 rounded-lg bg-[#17243D] text-[#C5A46D] flex items-center justify-center shadow-xs">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#17243D]">
                    Thesis &amp; Dissertation Support
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-[#625966]">
                    Dedicated division · Request a quotation
                  </p>
                  <p className="mt-3 text-sm text-[#302B32] leading-relaxed">
                    Separate specialist support for PhD and Medical thesis documentation,
                    dissertation formatting, data analysis presentation, proposals, and referencing.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#17243D]/15">
                  <Link
                    to="/thesis-dissertation"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                  >
                    <span>Go to Thesis &amp; Dissertation</span>
                    <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Card 4: Dedicated Online Assignment Assistance — Powder Blue (#DDE5F1) */}
              <article className="rounded-2xl bg-[#DDE5F1] border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 hover:border-[#17243D]/40 hover:shadow-lg hover:-translate-y-0.5 transition-all p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#17243D] font-semibold">04. Digital &amp; Remote</span>
                    <span className="w-9 h-9 rounded-lg bg-[#17243D] text-[#C5A46D] flex items-center justify-center shadow-xs">
                      <Laptop className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#17243D]">
                    Online Assignment Assistance
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-[#D94F87] tabular-nums">
                    Starting from ₹50
                  </p>
                  <p className="mt-3 text-sm text-[#302B32] leading-relaxed">
                    Separate service for typed Word/PDF coursework, programming and technical
                    assignments, management, finance, and LMS formatting via WhatsApp.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#17243D]/15">
                  <Link
                    to="/online-assignments"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                  >
                    <span>Go to Online Assistance</span>
                    <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Card 5: Diagrams, Projects & Documents — Soft Lavender (#E9DFF0) */}
              <article className="rounded-2xl bg-[#E9DFF0] border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 hover:border-[#D94F87] hover:shadow-lg hover:-translate-y-0.5 transition-all p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#17243D] font-semibold">05. Diagrams &amp; Creative</span>
                    <div className="flex items-center gap-1.5 text-[#C5A46D]">
                      <span className="w-9 h-9 rounded-lg bg-[#17243D] flex items-center justify-center shadow-xs">
                        <Compass className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="w-9 h-9 rounded-lg bg-[#17243D] flex items-center justify-center shadow-xs">
                        <FolderKanban className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#17243D]">
                    Diagrams, Major &amp; Minor Projects &amp; Documents
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-[#625966]">
                    Customized quotation on enquiry
                  </p>
                  <p className="mt-3 text-sm text-[#302B32] leading-relaxed">
                    Anatomy, Botany, Zoology &amp; Engineering diagrams, art &amp; craft charts,
                    separate Major &amp; Minor Project guidance/PPT/formatting, typing, and
                    referencing.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#17243D]/15 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    to="/services#major-minor-projects"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                  >
                    <span>Major &amp; Minor Projects</span>
                    <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/services#diagrams-drawings"
                    className="text-xs font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                  >
                    Diagrams &rarr;
                  </Link>
                </div>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. WHY CHOOSE US — Powder Blue (#DDE5F1) */}
      <WhyChooseUsSection />

      {/* 6. QUICK PRICE ESTIMATOR — Warm Cream (#F7F0E8) */}
      <QuickPriceEstimator />

      {/* 7. HOW IT WORKS — Soft Lavender (#E9DFF0) */}
      <HowItWorksSection />

      {/* 8. COURSES WE SUPPORT — Warm Cream (#F7F0E8) */}
      <CoursesSection />

      {/* 9. REAL HAND-DRAWN DIAGRAMS GALLERY SHOWCASE — Soft Lavender (#E9DFF0) */}
      <InteractiveDiagramShowcase background="lavender" />

      {/* 10. RECORD ANATOMY GUIDE — Warm Stone (#E7E0D5) */}
      <RecordAnatomyGuide />

      {/* 11. STUDENT OFFERS — Blush Pink (#F2DCE6) */}
      <StudentOffersSection />

      {/* 12. CUSTOMER REVIEWS — Warm Cream (#F7F0E8) */}
      <CustomerFeedbackSection />

      {/* 13. FAQ — Powder Blue (#DDE5F1) */}
      <FaqSection />

      {/* 14. HYDERABAD SERVICE AREAS — Warm Cream (#F7F0E8) */}
      <ServiceAreasSection />

      {/* 15. BLOG & ACADEMIC GUIDES — Soft Lavender (#E9DFF0) */}
      <BlogPreviewSection />

      {/* 16. FINAL CONTACT CTA — Warm Stone (#E7E0D5) (contrasts cleanly above Deep Navy Footer) */}
      <section className="py-16 sm:py-20 bg-[#E7E0D5] text-[#302B32] border-t border-[#17243D]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-3xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-lg shadow-[#17243D]/10 p-8 sm:p-12 text-center">
              <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                {siteConfig.businessName} · {siteConfig.location}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight">
                Need Practical Records, Assignments, Diagrams or Thesis Support?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#302B32] max-w-2xl mx-auto leading-relaxed">
                Send your course, subject, number of pages, and deadline on WhatsApp, or submit our
                validated enquiry form for an instant formatted message.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.businessName}, please share price details and slot availability for my academic work.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors whitespace-nowrap shadow-md shadow-[#D94F87]/20"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp {siteConfig.whatsappRawDisplay}</span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap shadow-sm"
                >
                  <span>Open Order Enquiry Form</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                </Link>

                <a
                  href={siteConfig.telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F7F0E8] border border-[#17243D]/15 text-[#17243D] text-sm font-semibold hover:border-[#D94F87] transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                  <span>Call {siteConfig.displayPhone}</span>
                </a>

                <a
                  href={siteConfig.emailHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#DDE5F1] border border-[#17243D]/15 text-[#17243D] text-sm font-semibold hover:border-[#D94F87] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#17243D]" aria-hidden="true" />
                  <span>Email Us</span>
                </a>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#E9DFF0] border border-[#17243D]/15 text-[#17243D] text-sm font-semibold hover:border-[#D94F87] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
