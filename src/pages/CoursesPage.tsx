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

      {/* Page Header — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-14 sm:py-18 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
              {siteConfig.businessName} · 8 Academic Streams
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F0E8] tracking-tight">
              <span className="text-[#F2DCE6]">Courses</span> &amp; Academic Streams We Support
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#DDE5F1] leading-relaxed">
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
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-md transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask About Your Course</span>
          </a>
        </div>
      </section>

      {/* Warm Cream Courses Grid with 4-colour alternating cards */}
      <CoursesSection compactHeader />
      {/* Soft Lavender Process Band */}
      <HowItWorksSection />
      {/* Warm Cream Service Finder */}
      <SmartServiceFinder />

      {/* Powder Blue Turnaround & Delivery Bridge — separates Warm Cream sections cleanly */}
      <section className="py-10 bg-[#DDE5F1] border-y border-[#17243D]/12 text-[#302B32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-sm p-5 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-[#17243D] text-[#C5A46D] inline-flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-semibold text-[#17243D]">
                24-Hour Same-Day Record Turnaround
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#302B32] leading-relaxed">
                One 100-page practical record completed in 24 hours; assignments delivered in hours
                with Rapido dispatch across Hyderabad.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#E7E0D5] border border-[#17243D]/15 shadow-sm p-5 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-[#17243D] text-[#C5A46D] inline-flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-semibold text-[#17243D]">
                100+ Writers Across All Hyderabad Colleges
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#302B32] leading-relaxed">
                Consistent handwriting, syllabus-accurate diagrams, and upfront transparent quotes
                before work starts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Cream Price Estimator */}
      <QuickPriceEstimator />
    </>
  );
}
