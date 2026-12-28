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
    `Hello ${siteConfig.businessName}!\n\nI would like to request a price estimate for record writing / assignment services.\n\nThank you!`,
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Quick Contact and Back to Top"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2"
    >
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F8F5EE] border border-[#0B1B34]/20 text-[#0B1B34] shadow-lg hover:border-[#D4AF37] hover:bg-[#EAF6F5] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={siteConfig.telHref}
        aria-label={`Call ${siteConfig.businessName} at ${siteConfig.whatsappRawDisplay}`}
        title={`Call ${siteConfig.displayPhone}`}
        className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-[#0B1B34] border border-[#D4AF37]/60 text-[#F4F7FB] text-xs font-semibold shadow-lg hover:bg-[#071224] transition-colors whitespace-nowrap"
      >
        <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Call</span>
      </a>

      <a
        href={priceDetailsWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Record Writing 4YLL on WhatsApp for price details"
        className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#16A34A] text-white text-xs font-semibold shadow-lg hover:bg-[#15803D] transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </aside>
  );
}
