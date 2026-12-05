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
  { href: '#real-records-showcase', label: 'Real Record Photos' },
  { href: '#readymade-inter-records', label: 'Readymade Inter Records' },
  { href: '#price-estimator', label: 'Price Estimator' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#courses-supported', label: 'Courses' },
  { href: '#student-offers', label: 'Pricing & Offers' },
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

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#071124] via-[#0c1d3e] to-[#071124] border-b border-white/10">
        {/* Subtle royal-blue ambient radial accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#1d4ed8]/15 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium">
                <span className="text-amber-300">Habsiguda, Tarnaka · Hyderabad</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-slate-300">{siteConfig.tagline}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold text-white leading-[1.08] tracking-tight">
                Professional Record Writing &amp; Academic Assistance Services in Hyderabad
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                From Intermediate MPC &amp; BiPC practical records (custom and readymade) to
                Engineering, Pharmacy, MBBS, Nursing, Degree, and Post-Graduation work—prepared
                neatly by hand with diagrams, assignments, and thesis documentation.
              </p>

              {/* Prominent Starting Price & Express Turnaround Highlights */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                <div className="rounded-xl bg-[#0d1d3a]/90 backdrop-blur-sm border border-amber-400/45 px-5 py-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-amber-300 tracking-wide">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>RECORD WRITING</span>
                    </span>
                    <span className="text-[11px] font-medium text-emerald-300">24-Hr Same-Day</span>
                  </div>
                  <p className="mt-1.5 text-lg sm:text-xl font-semibold text-white tabular-nums">
                    Starting at <span className="text-amber-300">₹400</span> per record
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                    <span>Same-day / 24-hour delivery for one 100-page record</span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#0d1d3a]/90 backdrop-blur-sm border border-white/15 px-5 py-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-amber-300 tracking-wide">
                    <span className="inline-flex items-center gap-1.5">
                      <PenTool className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>ASSIGNMENTS</span>
                    </span>
                    <span className="text-[11px] font-medium text-emerald-300">In Hours</span>
                  </div>
                  <p className="mt-1.5 text-lg sm:text-xl font-semibold text-white tabular-nums">
                    Starting at <span className="text-amber-300">₹50</span> per assignment
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                    <span>Handwritten &amp; online assignments delivered in hours</span>
                  </p>
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href="#price-estimator"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#1d4ed8]/25 border border-[#3b82f6]/40 text-white text-sm font-medium hover:bg-[#1d4ed8]/40 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Estimate Starting Price</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" aria-hidden="true" />
                </a>

                <Link
                  to="/gallery"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-slate-200 text-sm font-medium hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Real Work</span>
                </Link>
              </div>
            </div>

            {/* Right Tactile Ruled Notebook Card */}
            <div className="lg:col-span-5 flex flex-col">
              <HandwrittenRecordPreviewCard />
            </div>
          </div>

          {/* Verified Facts Strip (Animated Counters strictly for Verified Business Numbers) */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl bg-[#0d1d3a]/85 border border-white/10 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#f6c445]">
                <AnimatedCounter target={100} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-medium text-white flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>Writers Across Hyderabad</span>
              </p>
            </div>
            <div className="rounded-xl bg-[#0d1d3a]/85 border border-white/10 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-white">
                <AnimatedCounter target={24} suffix=" hrs" />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Delivery for 1 × 100-Page Record
              </p>
            </div>
            <div className="rounded-xl bg-[#0d1d3a]/85 border border-white/10 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#f6c445]">
                <AnimatedCounter target={400} prefix="₹" />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Record Writing Starting Price
              </p>
            </div>
            <div className="rounded-xl bg-[#0d1d3a]/85 border border-white/10 px-4 py-4">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-white">
                <AnimatedCounter target={50} prefix="₹" />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Assignments Starting Price
              </p>
            </div>
          </div>

          {/* Clean Section Quick-Jump Bar */}
          <nav
            aria-label="On-page sections"
            className="mt-8 pt-5 border-t border-white/10 flex items-center gap-x-6 gap-y-2 overflow-x-auto text-xs font-medium text-slate-400"
          >
            <span className="text-slate-500 whitespace-nowrap shrink-0">Jump to:</span>
            {quickJumpLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. SMART SERVICE FINDER (Crisp Light Contrast) */}
      <SmartServiceFinder />

      {/* 3. REAL RECORD PHOTOS & READYMADE INTERMEDIATE RECORDS (Navy) */}
      <RealRecordsShowcase />

      {/* 4. WHY STUDENTS CHOOSE US (Crisp Light Contrast) */}
      <WhyChooseUsSection />

      {/* 5. QUICK PRICE ESTIMATOR (Deep Navy & Gold) */}
      <QuickPriceEstimator />

      {/* 6. HOW IT WORKS – 5-STEP HORIZONTAL / VERTICAL TIMELINE (Crisp White) */}
      <HowItWorksSection />

      {/* 7. CORE SERVICES OVERVIEW – ASYMMETRIC BENTO (Navy) */}
      <section
        id="services-overview"
        aria-labelledby="services-overview-heading"
        className="py-16 sm:py-20 bg-[#0a1730] border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-amber-300">Core Academic Divisions</p>
                <h2
                  id="services-overview-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
                >
                  Dedicated Services for Every Academic Requirement
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Handwritten practical records, handwritten assignments, online assignment
                  assistance, and thesis documentation are maintained in separate, structured
                  divisions.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0"
              >
                <span>View all services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Marquee Card 1: Record Writing */}
              <article className="lg:col-span-2 rounded-2xl bg-[#071124] border border-white/10 hover:border-amber-400/35 transition-colors overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 min-h-[210px] bg-[#09152b]">
                  <EditorialImage
                    src={siteConfig.editorialImages.practicalRecords}
                    alt="Open science practical lab record book with neat botanical and geometric pencil drawings"
                    className="w-full h-full object-cover"
                    fallbackTitle="Practical Lab Record Book"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-amber-300 font-semibold">01. Record Writing</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-slate-200">Starting at ₹400 / record</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                      Handwritten Practical Records &amp; Lab Manuals
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      Intermediate MPC &amp; BiPC (custom &amp; readymade), Physics, Chemistry,
                      Botany, Zoology, Engineering, Pharmacy, MBBS, Nursing, Degree, and PG records
                      with neat diagrams and observation logs.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to="/services#record-writing"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
                    >
                      <span>Explore 16 record services</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Card 2: Handwritten Assignments */}
              <article className="rounded-2xl bg-[#071124] border border-white/10 hover:border-amber-400/35 transition-colors p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-amber-300 font-semibold">02. Handwritten Work</span>
                    <PenTool className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    Handwritten Assignments
                  </h3>
                  <p className="mt-2 text-xs font-medium text-amber-300 tabular-nums">
                    Starting from ₹50 per assignment
                  </p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Cleanly handwritten Intermediate, Engineering, Pharmacy, MBBS, Nursing, Degree,
                    and PG assignments completed in hours for college submission.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    to="/services#handwritten-assignments"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <span>View handwritten options</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Card 3: Dedicated Thesis & Dissertation */}
              <article className="rounded-2xl bg-[#071124] border border-amber-400/30 hover:border-amber-400/60 transition-colors p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-amber-300 font-semibold">03. Research &amp; PG</span>
                    <GraduationCap className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    Thesis &amp; Dissertation Support
                  </h3>
                  <p className="mt-2 text-xs font-medium text-slate-300">
                    Dedicated division · Request a quotation
                  </p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Separate specialist support for PhD and Medical thesis documentation,
                    dissertation formatting, data analysis presentation, proposals, and referencing.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    to="/thesis-dissertation"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <span>Go to Thesis &amp; Dissertation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Card 4: Dedicated Online Assignment Assistance */}
              <article className="rounded-2xl bg-[#071124] border border-white/10 hover:border-amber-400/35 transition-colors p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-amber-300 font-semibold">04. Digital &amp; Remote</span>
                    <Laptop className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    Online Assignment Assistance
                  </h3>
                  <p className="mt-2 text-xs font-medium text-amber-300 tabular-nums">
                    Starting from ₹50
                  </p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Separate service for typed Word/PDF coursework, programming and technical
                    assignments, management, finance, and LMS formatting via WhatsApp.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    to="/online-assignments"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <span>Go to Online Assistance</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Card 5: Diagrams, Projects & Documents */}
              <article className="rounded-2xl bg-[#071124] border border-white/10 hover:border-amber-400/35 transition-colors p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-amber-300 font-semibold">05. Specialized Work</span>
                    <div className="flex items-center gap-2 text-amber-300">
                      <Compass className="w-4 h-4" aria-hidden="true" />
                      <FolderKanban className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    Diagrams, Art &amp; Craft, Projects &amp; Documents
                  </h3>
                  <p className="mt-2 text-xs font-medium text-slate-300">
                    Quotation based on scope
                  </p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Anatomy, Botany, Zoology &amp; Engineering diagrams, academic charts and models,
                    mini/major project reports, typing, proofreading, and referencing support.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    to="/services#diagrams-drawings"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <span>Browse all categories</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. COURSES WE SUPPORT (8 Separate Cards · Crisp White) */}
      <CoursesSection />

      {/* 9. RECORD ANATOMY GUIDE & INTERACTIVE DIAGRAM SHOWCASE (Navy) */}
      <RecordAnatomyGuide />
      <InteractiveDiagramShowcase />

      {/* 10. STUDENT OFFERS & TRANSPARENT PRICING (Navy) */}
      <StudentOffersSection />

      {/* 11. HYDERABAD SERVICE AREAS (Deep Navy) */}
      <ServiceAreasSection />

      {/* 12. VERIFIED CUSTOMER FEEDBACK CAROUSEL (Crisp Light Contrast) */}
      <CustomerFeedbackSection />

      {/* 13. LATEST UPDATES & ACADEMIC GUIDES / BLOG PREVIEW (Crisp White) */}
      <BlogPreviewSection />

      {/* 14. 15-QUESTION INTERACTIVE FAQ (Deep Navy) */}
      <FaqSection />

      {/* 15. FINAL CONTACT CTA SECTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0a1730] to-[#071124] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-xs font-semibold text-amber-300">
              {siteConfig.businessName} · {siteConfig.location}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Need Practical Records, Assignments, Diagrams or Thesis Support?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Send your course, subject, number of pages, and deadline on WhatsApp, or submit our
              validated enquiry form for an instant formatted message.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}, please share price details and slot availability for my academic work.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp {siteConfig.whatsappRawDisplay}</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/8 border border-white/15 text-white text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <span>Open Order Enquiry Form</span>
                <ArrowRight className="w-4 h-4 text-amber-300" aria-hidden="true" />
              </Link>

              <a
                href={siteConfig.telHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 border border-white/15 text-slate-200 text-sm font-medium hover:text-amber-300 transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>Call {siteConfig.displayPhone}</span>
              </a>

              <a
                href={siteConfig.emailHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 border border-white/15 text-slate-200 text-sm font-medium hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>Email Us</span>
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 border border-pink-400/35 text-slate-200 text-sm font-medium hover:text-pink-300 transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-pink-400" aria-hidden="true" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
