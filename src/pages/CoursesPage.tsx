import { MessageCircle } from 'lucide-react';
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

      {/* Page Header — Deep Navy to Royal Blue */}
      <section className="bg-gradient-to-br from-[#142B52] via-[#1b3a6b] to-[#244A7C] text-[#FFFFFF] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D5A642]">
              {siteConfig.businessName} · 8 Academic Streams
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFFFFF] tracking-tight">
              <span className="text-[#D5A642]">Courses</span> &amp; Academic Streams We Support
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#EAF1FA]/90 leading-relaxed">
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
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask About Your Course</span>
          </a>
        </div>
      </section>

      {/* Pure White Courses Grid (alternating Cream & Soft Blue cards) */}
      <CoursesSection compactHeader />
      {/* Warm Cream Process Band */}
      <HowItWorksSection />
      {/* Pure White Service Finder */}
      <SmartServiceFinder />
      {/* Soft Blue Price Estimator */}
      <QuickPriceEstimator />
    </>
  );
}
