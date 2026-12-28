import { useEffect } from 'react';
import { X, Calculator } from 'lucide-react';
import { useEstimateModal } from '../context/EstimateModalContext';
import { EstimateEnquiryForm } from './EstimateEnquiryForm';

export function EstimateModal() {
  const { isOpen, prefill, closeEstimateModal } = useEstimateModal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEstimateModal();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeEstimateModal]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1B34]/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeEstimateModal();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#EEF4FA] border border-[#D4AF37] shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-6 py-4 bg-[#0B1B34] text-[#F4F7FB] border-b border-[#D4AF37]/40">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
              <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp Price Enquiry</span>
            </p>
            <h2
              id="estimate-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#F4F7FB]"
            >
              Get Price Estimate
            </h2>
          </div>
          <button
            type="button"
            onClick={closeEstimateModal}
            aria-label="Close price estimate form"
            className="w-9 h-9 rounded-lg bg-[#F4F7FB]/10 hover:bg-[#F4F7FB]/20 text-[#F4F7FB] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6">
          <EstimateEnquiryForm prefill={prefill} idPrefix="modal-estimate" compact />
        </div>
      </div>
    </div>
  );
}
