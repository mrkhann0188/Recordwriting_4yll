import { MessageCircle, Clock, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CoursesSection } from '../components/CoursesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { SmartServiceFinder } from '../components/SmartServiceFinder';
import { QuickPriceEstimator } from '../components/QuickPriceEstimator';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function CoursesPage() {
  return (
    <>
      <SeoHead
        title="Courses We Support – Inter MPC/BiPC, Engineering, Pharmacy, MBBS, Nursing | Record Writing 4YLL"
        description="Dedicated practical record writing, handwritten assignments, diagrams, and academic documentation for Intermediate MPC & BiPC, Engineering, Pharmacy, MBBS, Nursing, Degree, and PG students in Hyderabad."
        keywords="Intermediate MPC Records Hyderabad, BiPC Practical Records, Engineering Lab Records Hyderabad, Pharmacy Record Writing, MBBS Practical Records, Nursing Records Hyderabad"
      />

      <section className="bg-[#0B1B34] text-white py-14 sm:py-18 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
              {siteConfig.businessName} · 8 Academic Streams
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
              <span className="italic font-semibold text-[#D4AF37]">Courses</span> &amp; Academic
              Streams We Support
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#EEF4FA] leading-relaxed">
              Every course has its own record format, diagram convention, and assignment structure.
              Browse your stream below to see matching services or enquire directly on WhatsApp.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello ${siteConfig.businessName}, I would like to enquire about academic support for my course.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask About Your Course</span>
          </a>
        </div>
      </section>

      <CoursesSection compactHeader />
      <HowItWorksSection />
      <SmartServiceFinder />

      <section className="py-12 bg-[#F8F5EE] border-b border-[#EAF6F5] text-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-[#EAF6F5] border border-[#0D9488]/20 shadow-sm p-6 flex items-start gap-4">
            <span className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] inline-flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1B34]">
                24-Hour Same-Day Record Turnaround
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#0F172A]/85 leading-relaxed">
                One 100-page practical record completed in 24 hours; assignments delivered in hours
                with Rapido dispatch across Hyderabad.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EEF4FA] border border-[#0B1B34]/12 shadow-sm p-6 flex items-start gap-4">
            <span className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] inline-flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1B34]">
                100+ Writers Across All Hyderabad Colleges
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#0F172A]/85 leading-relaxed">
                Consistent handwriting, syllabus-accurate diagrams, and upfront transparent quotes
                before work starts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <QuickPriceEstimator />
    </>
  );
}
