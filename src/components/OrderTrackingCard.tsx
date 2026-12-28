import { useState, type FormEvent } from 'react';
import { PackageSearch, MessageCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function OrderTrackingCard({ id = 'track-order' }: { id?: string }) {
  const [nameOrPhone, setNameOrPhone] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [serviceType, setServiceType] = useState('Practical Record Writing');

  const handleTrackEnquiry = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${siteConfig.businessName}!`,
      '',
      'I would like to check the LIVE STATUS of my order:',
      '',
      `• Student Name / Phone: ${nameOrPhone.trim() || 'Not specified'}`,
      orderRef.trim() ? `• Order Reference / Subject: ${orderRef.trim()}` : null,
      `• Service Type: ${serviceType}`,
      '',
      'Please share an update and estimated delivery time. Thank you!',
    ].filter(Boolean) as string[];

    const url = buildWhatsAppUrl(lines.join('\n'));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] shadow-md overflow-hidden"
    >
      <div className="bg-[#0B1B34] text-white px-6 py-5 border-b border-[#D4AF37]/35">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
          <PackageSearch className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
          <span>Live Status via WhatsApp</span>
        </div>
        <h3 className="mt-1 font-display text-2xl font-bold text-white">
          Track Your Order
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1]">
          Check real-time completion progress and Rapido dispatch timing directly with our team.
        </p>
      </div>

      <form onSubmit={handleTrackEnquiry} className="p-6 space-y-4">
        <div>
          <label
            htmlFor={`${id}-name`}
            className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-1.5"
          >
            Your Name or WhatsApp Number
          </label>
          <input
            id={`${id}-name`}
            type="text"
            required
            value={nameOrPhone}
            onChange={(e) => setNameOrPhone(e.target.value)}
            placeholder="e.g., Arjun / 9876543210"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${id}-ref`}
              className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-1.5"
            >
              Order Ref / Subject (Optional)
            </label>
            <input
              id={`${id}-ref`}
              type="text"
              value={orderRef}
              onChange={(e) => setOrderRef(e.target.value)}
              placeholder="e.g., BiPC Botany Record"
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-service`}
              className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-1.5"
            >
              Service Category
            </label>
            <select
              id={`${id}-service`}
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
            >
              <option>Practical Record Writing</option>
              <option>Handwritten / Online Assignment</option>
              <option>Diagrams / Charts / Models</option>
              <option>Thesis / Dissertation Support</option>
              <option>Project Report / PPT</option>
              <option>International Student Order</option>
            </select>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#CBD5E1] p-3.5 flex items-start gap-2.5 text-xs text-[#475569]">
          <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Automated backend order lookup is not currently enabled on this website—so instead of
            showing estimated or simulated progress, tapping below prepares an instant{' '}
            <strong className="text-[#0B1B34]">WhatsApp order-status enquiry</strong> to{' '}
            <span className="tabular-nums font-semibold text-[#0B1B34]">{siteConfig.displayPhone}</span>.
          </p>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] hover:from-[#0F766E] hover:to-[#1E40AF] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Check Order Status on WhatsApp</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
