import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Calculator,
  Sparkles,
  Zap,
  Camera,
  Globe2,
  BookOpen,
  Laptop,
  GraduationCap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SeoHead } from '../components/SeoHead';
import { HeroAcademicScene3D } from '../components/HeroAcademicScene3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { FeaturedServicesGrid } from '../components/FeaturedServicesGrid';
import { RealRecordsShowcase } from '../components/RealRecordsShowcase';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { DocumentUploadCard } from '../components/DocumentUploadCard';
import { OrderTrackingCard } from '../components/OrderTrackingCard';
import { QuickPriceEstimator } from '../components/QuickPriceEstimator';
import { InteractiveDiagramShowcase } from '../components/InteractiveDiagramShowcase';
import { CustomerFeedbackSection } from '../components/CustomerFeedbackSection';
import { FaqSection } from '../components/FaqSection';
import { ContactPreviewSection } from '../components/ContactPreviewSection';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { buildQuickEstimationWhatsAppUrl } from '../data/navigationData';
import { faqItems } from '../data/faqsData';
import { useEstimateModal } from '../context/EstimateModalContext';

const mainDivisionCards = [
  {
    title: 'Record Writing',
    desc: 'Engineering, Inter MPC/BiPC, Pharmacy, MBBS, Lab & Observation Books.',
    badge: 'From ₹400',
    to: '/record-writing',
    icon: BookOpen,
    bg: 'bg-[#EEF4FA] border-[#BFDBFE]',
    iconColor: 'text-[#1D4ED8]',
  },
  {
    title: 'Online Academic Support',
    desc: 'Assignments, PDF to Word, PPT Design, Typing, SPSS & Proofreading.',
    badge: 'From ₹50',
    to: '/online-academic-support',
    icon: Laptop,
    bg: 'bg-[#EAF6F5] border-[#99F6E4]',
    iconColor: 'text-[#0D9488]',
  },
  {
    title: 'Thesis & Dissertation',
    desc: 'Formatting, literature review, methodology, similarity check & editing.',
    badge: 'PG / PhD',
    to: '/thesis-dissertation',
    icon: GraduationCap,
    bg: 'bg-[#FBF7F0] border-[#E6D5A9]',
    iconColor: 'text-[#B45309]',
  },
  {
    title: 'International Students',
    desc: 'Global digital support across UK, USA, Canada, Australia & UAE.',
    badge: 'Worldwide',
    to: '/international-students',
    icon: Globe2,
    bg: 'bg-white border-[#CBD5E1]',
    iconColor: 'text-[#0B1B34]',
  },
];

