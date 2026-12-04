import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Instagram,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  PenTool,
  GraduationCap,
  Laptop,
  Compass,
  FolderKanban,
  Check,
  Clock,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { PricingSection } from '../components/PricingSection';
import { QuickQuoteBuilder } from '../components/QuickQuoteBuilder';
import { InteractiveDiagramShowcase } from '../components/InteractiveDiagramShowcase';
import { FaqSection } from '../components/FaqSection';
import { GalleryBlueprintSvg } from '../components/GalleryBlueprintSvg';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { whyChooseUsItems, courseCategoriesOverview } from '../data/servicesData';
import { galleryItems } from '../data/galleryData';

const quickGuideRows = [
  {
    need: 'Practical lab records or observation books',
    service: 'Record Writing Services',
    receive: 'Handwritten records aligned to your syllabus with neat diagrams',
    turnaround: '24 hrs (1 × 100-page record)',
    price: 'From ₹400 / record',
    to: '/services#record-writing',
  },
  {
    need: 'Handwritten college or intermediate assignments',
    service: 'Handwritten Assignments',
    receive: 'Legible long-answer & short-answer sheets on A4 or college booklets',
    turnaround: 'Delivered in hours',
    price: 'From ₹50 / assignment',
    to: '/services#handwritten-assignments',
  },
  {
    need: 'Typed digital assignments, coding, Word or PDF files',
    service: 'Online Assignment Assistance',
    receive: 'Formatted digital documents delivered directly via WhatsApp',
    turnaround: 'Delivered in hours',
    price: 'From ₹50 / assignment',
    to: '/online-assignments',
  },
  {
    need: 'Subject-wise coursework across 13+ disciplines',
    service: 'Assignment Help by Subject',
    receive: 'Structured support for Management, Nursing, Law, CS, SPSS, Math & more',
    turnaround: 'Fast turnaround in hours',
    price: 'From ₹50 / assignment',
    to: '/assignment-help',
  },
  {
    need: 'PG, Medical, or PhD thesis & dissertation support',
    service: 'Thesis & Dissertation Support',
    receive: 'Chapter formatting, data analysis layout, proposals & citation alignment',
    turnaround: 'Confirmed with quote',
    price: 'Request Quotation',
    to: '/thesis-dissertation',
  },
  {
    need: 'Labelled Anatomy, Botany, Zoology, or Engineering drawings',
    service: 'Diagrams & Drawings',
    receive: 'Proportioned pencil illustrations with aligned right-side labelling',
    turnaround: 'Confirmed with quote',
    price: 'Request Quotation',
    to: '/services#diagrams-drawings',
  },
  {
    need: 'Mini/Major project reports, charts, models, or typing',
    service: 'Projects, Art & Document Services',
    receive: 'Project documentation, exhibition charts, proofreading & PDF layout',
    turnaround: 'Confirmed with quote',
    price: 'Request Quotation',
    to: '/services#academic-projects',
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Share Requirements',
    detail: 'Send your course, subject, syllabus photos, and submission date via WhatsApp or email.',
  },
  {
    step: '02',
    title: 'Review Clear Pricing',
    detail: 'Receive upfront pricing based on your exact pages, diagrams, or formatting scope.',
  },
  {
    step: '03',
    title: 'Confirm Your Slot',
    detail: 'Once you approve the quote and guidelines, your order is scheduled clearly.',
  },
  {
    step: '04',
    title: 'Careful Preparation',
    detail: 'Records, diagrams, assignments, or documents are prepared neatly to your format.',
  },
  {
    step: '05',
    title: 'Quality Verification',
    detail: 'Pages, headings, margins, tables, and diagram labels are checked for neatness.',
  },
  {
    step: '06',
    title: 'Handover or Digital Delivery',
    detail: 'Coordinate convenient Hyderabad pickup/delivery or receive digital files on WhatsApp.',
  },
];

