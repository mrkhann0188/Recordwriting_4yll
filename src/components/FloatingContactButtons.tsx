import { MessageCircle, Instagram, Phone } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

/**
 * Floating bottom contact controls for instant price details via WhatsApp and Instagram,
 * plus a compact direct Call control. Sized compactly to stay well under mobile sticky height budgets.
 */
export function FloatingContactButtons() {
  const priceDetailsWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to know the price details for record writing / assignment services.`,
  );

  return (
    <aside
      aria-label="Quick Contact for Price Details"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2"
    >
      {/* Floating Call button */}
      <a
        href={siteConfig.telHref}
        aria-label={`Call ${siteConfig.businessName} at ${siteConfig.whatsappRawDisplay}`}
        title={`Call ${siteConfig.displayPhone}`}
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0d1d3a] border border-amber-400/40 text-amber-300 shadow-lg shadow-black/40 hover:bg-[#152b52] hover:text-amber-200 transition-transform duration-150 hover:-translate-y-0.5"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
      </a>

      {/* Floating Instagram button for price details & updates */}
      <a
        href={siteConfig.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact RecordWriting_4YLL on Instagram for price details"
        className="inline-flex items-center justify-center gap-2 h-11 px-3.5 sm:px-4 rounded-full bg-[#0d1d3a] border border-pink-400/45 text-white text-xs sm:text-sm font-medium shadow-lg shadow-black/40 hover:bg-[#18274a] hover:border-pink-400 transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
      >
        <Instagram className="w-4 h-4 text-pink-400 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Instagram</span>
      </a>

      {/* Floating WhatsApp button for price details */}
      <a
        href={priceDetailsWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Record Writing on WhatsApp for price details"
        className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-[#16a34a] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-black/40 hover:bg-[#15803d] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp · Price Details</span>
      </a>
    </aside>
  );
}
