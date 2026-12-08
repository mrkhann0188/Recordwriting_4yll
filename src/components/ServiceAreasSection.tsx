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
      className="py-16 sm:py-20 bg-[#F7F0E8] text-[#302B32] border-b border-[#17243D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Overview */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                Hyderabad Service Areas
              </p>
              <h2
                id="service-areas-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
              >
                Serving Students Across Hyderabad from Our Habsiguda &amp; Tarnaka Base
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
                With a team of{' '}
                <span className="text-[#17243D] font-semibold">
                  100 members working all over Hyderabad
                </span>{' '}
                and our main base at{' '}
                <span className="text-[#17243D] font-medium">{siteConfig.location}</span>, we
                coordinate Rapido delivery to your nearby location or college pickup/delivery once
                your slot and area are confirmed on WhatsApp.
              </p>

              <div className="mt-5 space-y-2.5 text-xs sm:text-sm text-[#302B32]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#D94F87] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#17243D]">Same-day / 24-hour delivery</strong> for one
                    100-page record · <strong className="text-[#17243D]">Assignments in hours</strong>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Bike className="w-4 h-4 text-[#17243D] shrink-0 mt-0.5" aria-hidden="true" />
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
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors whitespace-nowrap shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm Availability on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors"
                >
                  <span>View Full Address</span>
                </Link>
              </div>
            </div>

            {/* Right Locality Grid — Soft Lavender Container (#E9DFF0) */}
            <div className="lg:col-span-7 rounded-2xl bg-[#E9DFF0] border border-[#17243D]/15 p-6 sm:p-7 shadow-md shadow-[#17243D]/8">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#17243D]/15">
                <h3 className="font-display text-lg font-semibold text-[#17243D]">
                  Key Hyderabad Localities We Coordinate With
                </h3>
                <span className="text-xs text-[#625966]">Click any area to check availability</span>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {featuredAreas.map((area, idx) => (
                  <a
                    key={area}
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.businessName}, I am near ${area}, Hyderabad. Please confirm service and Rapido delivery availability.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-2.5 px-3.5 py-3 rounded-xl border border-[#17243D]/15 hover:border-[#D94F87] text-xs sm:text-sm font-semibold text-[#17243D] transition-all shadow-xs ${
                      idx % 2 === 0
                        ? 'bg-[#F7F0E8] hover:bg-[#F2DCE6]'
                        : 'bg-[#DDE5F1] hover:bg-[#F2DCE6]'
                    }`}
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-[#D94F87] shrink-0 group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                    <span className="truncate">{area}</span>
                  </a>
                ))}
              </div>

              <p className="mt-5 text-xs text-[#625966] leading-relaxed">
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