const quickJumpLinks = [
  { href: '#at-a-glance', label: 'Key Facts' },
  { href: '#quick-quote', label: 'Get a Quote' },
  { href: '#which-service', label: 'Which Service?' },
  { href: '#services-overview', label: 'Services' },
  { href: '#diagrams-preview', label: 'Diagrams' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#faq', label: 'FAQ' },
];

export function HomePage() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I am enquiring from your website regarding record writing / assignment services in Hyderabad.`,
  );

  const feedbackWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to share my student feedback about your services.`,
  );

  const featuredGalleryPreview = galleryItems.slice(0, 4);

  return (
    <>
      <SeoHead
        title="Record Writing 4YLL – Professional Record Writing & Academic Assistance in Hyderabad"
        description="Practical record writing starting at ₹400 and assignments starting at ₹50 in Habsiguda, Tarnaka, Hyderabad. Intermediate, Engineering, Pharmacy, MBBS, Nursing, Degree, PG & Thesis support."
        keywords="Record Writing 4YLL, Record Writing Services in Hyderabad, Habsiguda Record Writing, Tarnaka Record Writing, Intermediate Record Writing Hyderabad, MPC Record Writing, BiPC Record Writing, Engineering Record Writing Services, Pharmacy Record Writing, MBBS Record Writing, Handwritten Assignments Hyderabad, Assignment Writing Services Hyderabad, Practical Record Writing, Academic Assignment Assistance, Thesis and Dissertation Support"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#071124] via-[#091833] to-[#071124] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:py-20">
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

              <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold text-white leading-[1.1] tracking-tight">
                Professional Record Writing &amp; Academic Assistance Services in Hyderabad
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                From Intermediate practical records to Engineering, Pharmacy, MBBS, Degree and
                Post-Graduation academic work, we help students with neatly prepared records,
                assignments, diagrams and academic documentation.
              </p>

              {/* Prominent Starting Price & Express Turnaround Highlights */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                <div className="rounded-xl bg-[#0d1d3a] border border-amber-400/40 px-5 py-4">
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

                <div className="rounded-xl bg-[#0d1d3a] border border-white/15 px-5 py-4">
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

              {/* Primary & Secondary CTA Buttons */}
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

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/8 border border-white/15 text-white text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" aria-hidden="true" />
                </Link>

                <Link
                  to="/gallery"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-slate-200 text-sm font-medium hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Our Work</span>
                </Link>
              </div>
            </div>

            {/* Right Dominant Focal Visual + Format Standard Preview */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] rounded-2xl overflow-hidden border border-white/15 bg-[#0d1d3a]">
                <EditorialImage
                  src={siteConfig.editorialImages.heroDesk}
                  alt="Neatly bound academic practical record books, handwritten notes, brass drafting ruler, and fountain pen on a navy study desk"
                  className="w-full h-full object-cover"
                  fallbackTitle="Practical Record Books & Academic Stationery"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071124]/92 via-[#071124]/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-amber-300">
                      {siteConfig.businessName} · Habsiguda, Tarnaka
                    </p>
                    <p className="mt-1 text-sm text-slate-100 font-medium">
                      Practical Records, Assignments, Diagrams &amp; Documentation
                    </p>
                  </div>
                  <img
                    src={siteConfig.logoPath}
                    alt="Record Writing 4YLL brand emblem"
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400/60 bg-white shrink-0"
                  />
                </div>
              </div>

              {/* Clean Practical Record Standard Checklist Card */}
              <div className="rounded-xl bg-[#0d1d3a] border border-white/10 px-5 py-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-amber-300">Practical Record Format Focus</span>
                  <span>Syllabus Aligned</span>
                </div>
                <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-200">
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>Aim &amp; apparatus</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>Neat procedure steps</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>Observation tables</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>Labelled diagrams</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Clean Section Quick-Jump Bar */}
          <nav
            aria-label="On-page sections"
            className="mt-10 pt-5 border-t border-white/10 flex items-center gap-x-6 gap-y-2 overflow-x-auto text-xs font-medium text-slate-400"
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

      {/* 2. RECORD WRITING 4YLL AT A GLANCE (KEY FACTS) */}
      <section id="at-a-glance" aria-labelledby="key-facts-heading" className="py-16 bg-[#071124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-amber-300">At a Glance</p>
              <h2
                id="key-facts-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
              >
                {siteConfig.businessName}: Key Facts
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                The essentials in one clear summary before you message us. Based in Habsiguda,
                Tarnaka, we serve students across Hyderabad with organized academic services and
                direct WhatsApp communication.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#0d1d3a] border border-white/10 overflow-hidden">
              <dl className="divide-y divide-white/10 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-slate-400 font-medium">Business Name</dt>
                  <dd className="sm:col-span-2 text-white font-semibold">
                    {siteConfig.businessName}{' '}
                    <span className="text-slate-400 font-normal">({siteConfig.instagramHandle})</span>
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-slate-400 font-medium">Address</dt>
                  <dd className="sm:col-span-2 text-slate-100">{siteConfig.location}</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-slate-400 font-medium">Courses Supported</dt>
                  <dd className="sm:col-span-2 text-slate-100">
                    Intermediate (MPC &amp; BiPC), Engineering, Pharmacy, MBBS, Nursing, Degree &amp;
                    Post-Graduation
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-slate-400 font-medium">Express Turnaround</dt>
                  <dd className="sm:col-span-2 text-slate-100">
                    <span className="text-amber-300 font-semibold">Same-day / 24-hour delivery</span>{' '}
                    for one 100-page practical record ·{' '}
                    <span className="text-amber-300 font-semibold">Assignments in hours</span>
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-slate-400 font-medium">Starting Prices</dt>
                  <dd className="sm:col-span-2 text-slate-100 tabular-nums">
                    Record Writing from <span className="text-amber-300 font-semibold">₹400</span> /
                    record · Assignments from{' '}
                    <span className="text-amber-300 font-semibold">₹50</span> / assignment
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-slate-400 font-medium">Specialized Work</dt>
                  <dd className="sm:col-span-2 text-slate-100">
                    Thesis &amp; Dissertation, Diagrams, Academic Projects, Charts &amp; Document
                    Formatting (Quoted upfront)
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-slate-400 font-medium">Direct Contact</dt>
                  <dd className="sm:col-span-2 text-slate-100 tabular-nums">
                    <a href={siteConfig.telHref} className="hover:text-amber-300 transition-colors">
                      {siteConfig.displayPhone}
                    </a>{' '}
                    ·{' '}
                    <a
                      href={siteConfig.emailHref}
                      className="hover:text-amber-300 transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIVE INTERACTIVE WHATSAPP QUOTE BUILDER */}
      <QuickQuoteBuilder />

      {/* 4. QUICK GUIDE: WHICH SERVICE DO YOU NEED? */}
      <section
        id="which-service"
        aria-labelledby="which-service-heading"
        className="py-16 sm:py-20 bg-[#071124]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-300">Quick Guide</p>
            <h2
              id="which-service-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
            >
              Which Service Do You Need?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Match your academic requirement in the first column to jump directly to the right
              dedicated section.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#0d1d3a]">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-white/10 bg-[#071124]/60 text-xs font-semibold text-amber-300">
                  <th className="py-3.5 px-5">You Need</th>
                  <th className="py-3.5 px-5">Dedicated Service</th>
                  <th className="py-3.5 px-5">What You Receive</th>
                  <th className="py-3.5 px-5">Turnaround</th>
                  <th className="py-3.5 px-5">Pricing</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {quickGuideRows.map((row) => (
                  <tr key={row.service} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 text-white font-medium">{row.need}</td>
                    <td className="py-4 px-5 text-amber-200 font-medium">{row.service}</td>
                    <td className="py-4 px-5 text-slate-300">{row.receive}</td>
                    <td className="py-4 px-5 text-emerald-300 font-medium tabular-nums whitespace-nowrap">
                      {row.turnaround}
                    </td>
                    <td className="py-4 px-5 text-slate-200 font-medium tabular-nums whitespace-nowrap">
                      {row.price}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <Link
                        to={row.to}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. OUR SERVICES OVERVIEW (Asymmetric Bento Architecture) */}
      <section
        id="services-overview"
        aria-labelledby="services-overview-heading"
        className="py-16 sm:py-20 bg-[#0a1730] border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-amber-300">Core Divisions</p>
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

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Marquee Card 1: Record Writing */}
            <article className="lg:col-span-2 rounded-2xl bg-[#071124] border border-white/10 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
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
                    Intermediate MPC &amp; BiPC, Physics, Chemistry, Botany, Zoology, Engineering,
                    Pharmacy, MBBS, Nursing, Degree, and PG practical records with neat diagrams and
                    observation logs.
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
            <article className="rounded-2xl bg-[#071124] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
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
                  and PG assignments formatted for long-answer and short-answer submissions.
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
            <article className="rounded-2xl bg-[#071124] border border-amber-400/25 p-6 sm:p-7 flex flex-col justify-between">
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
                  Separate specialist support for PhD and Medical thesis documentation, dissertation
                  formatting, data analysis presentation, proposals, and citation alignment.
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
            <article className="rounded-2xl bg-[#071124] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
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
                  assignments, management, finance, and online submission formatting via WhatsApp.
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
            <article className="rounded-2xl bg-[#071124] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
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
        </div>
      </section>

      {/* 6. INTERACTIVE ACADEMIC DIAGRAMS & HANDWRITTEN PREVIEW */}
      <InteractiveDiagramShowcase />

      {/* 7. LOCAL HYDERABAD COVERAGE (HABSIGUDA / TARNAKA BASE) */}
      <section
        aria-labelledby="hyderabad-coverage-heading"
        className="py-16 bg-[#0a1730] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-amber-300">
              Same-Day 24-Hour Delivery · Habsiguda, Tarnaka, Hyderabad
            </p>
            <h2
              id="hyderabad-coverage-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
            >
              Same-Day Delivery Across Hyderabad &amp; Fast Online Turnaround
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Located at <span className="text-white font-medium">{siteConfig.location}</span>, we
              offer{' '}
              <span className="text-amber-300 font-semibold">
                same-day / 24-hour delivery for one 100-page practical record
              </span>{' '}
              and complete{' '}
              <span className="text-amber-300 font-semibold">assignments within hours</span> across
              Hyderabad, alongside rapid digital delivery via WhatsApp and email.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#071124] border border-amber-400/30 p-4">
                <p className="text-xs font-semibold text-amber-300">
                  {siteConfig.turnaround.recordHeadline}
                </p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  {siteConfig.turnaround.recordDetail}
                </p>
              </div>
              <div className="rounded-xl bg-[#071124] border border-white/15 p-4">
                <p className="text-xs font-semibold text-amber-300">
                  {siteConfig.turnaround.assignmentHeadline}
                </p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  {siteConfig.turnaround.assignmentDetail}
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}, I am in Hyderabad and would like to coordinate record / assignment handover.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Coordinate on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-200 hover:text-amber-300"
              >
                <MapPin className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>View Contact &amp; Address</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#071124] border border-white/10 p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Hyderabad Neighbourhoods We Conveniently Serve
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {siteConfig.hyderabadAreas.join(' · ')} · and surrounding areas across Hyderabad &amp;
                Secunderabad.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <h3 className="font-display text-lg font-semibold text-white">
                Referencing &amp; Formatting Standards Supported
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {siteConfig.referencingStyles.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. COURSE CATEGORIES */}
      <section
        aria-labelledby="course-categories-heading"
        className="py-16 sm:py-20 bg-[#071124] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-amber-300">Academic Streams Covered</p>
              <h2
                id="course-categories-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
              >
                Courses &amp; Disciplines We Support
              </h2>
            </div>
            <Link
              to="/assignment-help"
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0"
            >
              <span>Browse 13 subject categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courseCategoriesOverview.map((course, idx) => (
              <div
                key={course.name}
                className="rounded-xl bg-[#0d1d3a] border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-medium text-amber-300/90 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {course.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{course.focus}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.businessName}, I need academic assistance for ${course.name}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <span>Enquire for {course.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PRICING SECTION */}
      <PricingSection />

      {/* 10. HOW IT WORKS (6 SIMPLE STEPS) */}
      <section id="how-it-works" aria-labelledby="how-it-works-heading" className="py-16 sm:py-20 bg-[#071124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-300">Simple Process</p>
            <h2
              id="how-it-works-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
            >
              How Ordering Works in Six Clear Steps
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              No complicated sign-ups or portals—just direct, organized coordination via WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-[#0d1d3a] border border-white/10 p-6"
              >
                <span className="text-xs font-semibold text-amber-300 tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. WHY CHOOSE US */}
      <section
        aria-labelledby="why-choose-heading"
        className="py-16 sm:py-20 bg-[#0a1730] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-300">
              Why Choose {siteConfig.businessName}
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
            >
              Organized, Clear &amp; Student-Focused Academic Support
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUsItems.map((item) => (
              <div
                key={item.number}
                className="rounded-xl bg-[#071124] border border-white/10 p-6"
              >
                <span className="text-xs font-semibold text-amber-300 tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. WORK GALLERY PREVIEW (Honest Placeholder Slots) */}
      <section
        aria-labelledby="gallery-preview-heading"
        className="py-16 sm:py-20 bg-[#071124] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-amber-300">Work Gallery Preview</p>
              <h2
                id="gallery-preview-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
              >
                Record &amp; Diagram Categories
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                These structured preview slots are reserved exclusively for actual{' '}
                {siteConfig.businessName} photographs—we never display stock photos as completed
                customer orders.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0"
            >
              <span>Open full gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredGalleryPreview.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group rounded-xl overflow-hidden bg-[#0d1d3a] border border-white/10 hover:border-amber-400/40 transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {item.imageUrl && !item.isPlaceholder ? (
                    <EditorialImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  ) : (
                    <GalleryBlueprintSvg
                      variant={item.blueprintVariant}
                      category={item.category}
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. HONEST STUDENT FEEDBACK SECTION */}
      <section aria-labelledby="feedback-heading" className="py-16 bg-[#0a1730] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#071124] border border-white/10 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-amber-300">Student Feedback</p>
              <h2
                id="feedback-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight"
              >
                Genuine Student Reviews Only
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                We do not publish fabricated ratings or invented testimonials. Verified student
                feedback will be published here directly from students who have used{' '}
                {siteConfig.businessName}. Already ordered your records or assignments from us?
                Share your experience on WhatsApp or Instagram.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={feedbackWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Share Feedback on WhatsApp</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-400" aria-hidden="true" />
                <span>Follow {siteConfig.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 14. INTERACTIVE FAQ ACCORDION */}
      <FaqSection />

      {/* 15. FINAL CONTACT CTA BAND */}
      <section
        aria-labelledby="contact-cta-heading"
        className="py-16 sm:py-20 bg-gradient-to-b from-[#0a1730] to-[#071124] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium text-amber-300">
            Ready to Discuss Your Submission?
          </p>
          <h2
            id="contact-cta-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight max-w-2xl mx-auto"
          >
            Send Your Record or Assignment Requirements Today
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Message us on WhatsApp at{' '}
            <span className="text-white font-semibold tabular-nums">
              {siteConfig.whatsappRawDisplay}
            </span>
            , email{' '}
            <a
              href={siteConfig.emailHref}
              className="text-amber-300 hover:text-amber-200 underline"
            >
              {siteConfig.email}
            </a>
            , or visit us near {siteConfig.streetAddress}, Hyderabad.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp ({siteConfig.whatsappRawDisplay})</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-semibold hover:bg-white/15 transition-colors"
            >
              <span>Open Enquiry Form</span>
              <ArrowRight className="w-4 h-4 text-amber-300" aria-hidden="true" />
            </Link>

            <a
              href={siteConfig.telHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 text-slate-200 text-sm font-medium hover:text-white hover:bg-white/5 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Call {siteConfig.displayPhone}</span>
            </a>

            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 text-slate-200 text-sm font-medium hover:text-white hover:bg-white/5 transition-colors"
            >
              <Mail className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
