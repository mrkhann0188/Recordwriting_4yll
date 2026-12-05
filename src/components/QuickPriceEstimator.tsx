import { useMemo, useState } from 'react';
import { Calculator, MessageCircle, Minus, Plus, Info, FileText } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

interface EstimatorOption {
  id: string;
  label: string;
  unitLabel: string;
  startingRate: number | null;
  turnaroundNote: string;
}

const estimatorOptions: EstimatorOption[] = [
  {
    id: 'record-writing',
    label: 'Record Writing',
    unitLabel: 'record',
    startingRate: 400,
    turnaroundNote: 'Same-day / 24-hour delivery available for one 100-page record.',
  },
  {
    id: 'handwritten-assignment',
    label: 'Handwritten Assignments',
    unitLabel: 'assignment',
    startingRate: 50,
    turnaroundNote: 'Fast turnaround completed within hours.',
  },
  {
    id: 'online-assignment',
    label: 'Online Assignment Assistance',
    unitLabel: 'assignment',
    startingRate: 50,
    turnaroundNote: 'Typed Word/PDF/coding files delivered online in hours.',
  },
  {
    id: 'thesis-dissertation',
    label: 'Thesis & Dissertation',
    unitLabel: 'project',
    startingRate: null,
    turnaroundNote: 'Dedicated PG, Medical & PhD division.',
  },
  {
    id: 'projects-specialized',
    label: 'Projects, Diagrams & Charts',
    unitLabel: 'item',
    startingRate: null,
    turnaroundNote: 'Custom scope evaluated from syllabus/guidelines.',
  },
];

/**
 * Price Calculator styled on Soft Blue (#EAF1FA) background with Pure White (#FFFFFF) calculator panel,
 * Deep Navy (#142B52) text, and Elegant Gold (#D5A642) price highlights.
 */
