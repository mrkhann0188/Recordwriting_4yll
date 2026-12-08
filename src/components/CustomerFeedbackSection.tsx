import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  MessageCircle,
  Instagram,
  ShieldCheck,
} from 'lucide-react';
import { studentTestimonials } from '../data/testimonialsData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

/**
 * Customer Reviews styled on Warm Cream (#F7F0E8) background with Soft Lavender (#E9DFF0) and
 * Powder Blue (#DDE5F1) review cards, Deep Navy (#17243D) headings, and Champagne Gold stars.
 */
export function CustomerFeedbackSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasReviews = studentTestimonials.length > 0;

  const feedbackWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to share my genuine student feedback about your services.`,
  );

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + studentTestimonials.length) % studentTestimonials.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % studentTestimonials.length);
  };

  return (
    <section
      id="student-feedback"
      aria-labelledby="student-feedback-heading"
      className="py-16 sm:py-20 bg-[#F7F0E8] text-[#302B32] border-b border-[#17243D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                Customer Reviews
              </p>
              <h2
                id="student-feedback-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
              >
                Verified Student Feedback Only
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
                We publish only authentic feedback shared directly by real {siteConfig.businessName}{' '}
                students—never fabricated reviews or invented star scores.
              </p>
            </div>

            {hasReviews && studentTestimonials.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous student review"
                  className="w-10 h-10 rounded-xl bg-[#E9DFF0] border border-[#17243D]/15 text-[#17243D] hover:bg-[#F2DCE6] hover:border-[#D94F87] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-semibold text-[#17243D] tabular-nums px-2">
                  {activeIndex + 1} / {studentTestimonials.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next student review"
                  className="w-10 h-10 rounded-xl bg-[#E9DFF0] border border-[#17243D]/15 text-[#17243D] hover:bg-[#F2DCE6] hover:border-[#D94F87] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          {hasReviews ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {studentTestimonials.map((review, idx) => {
                const isActive = idx === activeIndex;
                const tone = idx % 2 === 0 ? 'bg-[#E9DFF0]' : 'bg-[#DDE5F1]';
                return (
                  <article
                    key={review.id}
                    className={`rounded-2xl ${tone} p-6 border transition-all shadow-md shadow-[#17243D]/8 ${
                      isActive ? 'border-[#D94F87] shadow-lg' : 'border-[#17243D]/15 opacity-95'
                    }`}
                  >
                    {typeof review.rating === 'number' && review.rating > 0 && (
                      <div
                        className="flex items-center gap-0.5 text-[#C5A46D] mb-3"
                        aria-label={`Rated ${review.rating} out of 5`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx < (review.rating ?? 0)
                                ? 'fill-[#C5A46D] text-[#C5A46D]'
                                : 'text-[#17243D]/20'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    )}
                    <p className="text-sm text-[#302B32] leading-relaxed">“{review.feedback}”</p>
                    <div className="mt-5 pt-4 border-t border-[#17243D]/15">
                      <p className="font-display text-base font-semibold text-[#17243D]">
                        {review.studentName}
                      </p>
                      <p className="text-xs text-[#625966] mt-0.5">
                        {review.course} · {review.serviceUsed}
                        {review.date ? ` · ${review.date}` : ''}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl bg-[#E9DFF0] border border-[#17243D]/15 p-7 sm:p-10 shadow-md shadow-[#17243D]/8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>100% Authentic Reviews Policy</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#17243D]">
                  Ready for Genuine Student Testimonials
                </h3>
                <p className="mt-2.5 text-sm text-[#302B32] leading-relaxed max-w-2xl">
                  Rather than displaying placeholder names or fake ratings, this section displays
                  only verified reviews supplied by students who have ordered records, assignments,
                  diagrams, or documentation from {siteConfig.businessName}. Ordered from us
                  recently? Send your review on WhatsApp or Instagram to be featured here.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={feedbackWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors whitespace-nowrap shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#FFFFFF]" aria-hidden="true" />
                  <span>Share Feedback on WhatsApp</span>
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Message {siteConfig.instagramHandle}</span>
                </a>
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
