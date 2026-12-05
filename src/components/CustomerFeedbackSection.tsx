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
 * Customer Reviews styled on Warm Cream (#FFF6E8) background with Pure White (#FFFFFF) review cards,
 * Deep Navy (#142B52) headings/text, and Elegant Gold (#D5A642) stars.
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
      className="py-16 sm:py-20 bg-[#FFF6E8] text-[#202938] border-b border-[#F5EBDD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D5A642]">Customer Reviews</p>
              <h2
                id="student-feedback-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#142B52] tracking-tight"
              >
                Verified Student Feedback Only
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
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
                  className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#F5EBDD] text-[#142B52] hover:border-[#D5A642] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-semibold text-[#142B52] tabular-nums px-2">
                  {activeIndex + 1} / {studentTestimonials.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next student review"
                  className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#F5EBDD] text-[#142B52] hover:border-[#D5A642] flex items-center justify-center transition-colors"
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
                return (
                  <article
                    key={review.id}
                    className={`rounded-2xl bg-[#FFFFFF] p-6 border transition-all ${
                      isActive
                        ? 'border-[#D5A642] shadow-md'
                        : 'border-[#F5EBDD] shadow-sm opacity-95'
                    }`}
                  >
                    {typeof review.rating === 'number' && review.rating > 0 && (
                      <div
                        className="flex items-center gap-0.5 text-[#D5A642] mb-3"
                        aria-label={`Rated ${review.rating} out of 5`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx < (review.rating ?? 0)
                                ? 'fill-[#D5A642] text-[#D5A642]'
                                : 'text-[#F5EBDD]'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    )}
                    <p className="text-sm text-[#202938] leading-relaxed">“{review.feedback}”</p>
                    <div className="mt-5 pt-4 border-t border-[#F5EBDD]">
                      <p className="font-display text-base font-semibold text-[#142B52]">
                        {review.studentName}
                      </p>
                      <p className="text-xs text-[#667085] mt-0.5">
                        {review.course} · {review.serviceUsed}
                        {review.date ? ` · ${review.date}` : ''}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D5A642]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>100% Authentic Reviews Policy</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#142B52]">
                  Ready for Genuine Student Testimonials
                </h3>
                <p className="mt-2.5 text-sm text-[#667085] leading-relaxed max-w-2xl">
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
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#142B52] text-[#FFFFFF] text-sm font-semibold hover:bg-[#244A7C] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
                  <span>Share Feedback on WhatsApp</span>
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FFF6E8] border border-[#F5EBDD] text-[#142B52] text-sm font-semibold hover:border-[#D5A642] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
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