export function QuickPriceEstimator() {
  const [selectedId, setSelectedId] = useState<string>('record-writing');
  const [quantity, setQuantity] = useState<number>(1);
  const [pagesNote, setPagesNote] = useState<string>('');

  const selected = useMemo(
    () => estimatorOptions.find((o) => o.id === selectedId) ?? estimatorOptions[0],
    [selectedId],
  );

  const safeQuantity = Math.max(1, Math.min(100, Number.isNaN(quantity) ? 1 : quantity));
  const estimatedStartingTotal =
    selected.startingRate !== null ? selected.startingRate * safeQuantity : null;

  const whatsappUrl = useMemo(() => {
    const lines = [
      `Hello ${siteConfig.businessName},`,
      'I used the Quick Price Estimator on your website:',
      '',
      `*Service:* ${selected.label}`,
      `*Quantity:* ${safeQuantity} ${selected.unitLabel}${safeQuantity > 1 ? 's' : ''}`,
      pagesNote.trim() ? `*Approx. Pages:* ${pagesNote.trim()}` : null,
      estimatedStartingTotal !== null
        ? `*Estimated Starting Amount:* ₹${estimatedStartingTotal.toLocaleString('en-IN')} (₹${selected.startingRate} × ${safeQuantity})`
        : '*Quote Type:* Custom Quotation Requested',
      '',
      'Please confirm the final pricing and availability.',
    ].filter(Boolean) as string[];
    return buildWhatsAppUrl(lines.join('\n'));
  }, [selected, safeQuantity, pagesNote, estimatedStartingTotal]);

  return (
    <section
      id="price-estimator"
      aria-labelledby="price-estimator-heading"
      className="py-16 sm:py-20 bg-[#EAF1FA] text-[#202938] border-y border-[#142B52]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Controls */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#D5A642]">Quick Price Estimator</p>
                <h2
                  id="price-estimator-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#142B52] tracking-tight"
                >
                  Calculate Your Starting Estimate in Seconds
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed max-w-2xl">
                  Choose a service and enter your quantity to check transparent starting rates
                  before messaging us on WhatsApp. No automatic payment or binding order is created.
                </p>

                {/* Service Choice Grid */}
                <div className="mt-6">
                  <span className="block text-xs font-semibold text-[#142B52] mb-2.5">
                    1. Select Service
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {estimatorOptions.map((opt) => {
                      const active = opt.id === selected.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedId(opt.id)}
                          className={`text-left px-4 py-3.5 rounded-xl border transition-all ${
                            active
                              ? 'bg-[#142B52] border-[#142B52] text-[#FFFFFF] shadow-sm'
                              : 'bg-[#FFFFFF] border-[#142B52]/12 text-[#142B52] hover:border-[#D5A642]'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{opt.label}</span>
                          <span
                            className={`mt-0.5 block text-xs tabular-nums font-medium ${
                              active ? 'text-[#D5A642]' : 'text-[#244A7C]'
                            }`}
                          >
                            {opt.startingRate !== null
                              ? `Starting at ₹${opt.startingRate} / ${opt.unitLabel}`
                              : 'Request a custom quotation'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity & Pages Row */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="estimator-quantity"
                      className="block text-xs font-semibold text-[#142B52] mb-2"
                    >
                      2. Enter Quantity ({selected.unitLabel}s)
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-11 h-11 rounded-xl bg-[#FFFFFF] border border-[#142B52]/15 text-[#142B52] hover:border-[#D5A642] flex items-center justify-center transition-colors shrink-0"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <input
                        id="estimator-quantity"
                        type="number"
                        min={1}
                        max={100}
                        value={quantity}
                        onChange={(e) => {
                          const parsed = parseInt(e.target.value, 10);
                          setQuantity(Number.isNaN(parsed) ? 1 : Math.max(1, Math.min(100, parsed)));
                        }}
                        className="w-full h-11 px-4 rounded-xl bg-[#FFFFFF] border border-[#142B52]/15 text-center text-base font-semibold text-[#142B52] tabular-nums focus:border-[#D5A642]"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(100, q + 1))}
                        aria-label="Increase quantity"
                        className="w-11 h-11 rounded-xl bg-[#FFFFFF] border border-[#142B52]/15 text-[#142B52] hover:border-[#D5A642] flex items-center justify-center transition-colors shrink-0"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="estimator-pages"
                      className="block text-xs font-semibold text-[#142B52] mb-2"
                    >
                      3. Approx. Pages <span className="text-[#667085] font-normal">(optional)</span>
                    </label>
                    <input
                      id="estimator-pages"
                      type="text"
                      value={pagesNote}
                      onChange={(e) => setPagesNote(e.target.value)}
                      placeholder="e.g., 100 pages per record"
                      className="w-full h-11 px-4 rounded-xl bg-[#FFFFFF] border border-[#142B52]/15 text-sm text-[#202938] placeholder:text-[#667085]/70 focus:border-[#D5A642] tabular-nums"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Estimate Result Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[#142B52]/12 p-6 sm:p-7 flex flex-col justify-between shadow-lg shadow-[#142B52]/8">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#142B52]/10">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#142B52]">
                    <Calculator className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
                    <span>Starting Price Estimate</span>
                  </span>
                  <span className="text-xs font-medium text-[#667085]">{selected.label}</span>
                </div>

                {estimatedStartingTotal !== null ? (
                  <div className="mt-6">
                    <p className="text-xs text-[#667085]">
                      Starting price × Quantity (₹{selected.startingRate} × {safeQuantity})
                    </p>
                    <p className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#D5A642] tabular-nums">
                      ₹{estimatedStartingTotal.toLocaleString('en-IN')}
                      <span className="text-base font-sans font-semibold text-[#142B52] ml-1.5">
                        starting
                      </span>
                    </p>
                    <p className="mt-3 text-xs text-[#244A7C] font-semibold">
                      {selected.turnaroundNote}
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl bg-[#FFF6E8] border border-[#F5EBDD] p-5">
                    <div className="flex items-center gap-2 text-[#142B52] font-semibold text-sm">
                      <FileText className="w-4 h-4 text-[#D5A642] shrink-0" aria-hidden="true" />
                      <span>Request a custom quotation.</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#667085] leading-relaxed">
                      Thesis, dissertation, academic projects, diagrams, and specialized work are
                      quoted transparently upfront once you share your guidelines and page scope on
                      WhatsApp.
                    </p>
                  </div>
                )}

                <div className="mt-6 rounded-xl bg-[#FFF6E8] border border-[#F5EBDD] p-4 flex items-start gap-2.5 text-xs text-[#202938] leading-relaxed">
                  <Info className="w-4 h-4 text-[#D5A642] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    Final pricing may vary depending on subject, pages, complexity and requirements.
                    This is only an estimated starting price.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#142B52]/10 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {estimatedStartingTotal !== null
                      ? 'Send Estimate on WhatsApp'
                      : 'Request Custom Quotation on WhatsApp'}
                  </span>
                </a>
                <p className="text-[11px] text-center text-[#667085]">
                  No payment is collected on this site. Pricing &amp; slot are confirmed first on
                  WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
