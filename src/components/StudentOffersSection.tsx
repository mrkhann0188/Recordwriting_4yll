import { Check, MessageCircle, Tag } from 'lucide-react';
import { studentOffers } from '../data/offersData';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const offerCardTones = [
  'bg-[#F7F0E8]',
  'bg-[#DDE5F1]',
  'bg-[#E9DFF0]',
  'bg-[#E7E0D5]',
];

/**
 * Student Offers styled on Blush Pink (#F2DCE6) background with alternating Warm Cream,
 * Powder Blue, Soft Lavender, and Warm Stone cards, Deep Navy headings, and Dusty Rose featured CTA.
 */
export function StudentOffersSection() {
  return (
    <section
      id="student-offers"
      aria-labelledby="student-offers-heading"
      className="py-16 sm:py-20 bg-[#F2DCE6] text-[#302B32] border-b border-[#17243D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                Student-Friendly Pricing
              </p>
              <h2
                id="student-offers-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
              >
                Transparent Starting Rates &amp; Bulk Options
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#302B32] leading-relaxed">
                Clear student pricing with zero surprise add-ons. Every order receives a confirmed
                upfront quotation on WhatsApp before writing begins.
              </p>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17243D]">
              <Tag className="w-3.5 h-3.5 text-[#D94F87] shrink-0" aria-hidden="true" />
              <span>Upfront WhatsApp quote before confirmation</span>
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studentOffers.map((offer, idx) => {
            const cardTone = offerCardTones[idx % offerCardTones.length];
            return (
              <ScrollReveal key={offer.id} delay={idx * 0.05}>
                <article
                  className={`h-full rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${cardTone} text-[#302B32] shadow-md shadow-[#17243D]/10 ${
                    offer.featured
                      ? 'ring-2 ring-[#D94F87] border border-[#D94F87]/40'
                      : 'border border-[#17243D]/15 hover:border-[#D94F87] hover:shadow-lg'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-[#D94F87]">{offer.label}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#17243D]">
                      {offer.title}
                    </h3>
                    <p className="mt-2.5 text-2xl font-display font-semibold text-[#17243D] tabular-nums">
                      {offer.priceHighlight}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-[#302B32] leading-relaxed">
                      {offer.description}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-[#17243D]/15 space-y-2 text-xs text-[#302B32]">
                      {offer.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#D94F87] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#17243D]/15">
                    <a
                      href={buildWhatsAppUrl(offer.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shadow-xs ${
                        offer.featured
                          ? 'bg-[#D94F87] text-[#FFFFFF] hover:bg-[#BE3B72]'
                          : 'bg-[#17243D] text-[#F7F0E8] hover:bg-[#233558]'
                      }`}
                    >
                      <MessageCircle
                        className={`w-4 h-4 ${offer.featured ? 'text-[#FFFFFF]' : 'text-[#C5A46D]'}`}
                        aria-hidden="true"
                      />
                      <span>{offer.ctaText}</span>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
