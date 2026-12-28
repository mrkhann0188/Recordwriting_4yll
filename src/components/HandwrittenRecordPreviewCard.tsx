import { Check, Clock, Bike, Users } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function HandwrittenRecordPreviewCard() {
  return (
    <div className="flex flex-col gap-4 h-full justify-center">
      {/* Classic Ruled Sample Record Sheet */}
      <div className="relative rounded-2xl bg-[#F4F7FB] text-[#0F172A] border border-[#D4AF37]/60 shadow-lg overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-3 bg-[#0B1B34] text-white border-b border-[#D4AF37]/40">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={siteConfig.logoPath}
              alt="Record Writing 4YLL logo"
              className="w-7 h-7 rounded-full object-cover border border-[#D4AF37] shrink-0"
            />
            <span className="text-xs font-semibold text-[#D4AF37] truncate">
              Sample · Expt. 6: Ohm&apos;s Law
            </span>
          </div>
          <span className="text-xs text-[#EEF4FA] whitespace-nowrap shrink-0">
            Hyderabad
          </span>
        </div>

        <div className="relative px-6 sm:px-8 py-5 sm:py-6">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-10 sm:left-12 w-px bg-[#0D9488]/55 pointer-events-none"
          />

          <div className="pl-7 sm:pl-8 space-y-2.5 text-sm leading-relaxed">
            <div className="border-b border-[#0B1B34]/12 pb-1.5">
              <p className="font-display font-bold text-[#0B1B34]">
                Aim:{' '}
                <span className="font-sans font-normal italic text-[#475569]">
                  To verify Ohm&apos;s law and plot V vs I graph.
                </span>
              </p>
            </div>

            <p className="border-b border-[#0B1B34]/12 pb-1.5 italic text-[#475569]">
              <strong className="not-italic font-bold text-[#0B1B34]">Apparatus:</strong>{' '}
              Battery, rheostat, key, ammeter, voltmeter, resistance wire, connecting wires.
            </p>

            <p className="border-b border-[#0B1B34]/12 pb-1.5 italic text-[#475569]">
              <strong className="not-italic font-bold text-[#0B1B34]">Formula:</strong>{' '}
              <span className="font-semibold not-italic text-[#0D9488]">V = I · R</span> (Constant
              temperature)
            </p>

            <p className="border-b border-[#0B1B34]/12 pb-1.5 italic text-[#475569]">
              <strong className="not-italic font-bold text-[#0B1B34]">Observation:</strong>{' '}
              Ruled table with units + neat pencil circuit &amp; straight-line V–I graph.
            </p>

            <div className="pt-1 flex items-center justify-between gap-3">
              <p className="italic text-[#475569]">
                <strong className="not-italic font-bold text-[#0B1B34]">Result:</strong> Ohm&apos;s
                law is verified.
              </p>
              <span className="px-2.5 py-0.5 rounded-full border border-[#16A34A] text-[#15803D] bg-[#16A34A]/10 text-[10px] font-bold tracking-[0.08em] uppercase shrink-0">
                Checked
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Highlights */}
      <div className="rounded-2xl bg-[#EAF6F5] border border-[#0D9488]/20 p-5 space-y-4 shadow-sm">
        <div className="flex items-center justify-between text-xs font-bold border-b border-[#0B1B34]/10 pb-3">
          <span className="text-[#0B1B34]">{siteConfig.businessName}</span>
          <span className="text-[#0D9488]">Habsiguda · Tarnaka</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#F4F7FB] border border-[#0B1B34]/10 p-3">
            <Users className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
            <p className="mt-1.5 font-bold text-[#0B1B34]">100+ Writers</p>
            <p className="mt-0.5 text-[11px] text-[#475569]">Across Hyderabad</p>
          </div>

          <div className="rounded-xl bg-[#F4F7FB] border border-[#0B1B34]/10 p-3">
            <Clock className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
            <p className="mt-1.5 font-bold text-[#0B1B34]">24-Hr Delivery</p>
            <p className="mt-0.5 text-[11px] text-[#475569]">100-page record</p>
          </div>

          <div className="rounded-xl bg-[#F4F7FB] border border-[#0B1B34]/10 p-3">
            <Bike className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
            <p className="mt-1.5 font-bold text-[#0B1B34]">Rapido &amp; Pickup</p>
            <p className="mt-0.5 text-[11px] text-[#475569]">College delivery</p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-medium text-[#0B1B34] pt-1">
          <li className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
            <span>Readymade Inter records</span>
          </li>
          <li className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
            <span>Fixed WhatsApp quote</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
