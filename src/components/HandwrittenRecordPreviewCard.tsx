import { Check, Clock, Bike, Users } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

/**
 * Tactile lined practical-record notebook visual designed for the Deep Navy Hero.
 * Uses Warm Cream (#FFF6E8) paper, Deep Navy (#142B52) accents, and Gold (#D5A642) highlights.
 */
export function HandwrittenRecordPreviewCard() {
  return (
    <div className="flex flex-col gap-4 h-full justify-center">
      {/* Ruled Warm Cream Practical Record Sheet */}
      <div className="relative rounded-2xl bg-[#FFF6E8] text-[#202938] border border-[#D5A642]/50 shadow-2xl shadow-black/35 overflow-hidden">
        {/* Top Notebook Header Bar */}
        <div className="flex items-center justify-between gap-3 px-5 py-3 bg-[#142B52] text-[#FFFFFF] border-b border-[#D5A642]/40">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={siteConfig.logoPath}
              alt="Record Writing 4YLL logo"
              className="w-7 h-7 rounded-full object-cover bg-white ring-1 ring-[#D5A642]/70 shrink-0"
            />
            <span className="text-xs font-semibold text-[#D5A642] truncate">
              Sample Format · Expt. 6: Verification of Ohm&apos;s Law
            </span>
          </div>
          <span className="text-[11px] text-[#EAF1FA] whitespace-nowrap shrink-0">
            Hyderabad
          </span>
        </div>

        {/* Lined Paper Area with Red Margin Rule */}
        <div className="relative px-6 sm:px-8 py-5 sm:py-6">
          {/* Vertical margin line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-10 sm:left-12 w-px bg-rose-400/50 pointer-events-none"
          />

          {/* Subtle binder punch dots */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-3.5 sm:left-4 flex flex-col justify-between pointer-events-none"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#142B52]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#142B52]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#142B52]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#142B52]/80" />
          </div>

          <div className="pl-7 sm:pl-8 space-y-2.5 text-sm leading-relaxed">
            <div className="border-b border-[#244A7C]/20 pb-1.5 flex items-baseline justify-between gap-2">
              <p className="font-display font-semibold text-[#142B52]">
                Aim:{' '}
                <span className="font-sans font-normal italic text-[#244A7C]">
                  To verify Ohm&apos;s law and plot V vs I graph.
                </span>
              </p>
            </div>

            <p className="border-b border-[#244A7C]/20 pb-1.5 font-sans italic text-[#244A7C]">
              <strong className="not-italic font-semibold text-[#142B52]">Apparatus:</strong>{' '}
              Battery, rheostat, key, ammeter, voltmeter, resistance wire, connecting wires.
            </p>

            <p className="border-b border-[#244A7C]/20 pb-1.5 font-sans italic text-[#244A7C]">
              <strong className="not-italic font-semibold text-[#142B52]">Formula:</strong>{' '}
              V = I · R &nbsp;(Constant temperature)
            </p>

            <p className="border-b border-[#244A7C]/20 pb-1.5 font-sans italic text-[#244A7C]">
              <strong className="not-italic font-semibold text-[#142B52]">Observation:</strong>{' '}
              Ruled table with units + neat pencil circuit &amp; straight-line V–I graph.
            </p>

            <div className="pt-1 flex items-center justify-between gap-3">
              <p className="font-sans italic text-[#244A7C]">
                <strong className="not-italic font-semibold text-[#142B52]">Result:</strong> Ohm&apos;s
                law is verified.
              </p>
              <span className="px-2.5 py-0.5 rounded border-2 border-[#244A7C] text-[#142B52] text-[10px] font-bold tracking-widest uppercase -rotate-3 shrink-0">
                Neat &amp; Checked
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Order Workflow & Hyderabad Capacity Card */}
      <div className="rounded-2xl bg-[#FFFFFF]/10 backdrop-blur-md border border-white/20 p-5 space-y-4">
        <div className="flex items-center justify-between text-xs border-b border-white/15 pb-3">
          <span className="font-semibold text-[#D5A642]">
            {siteConfig.businessName} · Order Highlights
          </span>
          <span className="text-[#EAF1FA]/85">Habsiguda, Tarnaka</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#142B52]/80 border border-white/15 p-3">
            <Users className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
            <p className="mt-1.5 font-semibold text-[#FFFFFF]">100+ Writers</p>
            <p className="mt-0.5 text-[11px] text-[#EAF1FA]/80">Working across Hyderabad</p>
          </div>

          <div className="rounded-xl bg-[#142B52]/80 border border-white/15 p-3">
            <Clock className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
            <p className="mt-1.5 font-semibold text-[#FFFFFF]">24-Hr Delivery</p>
            <p className="mt-0.5 text-[11px] text-[#EAF1FA]/80">100-page record · Assignments in hrs</p>
          </div>

          <div className="rounded-xl bg-[#142B52]/80 border border-white/15 p-3">
            <Bike className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
            <p className="mt-1.5 font-semibold text-[#FFFFFF]">Rapido &amp; Pickup</p>
            <p className="mt-0.5 text-[11px] text-[#EAF1FA]/80">Nearby &amp; college delivery</p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#EAF1FA] pt-1">
          <li className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#D5A642] shrink-0" aria-hidden="true" />
            <span>Readymade Inter records</span>
          </li>
          <li className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#D5A642] shrink-0" aria-hidden="true" />
            <span>Fixed WhatsApp quote first</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
