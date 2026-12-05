import { Check, MessageCircle, Tag } from 'lucide-react';
import { studentOffers } from '../data/offersData';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

/**
 * Student Offers styled on Deep Navy (#142B52) background with crisp Pure White (#FFFFFF) cards
 * and Elegant Gold (#D5A642) starting-price highlights.
 */
export function StudentOffersSection() {
  return (
    <section
      id="student-offers"
      aria-labelledby="student-offers-heading"
      className="py-16 sm:py-20 bg-[#142B52] text-[#FFFFFF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D5A642]">Student-Friendly Pricing</p>
              <h2
                id="student-offers-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF] tracking-tight"
              >
                Transparent Starting Rates &amp; Bulk Options
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#EAF1FA]/85 leading-relaxed">
                Clear student pricing with zero surprise add-ons. Every order receives a confirmed
                upfront quotation on WhatsApp before writing begins.
              </p>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#EAF1FA]/85">
              <Tag className="w-3.5 h-3.5 text-[#D5A642] shrink-0" aria-hidden="true" />
              <span>Upfront WhatsApp quote before confirmation</span>
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studentOffers.map((offer, idx) => (
            <ScrollReveal key={offer.id} delay={idx * 0.05}>
              <article
                className={`h-full rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 bg-[#FFFFFF] text-[#202938] shadow-lg shadow-black/15 ${
                  offer.featured
                    ? 'ring-2 ring-[#D5A642]'
                    : 'border border-white/20 hover:ring-2 hover:ring-[#D5A642]/70'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-[#244A7C]">{offer.label}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#142B52]">
                    {offer.title}
                  </h3>
                  <p className="mt-2.5 text-2xl font-display font-semibold text-[#D5A642] tabular-nums">
                    {offer.priceHighlight}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-[#667085] leading-relaxed">
                    {offer.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-[#142B52]/10 space-y-2 text-xs text-[#202938]">
                    {offer.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#D5A642] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#142B52]/10">
                  <a
                    href={buildWhatsAppUrl(offer.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      offer.featured
                        ? 'bg-[#D5A642] text-[#142B52] hover:bg-[#c69734]'
                        : 'bg-[#142B52] text-[#FFFFFF] hover:bg-[#244A7C]'
                    }`}
                  >
                    <MessageCircle
                      className={`w-4 h-4 ${offer.featured ? 'text-[#142B52]' : 'text-[#D5A642]'}`}
                      aria-hidden="true"
                    />
                    <span>{offer.ctaText}</span>
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
