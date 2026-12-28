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
      className="py-16 sm:py-20 bg-[#F4F7FB] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                Customer Reviews
              </p>
              <h2
                id="student-feedback-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
              >
                Verified Student Feedback Only
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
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
                  className="w-10 h-10 rounded-full bg-white border border-[#0B1B34]/15 text-[#0B1B34] hover:border-[#D4AF37] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-bold text-[#0B1B34] tabular-nums px-2">
                  {activeIndex + 1} / {studentTestimonials.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next student review"
                  className="w-10 h-10 rounded-full bg-white border border-[#0B1B34]/15 text-[#0B1B34] hover:border-[#D4AF37] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          {hasReviews ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {studentTestimonials.map((review, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={review.id}
                    className={`rounded-2xl p-6 border shadow-sm transition-all ${
                      isActive
                        ? 'bg-[#EAF6F5] border-[#0D9488]'
                        : 'bg-[#EEF4FA] border-[#0B1B34]/12'
                    }`}
                  >
                    {typeof review.rating === 'number' && review.rating > 0 && (
                      <div
                        className="flex items-center gap-0.5 text-[#D4AF37] mb-3"
                        aria-label={`Rated ${review.rating} out of 5`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx < (review.rating ?? 0)
                                ? 'fill-[#D4AF37] text-[#D4AF37]'
                                : 'text-[#475569]/30'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    )}
                    <p className="text-sm text-[#0F172A] leading-relaxed">“{review.feedback}”</p>
                    <div className="mt-5 pt-4 border-t border-[#0B1B34]/10">
                      <p className="font-display text-base font-bold text-[#0B1B34]">
                        {review.studentName}
                      </p>
                      <p className="text-xs font-medium text-[#475569] mt-0.5">
                        {review.course} · {review.serviceUsed}
                        {review.date ? ` · ${review.date}` : ''}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl bg-[#F1F5F9] border border-[#0B1B34]/15 shadow-sm p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0D9488]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>100% Authentic Reviews Policy</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1B34]">
                  Ready for Genuine Student Testimonials
                </h3>
                <p className="mt-2.5 text-sm text-[#0F172A]/85 leading-relaxed max-w-2xl">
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
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Share on WhatsApp</span>
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#071224] text-white text-xs font-semibold transition-colors whitespace-nowrap shadow-sm"
                >
                  <Instagram className="w-4 h-4 text-[#EAF6F5]" aria-hidden="true" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
