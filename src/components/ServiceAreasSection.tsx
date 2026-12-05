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
      className="py-16 sm:py-20 bg-[#071124] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Overview */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-amber-300">Hyderabad Service Areas</p>
              <h2
                id="service-areas-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
              >
                Serving Students Across Hyderabad from Our Habsiguda &amp; Tarnaka Base
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                With a team of{' '}
                <span className="text-white font-semibold">100 members working all over Hyderabad</span>{' '}
                and our main base at{' '}
                <span className="text-white font-medium">{siteConfig.location}</span>, we coordinate
                Rapido delivery to your nearby location or college pickup/delivery once your slot
                and area are confirmed on WhatsApp.
              </p>

              <div className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Same-day / 24-hour delivery</strong> for one
                    100-page record · <strong className="text-white">Assignments in hours</strong>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Bike className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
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
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm Availability on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-200 hover:text-amber-300 transition-colors"
                >
                  <span>View Full Address</span>
                </Link>
              </div>
            </div>

            {/* Right Locality Grid */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0d1d3a] border border-white/10 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <h3 className="font-display text-lg font-semibold text-white">
                  Key Hyderabad Localities We Coordinate With
                </h3>
                <span className="text-xs text-slate-400">Click any area to check availability</span>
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
                    className="group flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-[#071124] border border-white/10 hover:border-amber-400/50 text-xs sm:text-sm font-medium text-slate-200 hover:text-amber-300 transition-colors"
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-amber-400 shrink-0 group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                    <span className="truncate">{area}</span>
                  </a>
                ))}
              </div>

              <p className="mt-5 text-xs text-slate-400 leading-relaxed">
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
