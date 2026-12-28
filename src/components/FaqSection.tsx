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
      className="py-16 sm:py-20 bg-[#EEF4FA] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0B1B34]/10 pb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                Questions Students Ask
              </p>
              <h2
                id="faq-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-2.5 text-sm text-[#475569]">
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Filter frequently asked questions"
            className="mt-6 flex flex-wrap items-center gap-2"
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
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B1B34] text-white border-[#0B1B34] shadow-sm'
                      : 'bg-[#F4F7FB] text-[#0F172A] border-[#0B1B34]/12 hover:border-[#D4AF37] hover:bg-white'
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
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-[#F4F7FB] border-[#D4AF37] shadow-md'
                    : 'bg-[#F4F7FB]/80 border-[#0B1B34]/10 hover:bg-[#F4F7FB]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D9488] block mb-0.5">
                      {item.category}
                    </span>
                    <span className="font-display text-base sm:text-lg font-bold text-[#0B1B34]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#475569] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0D9488]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-5 pt-3 text-sm text-[#0F172A]/85 leading-relaxed border-t border-[#0B1B34]/10"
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
