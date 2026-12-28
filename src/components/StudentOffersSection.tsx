import { Check, MessageCircle, Tag } from 'lucide-react';
import { studentOffers } from '../data/offersData';
import { ScrollReveal } from './ScrollReveal';
import { useEstimateModal } from '../context/EstimateModalContext';

const offerTints = [
  'bg-[#EAF6F5] border-[#0D9488]/20',
  'bg-[#EEF4FA] border-[#0B1B34]/15',
  'bg-[#F1F5F9] border-[#0B1B34]/15',
  'bg-[#F8F5EE] border-[#0B1B34]/15',
];

export function StudentOffersSection() {
  const { openEstimateModal } = useEstimateModal();

  return (
    <section
      id="student-offers"
      aria-labelledby="student-offers-heading"
      className="py-16 sm:py-20 bg-[#F4F7FB] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0B1B34]/12 pb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                Student-Friendly Starting Prices
              </p>
              <h2
                id="student-offers-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
              >
                Transparent Starting Rates &amp; Bulk Options
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                Clear starting-price tags with zero surprise add-ons. Every order receives a
                confirmed upfront quotation on WhatsApp before writing begins.
              </p>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0B1B34]">
              <Tag className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>Upfront WhatsApp quote first</span>
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studentOffers.map((offer, idx) => (
            <ScrollReveal key={offer.id} delay={idx * 0.04}>
              <article
                className={`h-full relative rounded-2xl border p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all ${
                  offer.featured
                    ? 'bg-[#0B1B34] text-[#F4F7FB] border-[#D4AF37]'
                    : `${offerTints[idx % offerTints.length]} text-[#0F172A]`
                }`}
              >
                {offer.featured && (
                  <span className="absolute -top-3 right-4 rounded-full bg-[#0D9488] border border-[#D4AF37] text-[#F4F7FB] text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 shadow-sm">
                    Popular
                  </span>
                )}
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-[0.08em] ${
                      offer.featured ? 'text-[#D4AF37]' : 'text-[#475569]'
                    }`}
                  >
                    {offer.label}
                  </p>
                  <h3
                    className={`mt-2 font-display text-xl font-bold ${
                      offer.featured ? 'text-[#F4F7FB]' : 'text-[#0B1B34]'
                    }`}
                  >
                    {offer.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-2xl font-bold tabular-nums ${
                      offer.featured ? 'text-[#D4AF37]' : 'text-[#0D9488]'
                    }`}
                  >
                    {offer.priceHighlight}
                  </p>
                  <p
                    className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                      offer.featured ? 'text-[#EEF4FA]' : 'text-[#0F172A]/85'
                    }`}
                  >
                    {offer.description}
                  </p>

                  <ul
                    className={`mt-4 pt-4 border-t space-y-2 text-xs ${
                      offer.featured
                        ? 'border-white/15 text-[#F4F7FB]'
                        : 'border-[#0B1B34]/10 text-[#0F172A]'
                    }`}
                  >
                    {offer.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            offer.featured ? 'text-[#D4AF37]' : 'text-[#0D9488]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 pt-4 border-t ${
                    offer.featured ? 'border-white/15' : 'border-[#0B1B34]/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      openEstimateModal({
                        serviceType: offer.title.toLowerCase().includes('assignment')
                          ? 'Assignment'
                          : offer.title.toLowerCase().includes('record')
                            ? 'Handwritten Record'
                            : 'Other service',
                        subject: offer.title,
                      })
                    }
                    className={`w-full h-11 rounded-xl inline-flex items-center justify-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      offer.featured
                        ? 'bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] border border-[#D4AF37]/50'
                        : 'bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Get Price Estimate</span>
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
