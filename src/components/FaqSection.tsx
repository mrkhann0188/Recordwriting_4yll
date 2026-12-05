import { useMemo, useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { faqItems, type FaqItem } from '../data/faqsData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const faqCategories: Array<'All' | FaqItem['category']> = [
  'All',
  'General',
  'Pricing',
  'Courses',
  'Delivery',
  'Ordering',
];

/**
 * FAQ Section styled on Pure White (#FFFFFF) background with Warm Cream (#FFF6E8) accordion panels
 * and Deep Navy (#142B52) headings.
 */
export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return faqItems;
    return faqItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 bg-[#FFFFFF] text-[#202938]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D5A642]">Questions Students Ask</p>
              <h2
                id="faq-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#142B52] tracking-tight"
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-2.5 text-sm text-[#667085]">
                Clear answers covering services, starting prices, Hyderabad Rapido delivery,
                readymade Intermediate records, and WhatsApp ordering.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello ${siteConfig.businessName}, I have a question regarding your services.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
              <span>Ask directly on WhatsApp</span>
            </a>
          </div>

          {/* Interactive FAQ Category Filter */}
          <div
            role="tablist"
            aria-label="Filter frequently asked questions"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {faqCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    const firstMatch =
                      cat === 'All'
                        ? faqItems[0]?.id ?? null
                        : faqItems.find((i) => i.category === cat)?.id ?? null;
                    setOpenId(firstMatch);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#142B52] text-[#FFFFFF] shadow-sm'
                      : 'bg-[#FFF6E8] text-[#142B52] border border-[#F5EBDD] hover:border-[#D5A642]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="mt-7 space-y-3">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#FFF6E8] border border-[#F5EBDD] overflow-hidden transition-colors hover:border-[#D5A642]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5EBDD]/50 transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[#D5A642] block mb-0.5">
                      {item.category}
                    </span>
                    <span className="font-display text-base sm:text-lg font-semibold text-[#142B52]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#142B52] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#D5A642]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-5 pt-3 text-sm text-[#202938] leading-relaxed border-t border-[#F5EBDD] bg-[#FFFFFF]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
