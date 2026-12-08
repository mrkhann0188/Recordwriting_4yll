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
  explanation: string;
}

const estimatorOptions: EstimatorOption[] = [
  {
    id: 'record-writing',
    label: 'Practical Records',
    unitLabel: 'record',
    startingRate: 400,
    turnaroundNote: 'Same-day / 24-hour delivery available for one 100-page record.',
    explanation:
      'Starting estimate covers standard practical record writing. Final quote varies with page count, diagrams, graphs, and urgency.',
  },
  {
    id: 'handwritten-assignment',
    label: 'Handwritten Assignments',
    unitLabel: 'assignment',
    startingRate: 50,
    turnaroundNote: 'Fast turnaround completed within hours.',
    explanation:
      'Starting estimate for neat handwritten sheets or booklets. Final quote depends on answer length, diagrams, and subject.',
  },
  {
    id: 'online-assignment',
    label: 'Online Assignment Assistance',
    unitLabel: 'assignment',
    startingRate: 50,
    turnaroundNote: 'Typed Word/PDF/coding files delivered online in hours.',
    explanation:
      'Separate digital coursework service. Final price depends on word count, technical/coding scope, and formatting rubric.',
  },
  {
    id: 'major-minor-projects',
    label: 'Major & Minor Project Support',
    unitLabel: 'project',
    startingRate: null,
    turnaroundNote: 'Research guidance, report formatting, PPT & referencing.',
    explanation:
      'Quoted individually after reviewing your project guidelines, report chapters, PPT count, and referencing standard.',
  },
  {
    id: 'thesis-dissertation',
    label: 'Thesis & Dissertation',
    unitLabel: 'thesis',
    startingRate: null,
    turnaroundNote: 'Dedicated PG, Medical & PhD documentation division.',
    explanation:
      'Custom quotation tailored to chapter volume, statistical tables, university formatting template, and citation style.',
  },
  {
    id: 'diagrams-charts',
    label: 'Diagrams, Charts & Documents',
    unitLabel: 'set',
    startingRate: null,
    turnaroundNote: 'Anatomy, Botany, Zoology, Engineering diagrams & formatting.',
    explanation:
      'Quoted upfront based on total diagram count, detail level, sheet/chart size, and submission timeline.',
  },
];

const QUICK_QTY_PRESETS = [1, 2, 3, 5];