export function HomePage() {
  const { openEstimateModal } = useEstimateModal();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <>
      <SeoHead
        title="Record Writing 4YLL – Your Academic Work, Made Easier."
        description="From handwritten practical records to assignments, project documentation and thesis support, Record Writing 4YLL simplifies your academic journey in Hyderabad & worldwide."
        keywords="Record Writing 4YLL, Record Writing Hyderabad, Online Academic Support, Thesis Formatting, International Students Support, Practical Records ₹400, Assignments ₹50"
        jsonLd={faqJsonLd}
      />

      {/* 1. PREMIUM 3D HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#071224] via-[#0B1B34] to-[#12326B] text-white overflow-hidden border-b-2 border-[#D4AF37]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.16),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-[440px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.28),transparent_70%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#112647] border border-[#14B8A6]/50 text-xs font-semibold text-[#E2E8F0]">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>{siteConfig.tagline}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.09] text-white tracking-tight">
                Your Academic Work,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] via-[#99F6E4] to-[#D4AF37] italic font-semibold">
                  Made Easier.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
                From handwritten practical records to assignments, project documentation and thesis
                support, we help simplify your academic journey with quality-focused services.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-[#E2E8F0]">
                {[
                  '100+ Member Writing Team',
                  'Same-Day & 24-Hour Express Delivery',
                  'Hyderabad Pickup & Rapido Delivery',
                  'Local & International Digital Support',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* 3 Requested Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/record-writing"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#0B1B34] hover:bg-[#EAF6F5] text-xs sm:text-sm font-bold shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEstimateModal()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] hover:from-[#0F766E] hover:to-[#1E40AF] text-white border border-[#2DD4BF]/40 text-xs sm:text-sm font-bold shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>Get Free Estimation</span>
                </button>
                <Link
                  to="/our-work"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#112647] hover:bg-[#1E3A5F] text-white border border-[#D4AF37]/55 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Camera className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Our Work</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-white/15 max-w-xl">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#D4AF37] tabular-nums">
                    ₹400
                  </p>
                  <p className="text-xs text-[#94A3B8]">Records from</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#2DD4BF] tabular-nums">
                    ₹50
                  </p>
                  <p className="text-xs text-[#94A3B8]">Assignments from</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    100+
                  </p>
                  <p className="text-xs text-[#94A3B8]">Writers team</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#93C5FD] tabular-nums">
                    24 Hrs
                  </p>
                  <p className="text-xs text-[#94A3B8]">Express slot</p>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Three.js 3D Academic Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative"
            >
              <HeroAcademicScene3D />
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-[#CBD5E1]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#112647] border border-[#1E3A5F]">
                  Interactive 3D Studio · Move pointer to tilt
                </span>
                <a
                  href={buildQuickEstimationWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2DD4BF] hover:text-[#FDE68A] font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.displayPhone}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. URGENT & EXPRESS DELIVERY STRIP */}
      <section className="bg-[#FBF7F0] border-b border-[#E6D5A9] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1B34]">
            <span className="w-8 h-8 rounded-lg bg-[#0D9488] text-white inline-flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              <strong>Urgent Deadline?</strong> Same-day assignments &amp; 24-hour express completion
              for one 100-page practical record available!
            </span>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello ${siteConfig.businessName}!\n\nI have an URGENT deadline enquiry. Please share express slot availability.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] hover:text-[#1D4ED8] whitespace-nowrap"
          >
            <span>Check Express Slot</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 3. CORE DIVISIONS DIRECTORY */}
      <section className="py-14 bg-white border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
                Dedicated Academic Divisions
              </p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
                Explore Our Specialized Sections
              </h2>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#0D9488]"
            >
              <span>View Starting Rates</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {mainDivisionCards.map((div, idx) => {
              const Icon = div.icon;
              return (
                <ScrollReveal key={div.title} delay={idx * 0.05} className="h-full">
                  <Link to={div.to} className="block h-full">
                    <Tilt3DCard
                      maxTilt={5}
                      className={`rounded-2xl border p-6 shadow-sm hover:shadow-xl transition-shadow ${div.bg}`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-4">
                        <div className="w-11 h-11 rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center shadow-sm">
                          <Icon className={`w-5 h-5 ${div.iconColor}`} aria-hidden="true" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[#0B1B34] text-[#FDE68A] text-[10px] font-bold">
                          {div.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0B1B34]">{div.title}</h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {div.desc}
                      </p>
                      <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488]">
                        <span>Open Section</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Tilt3DCard>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 10 CORE SERVICES 3D-TILT GRID */}
      <FeaturedServicesGrid />

      {/* 5. REAL RECORDS SHOWCASE */}
      <RealRecordsShowcase />

      {/* 6. HOW IT WORKS (4 Steps) */}
      <HowItWorksSection />

      {/* 7. UPLOAD YOUR DOCUMENT & TRACK MY ORDER */}
      <section className="py-16 bg-[#F4F7FB] border-y border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <DocumentUploadCard id="home-upload" />
          <OrderTrackingCard id="home-track" />
        </div>
      </section>

      {/* 8. STARTING PRICE ESTIMATION */}
      <QuickPriceEstimator />

      {/* 9. REAL HAND-DRAWN DIAGRAMS */}
      <InteractiveDiagramShowcase />

      {/* 10. AUTHENTIC STUDENT REVIEWS */}
      <CustomerFeedbackSection />

      {/* 11. FAQs */}
      <FaqSection />

      {/* 12. CONTACT SECTION WITH MAP & QUICK FORM */}
      <ContactPreviewSection />
    </>
  );
}
