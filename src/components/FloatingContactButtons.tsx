import { useEffect, useState } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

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
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#142B52]/20 text-[#142B52] shadow-lg shadow-[#142B52]/20 hover:bg-[#FFF6E8] hover:border-[#D5A642] transition-all duration-150 hover:-translate-y-0.5"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {/* Floating Call Now Button */}
      <a
        href={siteConfig.telHref}
        aria-label={`Call ${siteConfig.businessName} at ${siteConfig.whatsappRawDisplay}`}
        title={`Call ${siteConfig.displayPhone}`}
        className="inline-flex items-center justify-center gap-1.5 h-11 px-3.5 rounded-full bg-[#142B52] border border-[#D5A642]/70 text-[#FFFFFF] text-xs sm:text-sm font-semibold shadow-lg shadow-[#142B52]/25 hover:bg-[#244A7C] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
      >
        <Phone className="w-4 h-4 text-[#D5A642] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Call Now</span>
      </a>

      {/* Floating Green WhatsApp Button */}
      <a
        href={priceDetailsWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Record Writing 4YLL on WhatsApp for price details"
        className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-[#16a34a] text-[#FFFFFF] text-xs sm:text-sm font-semibold shadow-lg shadow-black/25 hover:bg-[#15803d] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </aside>
  );
}