/**
 * Quick Price Estimator styled on Warm Cream (#F7F0E8) background with contrasting pastel
 * option cards, Blush Pink (#F2DCE6) estimate panel, Deep Navy (#17243D) headings, and Dusty Rose (#D94F87) primary CTA.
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
      pagesNote.trim() ? `*Approx. Pages / Scope:* ${pagesNote.trim()}` : null,
      estimatedStartingTotal !== null
        ? `*Estimated Starting Amount:* ₹${estimatedStartingTotal.toLocaleString('en-IN')} (Starting ₹${selected.startingRate} × ${safeQuantity} — estimate only)`
        : '*Quote Type:* Customized Quotation Requested',
      '',
      'Please share the confirmed final quotation and availability.',
    ].filter(Boolean) as string[];
    return buildWhatsAppUrl(lines.join('\n'));
  }, [selected, safeQuantity, pagesNote, estimatedStartingTotal]);

  return (
    <section
      id="price-estimator"
      aria-labelledby="price-estimator-heading"
      className="py-16 sm:py-20 bg-[#F7F0E8] text-[#302B32] border-y border-[#17243D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Controls */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                  Quick Price Estimator
                </p>
                <h2
                  id="price-estimator-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
                >
                  Check Estimated Starting Prices Before You Enquire
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed max-w-2xl">
                  Select your service and quantity to view transparent starting estimates—or request
                  a customized quotation for projects, diagrams, and thesis documentation.
                </p>

                {/* Service Choice Grid — Coloured Contrasting Cards */}
                <div className="mt-6">
                  <span className="block text-xs font-semibold text-[#17243D] mb-2.5">
                    1. Choose Service Category
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {estimatorOptions.map((opt, idx) => {
                      const active = opt.id === selected.id;
                      const inactiveTone =
                        idx % 3 === 0
                          ? 'bg-[#DDE5F1]'
                          : idx % 3 === 1
                            ? 'bg-[#E9DFF0]'
                            : 'bg-[#E7E0D5]';
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedId(opt.id)}
                          className={`text-left px-4 py-3.5 rounded-xl border transition-all ${
                            active
                              ? 'bg-[#17243D] border-[#17243D] text-[#F7F0E8] shadow-md'
                              : `${inactiveTone} border-[#17243D]/15 text-[#17243D] hover:border-[#D94F87] shadow-xs`
                          }`}
                        >
                          <span className="block text-sm font-semibold">{opt.label}</span>
                          <span
                            className={`mt-0.5 block text-xs tabular-nums font-medium ${
                              active ? 'text-[#F2DCE6]' : 'text-[#625966]'
                            }`}
                          >
                            {opt.startingRate !== null
                              ? `Starting from ₹${opt.startingRate} / ${opt.unitLabel}`
                              : 'Customized quotation'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity & Pages Row */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#DDE5F1] border border-[#17243D]/15 p-3.5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="estimator-quantity"
                        className="text-xs font-semibold text-[#17243D]"
                      >
                        2. Quantity ({selected.unitLabel}s)
                      </label>
                      <div className="flex items-center gap-1">
                        {QUICK_QTY_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setQuantity(preset)}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums border transition-colors ${
                              safeQuantity === preset
                                ? 'bg-[#17243D] text-[#F7F0E8] border-[#17243D]'
                                : 'bg-[#F7F0E8] text-[#17243D] border-[#17243D]/15 hover:border-[#D94F87]'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-11 h-11 rounded-xl bg-[#F7F0E8] border border-[#17243D]/20 text-[#17243D] hover:bg-[#F2DCE6] hover:border-[#D94F87] flex items-center justify-center transition-colors shrink-0"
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
                        className="w-full h-11 px-4 rounded-xl bg-[#F7F0E8] border border-[#17243D]/20 text-center text-base font-semibold text-[#17243D] tabular-nums focus:border-[#D94F87]"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(100, q + 1))}
                        aria-label="Increase quantity"
                        className="w-11 h-11 rounded-xl bg-[#F7F0E8] border border-[#17243D]/20 text-[#17243D] hover:bg-[#F2DCE6] hover:border-[#D94F87] flex items-center justify-center transition-colors shrink-0"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#E7E0D5] border border-[#17243D]/15 p-3.5">
                    <label
                      htmlFor="estimator-pages"
                      className="block text-xs font-semibold text-[#17243D] mb-2"
                    >
                      3. Pages / Scope <span className="text-[#625966] font-normal">(optional)</span>
                    </label>
                    <input
                      id="estimator-pages"
                      type="text"
                      value={pagesNote}
                      onChange={(e) => setPagesNote(e.target.value)}
                      placeholder="e.g., 100 pages, 12 diagrams"
                      className="w-full h-11 px-4 rounded-xl bg-[#F7F0E8] border border-[#17243D]/20 text-sm text-[#302B32] placeholder:text-[#625966]/70 focus:border-[#D94F87] tabular-nums"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Blush Pink Estimate Result Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 p-6 sm:p-7 flex flex-col justify-between shadow-lg shadow-[#17243D]/10">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#17243D]/15">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#17243D]">
                    <Calculator className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                    <span>Starting Price Estimate</span>
                  </span>
                  <span className="text-xs font-medium text-[#625966] text-right">
                    {selected.label}
                  </span>
                </div>

                {estimatedStartingTotal !== null ? (
                  <div className="mt-5 rounded-xl bg-[#F7F0E8] border border-[#17243D]/15 p-5 shadow-xs">
                    <p className="text-xs text-[#625966]">
                      Estimated starting rate (₹{selected.startingRate} × {safeQuantity}{' '}
                      {selected.unitLabel}
                      {safeQuantity > 1 ? 's' : ''})
                    </p>
                    <p className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#17243D] tabular-nums">
                      ₹{estimatedStartingTotal.toLocaleString('en-IN')}
                      <span className="text-base font-sans font-semibold text-[#D94F87] ml-1.5">
                        starting*
                      </span>
                    </p>
                    <p className="mt-3 text-xs text-[#17243D] font-semibold">
                      {selected.turnaroundNote}
                    </p>
                    <p className="mt-2 text-xs text-[#625966] leading-relaxed">
                      {selected.explanation}
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl bg-[#F7F0E8] border border-[#17243D]/15 p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-[#17243D] font-semibold text-sm">
                      <FileText className="w-4 h-4 text-[#D94F87] shrink-0" aria-hidden="true" />
                      <span>Customized Quotation Required</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#625966] leading-relaxed">
                      {selected.explanation}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[#17243D]">
                      {selected.turnaroundNote}
                    </p>
                  </div>
                )}

                <div className="mt-4 rounded-xl bg-[#E7E0D5] border border-[#17243D]/15 p-4 flex items-start gap-2.5 text-xs text-[#302B32] leading-relaxed">
                  <Info className="w-4 h-4 text-[#17243D] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong>Estimate Notice:</strong> Shown amounts are starting estimates only, not
                    a final confirmed quotation. Final pricing is confirmed transparently on
                    WhatsApp after reviewing your subject, pages, diagrams, and deadline.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#17243D]/15 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors shadow-md shadow-[#D94F87]/20"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {estimatedStartingTotal !== null
                      ? 'Confirm Exact Quote on WhatsApp'
                      : 'Request Custom Quotation on WhatsApp'}
                  </span>
                </a>
                <p className="text-[11px] text-center text-[#625966]">
                  Zero upfront website payment · Confirm your exact quote on WhatsApp first.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
