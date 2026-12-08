import { Check, AlertTriangle } from 'lucide-react';

const recordStructureParts = [
  {
    part: 'Index Page',
    detail: 'Experiment number, title, and page numbers filled neatly; date & lecturer signature columns left blank.',
  },
  {
    part: 'Aim & Apparatus',
    detail: 'Clear objective of the practical along with listed lab instruments, reagents, or specimens used.',
  },
  {
    part: 'Theory / Formula',
    detail: 'Core principle, equations, chemical reactions, or classification explained clearly with defined symbols.',
  },
  {
    part: 'Pencil Diagrams & Graphs',
    detail: 'Drawn neatly on the unruled blank page using scale/compass, plus properly scaled graph paper sheets.',
  },
  {
    part: 'Procedure',
    detail: 'Numbered step-by-step lab sequence written legibly with underlined headings and clean margins.',
  },
  {
    part: 'Observations & Tables',
    detail: 'Your lab readings entered accurately inside ruled tabular columns with proper units in every heading.',
  },
  {
    part: 'Calculations & Result',
    detail: 'Stepwise substitution leading to the final result with units, precautions, and error notes.',
  },
];

const mistakesAvoided = [
  {
    title: 'Missing Units in Tables',
    fix: 'Every observation column heading and final result includes its proper SI or lab unit.',
  },
  {
    title: 'Unlabelled or Messy Diagrams',
    fix: 'Pencil diagrams are proportioned cleanly with straight, non-crossing horizontal label lines.',
  },
  {
    title: 'Mismatched Index Numbers',
    fix: 'Experiment sequence and page numbering are double-checked against your college experiment list.',
  },
  {
    title: 'Inconsistent Handwriting',
    fix: 'One dedicated writer handles your record so handwriting stays uniform from page 1 to the end.',
  },
];

const whatToSendChecklist = [
  'Your experiment list or photos of your lab manual index',
  'Clear photos of your observation readings or rough notes (or request a Readymade Inter record)',
  'Your approximate number of pages and diagram count',
  'Whether you are sending your college record book or need ruled A4 + blank sheets',
  'Your required submission date and nearby Hyderabad locality for Rapido/college delivery',
];

export function RecordAnatomyGuide() {
  return (
    <section
      id="record-guide"
      aria-labelledby="record-guide-heading"
      className="py-16 sm:py-20 bg-[#E7E0D5] text-[#302B32] border-b border-[#17243D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Part 1: What a Complete Record Contains */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
              Practical Record Standards
            </p>
            <h2
              id="record-guide-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
            >
              What Every Complete Practical Record Contains
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
              Every experiment is structured to match your college sample format so it is neat,
              complete, and ready for faculty verification and signature.
            </p>

            {/* Practical Record vs Observation Book — Blush Pink (#F2DCE6) */}
            <div className="mt-6 rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 p-5 shadow-md shadow-[#17243D]/8 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#17243D]">
                Practical Record vs. Observation Book
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-[#302B32]">
                <div className="pb-3 border-b border-[#17243D]/15">
                  <p className="font-semibold text-[#17243D]">Practical Record (Final Fair Copy)</p>
                  <p className="mt-1 leading-relaxed text-[#625966]">
                    The clean final record checked, marked, and signed by your lecturer—complete
                    with ruled tables, diagrams, and graphs.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#17243D]">
                    Observation Book (Your Lab Bench Readings)
                  </p>
                  <p className="mt-1 leading-relaxed text-[#625966]">
                    Your rough lab readings noted during sessions. Share clear photos of your
                    readings or manual, and we transcribe them neatly without making up numbers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#DDE5F1] border border-[#17243D]/15 overflow-hidden shadow-md shadow-[#17243D]/8">
            <div className="divide-y divide-[#17243D]/10">
              {recordStructureParts.map((item, idx) => (
                <div
                  key={item.part}
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-5 sm:px-6 py-4 transition-colors ${
                    idx % 2 === 0 ? 'bg-[#F7F0E8]' : 'bg-[#DDE5F1]'
                  }`}
                >
                  <div className="sm:col-span-4 flex items-baseline gap-2">
                    <span className="text-xs font-bold text-[#D94F87] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="text-sm font-semibold text-[#17243D]">{item.part}</span>
                  </div>
                  <p className="sm:col-span-8 text-xs sm:text-sm text-[#302B32] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Paper & Ink + What to Send + Mistakes Avoided */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* What to Send + Paper & Ink — Blush Pink (#F2DCE6) */}
          <div className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 p-6 sm:p-7 shadow-md shadow-[#17243D]/8 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                Before You Message
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#17243D]">
                What to Send Us on WhatsApp
              </h3>
            </div>

            <ul className="space-y-2.5 text-sm text-[#302B32]">
              {whatToSendChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#D94F87] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#17243D]/15 text-xs sm:text-sm text-[#302B32] leading-relaxed">
              <strong className="text-[#17243D]">Record Books, Paper &amp; Ink:</strong> We write in
              your college-issued record book or fresh ruled A4 sheets + blank diagram &amp; graph
              sheets—blue or black ink for headings/text and sharp pencil for diagrams and label
              lines.
            </div>
          </div>

          {/* Mistakes Avoided — Powder Blue (#DDE5F1) */}
          <div className="rounded-2xl bg-[#DDE5F1] border border-[#17243D]/15 p-6 sm:p-7 shadow-md shadow-[#17243D]/8 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#17243D] uppercase tracking-wider">
                Quality Check Before Dispatch
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#17243D]">
                Record Mistakes That Cost Marks—And How We Avoid Them
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mistakesAvoided.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#F7F0E8] border border-[#17243D]/15 p-4 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#17243D]">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#D94F87] shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#625966] leading-relaxed">{item.fix}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
