import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight, CheckCircle2, Calculator } from 'lucide-react';
import { featuredServices } from '../data/featuredServicesData';
import { ServiceIcon3D } from './ServiceIcon3D';
import { Tilt3DCard } from './Tilt3DCard';
import { ScrollReveal } from './ScrollReveal';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { useEstimateModal } from '../context/EstimateModalContext';

interface FeaturedServicesGridProps {
  compactHeading?: boolean;
  filterQuery?: string;
}

export function FeaturedServicesGrid({
  compactHeading = false,
  filterQuery = '',
}: FeaturedServicesGridProps) {
  const { openEstimateModal } = useEstimateModal();
  const normalized = filterQuery.trim().toLowerCase();

  const items = normalized
    ? featuredServices.filter(
        (item) =>
          item.title.toLowerCase().includes(normalized) ||
          item.description.toLowerCase().includes(normalized) ||
          item.highlights.some((h) => h.toLowerCase().includes(normalized)),
      )
    : featuredServices;

  return (
    <section
      id="our-services"
      className="py-16 sm:py-20 bg-[#F4F7FB] border-b border-[#CBD5E1]/70 relative overflow-hidden"
    >
      {/* Subtle geometric background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#14B8A6]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#1D4ED8]/8 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {!compactHeading && (
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488] mb-2">
                Complete Academic Solutions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1B34] leading-tight">
                10 Core Academic &amp; Record Writing Services
              </h2>
              <p className="text-[#475569] mt-3 text-base leading-relaxed">
                From neat handwritten lab records and urgent assignments to research thesis
                formatting, PPT decks, charts, and PDF to Word conversions — crafted accurately by
                experienced academic writers.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors shrink-0 self-start md:self-auto shadow-md"
            >
              <span>View Full Catalog</span>
              <ArrowUpRight className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        )}

        {items.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#CBD5E1] p-10 text-center">
            <p className="font-display text-xl font-bold text-[#0B1B34]">
              No matching service found for &ldquo;{filterQuery}&rdquo;
            </p>
            <p className="text-sm text-[#475569] mt-2">
              Message us on WhatsApp — we handle custom academic requirements too.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((service, index) => {
              const waMessage = `Hello ${siteConfig.businessName}!\n\nI would like to enquire about: ${service.whatsappSubject} (${service.startingPrice}).\nPlease share timeline and quotation details.`;
              return (
                <ScrollReveal
                  key={service.id}
                  delay={Math.min(index * 0.04, 0.28)}
                  className="h-full"
                >
                  <Tilt3DCard
                    maxTilt={6}
                    className={`rounded-2xl border p-6 shadow-sm hover:shadow-xl hover:shadow-[#0B1B34]/10 transition-shadow duration-300 ${service.accentBg} ${service.accentBorder}`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <ServiceIcon3D icon={service.icon} />
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${service.badgeColor}`}
                      >
                        {service.startingPrice}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B1B34] leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#475569] leading-relaxed mt-2.5">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs font-medium text-[#1E293B]">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#0D9488] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1B34] text-white text-xs font-semibold hover:bg-[#0D9488] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          const serviceType =
                            service.estimateServiceKey === 'Handwritten Record'
                              ? 'Handwritten Record'
                              : service.estimateServiceKey === 'Assignment'
                                ? 'Assignment'
                                : 'Other service';
                          openEstimateModal({
                            serviceType,
                            subject: service.title,
                          });
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0B1B34] text-xs font-semibold hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
                        aria-label={`Get quotation for ${service.title}`}
                      >
                        <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                        <span>Estimate</span>
                      </button>
                    </div>
                  </Tilt3DCard>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
