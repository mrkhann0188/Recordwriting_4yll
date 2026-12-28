import { MapPin, MessageCircle, Bike, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const featuredAreas = [
  'Madhapur',
  'Hitech City',
  'Kukatpally',
  'Ameerpet',
  'Himayatnagar',
  'Habsiguda',
  'Tarnaka',
  'Mehdipatnam',
  'Attapur',
  'Dilsukhnagar',
  'Secunderabad',
  'Other Hyderabad Locations',
];

export function ServiceAreasSection() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="py-16 sm:py-20 bg-[#F8F5EE] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                Hyderabad Service Areas
              </p>
              <h2
                id="service-areas-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
              >
                Serving Students Across Hyderabad from Our Habsiguda &amp; Tarnaka Base
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#0F172A]/85 leading-relaxed">
                With a team of{' '}
                <span className="text-[#0B1B34] font-bold">
                  100 members working all over Hyderabad
                </span>{' '}
                and our main base at{' '}
                <span className="text-[#0B1B34] font-semibold">{siteConfig.location}</span>, we
                coordinate Rapido delivery to your nearby location or college pickup/delivery once
                your slot and area are confirmed on WhatsApp.
              </p>

              <div className="mt-5 space-y-2.5 text-xs sm:text-sm text-[#0F172A]/85">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0B1B34]">Same-day / 24-hour delivery</strong> for one
                    100-page record · <strong className="text-[#0B1B34]">Assignments in hours</strong>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Bike className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Rapido dispatch &amp; college pickup/delivery availability is confirmed per
                    locality on WhatsApp before you place your order.
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.businessName}, please confirm record/assignment service and Rapido delivery availability for my area in Hyderabad.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm Availability</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#071224] text-white text-xs font-semibold transition-colors"
                >
                  <span>Full Address</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#F4F7FB] border border-[#0B1B34]/12 shadow-sm p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0B1B34]/10">
                <h3 className="font-display text-lg font-bold text-[#0B1B34]">
                  Key Hyderabad Localities We Coordinate With
                </h3>
                <span className="text-xs font-semibold text-[#475569]">
                  Tap locality to check
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {featuredAreas.map((area) => (
                  <a
                    key={area}
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.businessName}, I am near ${area}, Hyderabad. Please confirm service and Rapido delivery availability.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 px-3.5 py-3 rounded-xl bg-[#EEF4FA]/70 hover:bg-[#0B1B34] border border-[#0B1B34]/10 text-xs font-semibold text-[#0B1B34] hover:text-white transition-colors"
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-[#0D9488] group-hover:text-[#D4AF37] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{area}</span>
                  </a>
                ))}
              </div>

              <p className="mt-5 text-xs text-[#475569] leading-relaxed">
                Note: Physical pickup and Rapido delivery timelines depend on writer availability,
                order volume, and exact drop location—always confirmed directly with you on WhatsApp
                first. Online assignment assistance is available remotely via WhatsApp &amp; email.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
