import { useEffect, useState } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

/**
 * Floating bottom controls: Back to Top (appears after scroll), Call Now, and Green WhatsApp button.
 * Compact height stays well under mobile sticky viewport budgets and never obscures key content.
 */
export function FloatingContactButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const priceDetailsWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to know the price details for record writing / assignment services.`,
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Quick Contact and Back to Top"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2"
    >
      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#071124]/95 border border-white/20 text-slate-200 shadow-lg shadow-black/40 hover:bg-[#132952] hover:text-amber-300 hover:border-amber-400/50 transition-all duration-150 hover:-translate-y-0.5"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {/* Floating Call Now Button */}
      <a
        href={siteConfig.telHref}
        aria-label={`Call ${siteConfig.businessName} at ${siteConfig.whatsappRawDisplay}`}
        title={`Call ${siteConfig.displayPhone}`}
        className="inline-flex items-center justify-center gap-1.5 h-11 px-3.5 rounded-full bg-[#0d1d3a] border border-amber-400/50 text-amber-300 text-xs sm:text-sm font-semibold shadow-lg shadow-black/40 hover:bg-[#152b52] hover:text-amber-200 transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Call Now</span>
      </a>

      {/* Floating Green WhatsApp Button */}
      <a
        href={priceDetailsWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Record Writing 4YLL on WhatsApp for price details"
        className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-[#16a34a] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-black/40 hover:bg-[#15803d] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </aside>
  );
}
