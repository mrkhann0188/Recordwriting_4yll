import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { buildServiceEnquiryUrl } from '../config/siteConfig';

interface DiagramPreviewItem {
  id: string;
  tabLabel: string;
  subjectLabel: string;
  title: string;
  description: string;
  labels: string[];
}

const diagramItems: DiagramPreviewItem[] = [
  {
    id: 'botany',
    tabLabel: 'Botany & Biology',
    subjectLabel: 'BiPC / B.Sc Life Sciences',
    title: 'Plant Cell & Tissue Cross-Section Diagram',
    description:
      'Clean pencil shading, neat double-walled borders, and horizontally aligned right-side labels suitable for Intermediate BiPC and Degree practical records.',
    labels: ['Cell Wall', 'Nucleus', 'Chloroplast', 'Vacuole', 'Cytoplasm'],
  },
  {
    id: 'anatomy',
    tabLabel: 'Anatomy',
    subjectLabel: 'MBBS / Nursing / Pharmacy',
    title: 'Longitudinal Section & Organ Anatomy',
    description:
      'Proportionately sketched anatomical structures with crisp pointer lines and legible clinical labelling for medical and paramedical records.',
    labels: ['Cortex', 'Medulla', 'Renal Artery', 'Renal Pelvis', 'Ureter'],
  },
  {
    id: 'physics',
    tabLabel: 'Physics',
    subjectLabel: 'Intermediate MPC / Engineering',
    title: 'Ray Optics, Prism Dispersion & Circuit Schematics',
    description:
      'Ruler-drawn optical ray paths, angle markings, and clean electrical circuit diagrams paired with observation tables and graph plotting.',
    labels: ['Incident Ray', 'Glass Prism', 'Refracted Ray', 'Angle of Deviation', 'Emergent Spectrum'],
  },
  {
    id: 'chemistry',
    tabLabel: 'Chemistry',
    subjectLabel: 'MPC / BiPC / Pharmacy',
    title: 'Laboratory Apparatus & Titration / Chromatography Setup',
    description:
      'Accurate apparatus drawings for burette titration assemblies, distillation units, and paper chromatography setups.',
    labels: ['Glass Chamber', 'Solvent Front', 'Separated Band', 'Pencil Baseline', 'Mobile Phase'],
  },
  {
    id: 'engineering',
    tabLabel: 'Engineering Drawing',
    subjectLabel: 'B.Tech / Diploma',
    title: 'Orthographic Projections & Technical Schematics',
    description:
      'Clean reference lines (XY), front/top/side projection views, dimensioning arrows, and block diagrams drawn neatly to scale.',
    labels: ['XY Reference Line', 'Front View', 'Top View', 'Left View', 'Hidden Edge'],
  },
];

export function InteractiveDiagramShowcase() {
  const [activeId, setActiveId] = useState<string>(diagramItems[0].id);
  const current = diagramItems.find((item) => item.id === activeId) || diagramItems[0];

  return (
    <section
      id="diagrams-preview"
      aria-labelledby="diagrams-showcase-heading"
      className="py-16 sm:py-20 bg-[#071124]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-300">
              Drawn &amp; Written by Hand in Hyderabad
            </p>
            <h2
              id="diagrams-showcase-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
            >
              Practical Diagrams &amp; Labelled Academic Illustrations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore the diagram styles we prepare for practical records and assignments. Click a
              subject tab below to preview our structured layout approach.
            </p>
          </div>
          <Link
            to="/services#diagrams-drawings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0"
          >
            <span>See all diagram services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive Subject Tabs */}
        <div
          role="tablist"
          aria-label="Preview diagram subjects"
          className="mt-8 flex flex-wrap gap-2"
        >
          {diagramItems.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#f6c445] text-[#071124] font-semibold'
                    : 'bg-[#0d1d3a] text-slate-300 border border-white/10 hover:text-white'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Preview Stage */}
        <div className="mt-6 rounded-2xl bg-[#0d1d3a] border border-white/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Vector Drafting Board Canvas */}
          <div className="lg:col-span-7 rounded-xl bg-[#071124] border border-white/10 p-5 sm:p-6">
            <div className="flex items-center justify-between text-[11px] text-slate-400 pb-3 border-b border-white/10">
              <span className="text-amber-300 font-medium">{current.subjectLabel}</span>
              <span>Illustrative Schematic Preview</span>
            </div>

            <div className="py-6 flex items-center justify-center">
              <svg
                viewBox="0 0 380 200"
                className="w-full max-w-md h-auto"
                fill="none"
                role="img"
                aria-label={`${current.title} schematic illustration`}
              >
                {current.id === 'botany' && (
                  <>
                    <polygon
                      points="75,35 175,35 210,100 175,165 75,165 40,100"
                      stroke="#f6c445"
                      strokeWidth="2"
                    />
                    <polygon
                      points="82,45 168,45 198,100 168,155 82,155 52,100"
                      stroke="#cbd5e1"
                      strokeWidth="1.2"
                      strokeDasharray="4 3"
                    />
                    <ellipse cx="115" cy="95" rx="34" ry="24" stroke="#94a3b8" strokeWidth="1.4" />
                    <circle cx="158" cy="76" r="14" stroke="#f6c445" strokeWidth="1.6" />
                    <circle cx="158" cy="76" r="4" fill="#f6c445" />
                    <ellipse cx="145" cy="128" rx="14" ry="7" stroke="#f6c445" strokeOpacity="0.8" />
                    <ellipse cx="95" cy="134" rx="12" ry="6" stroke="#f6c445" strokeOpacity="0.8" />
                    {/* Pointer lines */}
                    <line x1="175" y1="35" x2="255" y2="35" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="172" y1="76" x2="255" y2="76" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="159" y1="128" x2="255" y2="116" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="145" y1="100" x2="255" y2="152" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <text x="262" y="39" fill="#e2e8f0" fontSize="11">Cell Wall</text>
                    <text x="262" y="80" fill="#e2e8f0" fontSize="11">Nucleus</text>
                    <text x="262" y="120" fill="#e2e8f0" fontSize="11">Chloroplast</text>
                    <text x="262" y="156" fill="#e2e8f0" fontSize="11">Vacuole</text>
                  </>
                )}

                {current.id === 'anatomy' && (
                  <>
                    <path
                      d="M120,30 C65,30 45,75 48,108 C52,148 80,172 125,170 C158,168 176,144 172,118 C168,106 155,104 155,95 C155,86 168,84 172,68 C176,46 154,30 120,30 Z"
                      stroke="#f6c445"
                      strokeWidth="2"
                    />
                    <path
                      d="M118,46 C82,46 66,78 68,104 C70,134 90,152 122,150"
                      stroke="#cbd5e1"
                      strokeWidth="1.2"
                      strokeDasharray="4 3"
                    />
                    <path d="M162,92 L222,82" stroke="#f6c445" strokeWidth="2.5" />
                    <path d="M162,102 L222,110" stroke="#94a3b8" strokeWidth="2.5" />
                    <path d="M158,112 C178,125 186,154 188,184" stroke="#f6c445" strokeWidth="2" />
                    <line x1="138" y1="38" x2="255" y2="38" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="115" y1="74" x2="255" y2="74" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="205" y1="108" x2="255" y2="112" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="184" y1="158" x2="255" y2="158" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <text x="262" y="42" fill="#e2e8f0" fontSize="11">Cortex</text>
                    <text x="262" y="78" fill="#e2e8f0" fontSize="11">Medulla</text>
                    <text x="262" y="116" fill="#e2e8f0" fontSize="11">Renal Vessels</text>
                    <text x="262" y="162" fill="#e2e8f0" fontSize="11">Ureter</text>
                  </>
                )}

                {current.id === 'physics' && (
                  <>
                    <polygon points="155,34 90,156 220,156" stroke="#f6c445" strokeWidth="2" />
                    <line x1="25" y1="126" x2="116" y2="104" stroke="#e2e8f0" strokeWidth="2" />
                    <line x1="116" y1="104" x2="191" y2="96" stroke="#f6c445" strokeWidth="1.6" />
                    <line x1="116" y1="104" x2="196" y2="112" stroke="#94a3b8" strokeWidth="1.6" />
                    <line x1="191" y1="96" x2="270" y2="78" stroke="#f87171" strokeWidth="1.8" />
                    <line x1="194" y1="104" x2="270" y2="108" stroke="#f6c445" strokeWidth="1.8" />
                    <line x1="196" y1="112" x2="270" y2="138" stroke="#60a5fa" strokeWidth="1.8" />
                    <text x="22" y="144" fill="#cbd5e1" fontSize="11">Incident Ray</text>
                    <text x="128" y="176" fill="#f6c445" fontSize="11">Glass Prism</text>
                    <text x="278" y="82" fill="#e2e8f0" fontSize="11">Red</text>
                    <text x="278" y="112" fill="#e2e8f0" fontSize="11">Spectrum</text>
                    <text x="278" y="142" fill="#e2e8f0" fontSize="11">Violet</text>
                  </>
                )}

                {current.id === 'chemistry' && (
                  <>
                    <rect x="85" y="28" width="110" height="144" rx="6" stroke="#cbd5e1" strokeWidth="1.6" />
                    <line x1="76" y1="28" x2="204" y2="28" stroke="#f6c445" strokeWidth="2.5" />
                    <rect x="122" y="38" width="36" height="114" stroke="#f6c445" strokeWidth="1.4" />
                    <line x1="86" y1="146" x2="194" y2="146" stroke="#60a5fa" strokeWidth="1.6" />
                    <line x1="122" y1="132" x2="158" y2="132" stroke="#cbd5e1" strokeDasharray="3 2" />
                    <circle cx="140" cy="105" r="5" fill="#f6c445" />
                    <circle cx="140" cy="78" r="5" fill="#38bdf8" />
                    <line x1="158" y1="54" x2="245" y2="54" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="146" y1="78" x2="245" y2="86" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="158" y1="132" x2="245" y2="124" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <line x1="194" y1="152" x2="245" y2="156" stroke="#cbd5e1" strokeOpacity="0.6" />
                    <text x="252" y="58" fill="#e2e8f0" fontSize="11">Solvent Front</text>
                    <text x="252" y="90" fill="#e2e8f0" fontSize="11">Separated Spot</text>
                    <text x="252" y="128" fill="#e2e8f0" fontSize="11">Pencil Baseline</text>
                    <text x="252" y="160" fill="#e2e8f0" fontSize="11">Solvent Phase</text>
                  </>
                )}

                {current.id === 'engineering' && (
                  <>
                    <line x1="30" y1="104" x2="350" y2="104" stroke="#f6c445" strokeWidth="1.4" />
                    <text x="18" y="108" fill="#f6c445" fontSize="11">X</text>
                    <text x="356" y="108" fill="#f6c445" fontSize="11">Y</text>
                    {/* Front View */}
                    <rect x="65" y="34" width="90" height="54" stroke="#e2e8f0" strokeWidth="1.8" />
                    <line x1="95" y1="34" x2="95" y2="88" stroke="#f6c445" strokeDasharray="4 3" />
                    <text x="78" y="25" fill="#cbd5e1" fontSize="10">FRONT VIEW</text>
                    {/* Left View */}
                    <rect x="200" y="34" width="70" height="54" stroke="#e2e8f0" strokeWidth="1.8" />
                    <line x1="200" y1="60" x2="270" y2="60" stroke="#94a3b8" strokeDasharray="4 3" />
                    <text x="206" y="25" fill="#cbd5e1" fontSize="10">SIDE VIEW</text>
                    {/* Top View */}
                    <rect x="65" y="120" width="90" height="48" stroke="#e2e8f0" strokeWidth="1.8" />
                    <circle cx="110" cy="144" r="12" stroke="#f6c445" strokeWidth="1.4" />
                    <text x="82" y="184" fill="#cbd5e1" fontSize="10">TOP VIEW</text>
                    {/* Projection guides */}
                    <line x1="65" y1="88" x2="65" y2="120" stroke="#cbd5e1" strokeOpacity="0.3" />
                    <line x1="155" y1="88" x2="155" y2="120" stroke="#cbd5e1" strokeOpacity="0.3" />
                  </>
                )}
              </svg>
            </div>
          </div>

          {/* Right Description & Labels */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-medium text-amber-300">{current.tabLabel} Diagrams</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                {current.title}
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">{current.description}</p>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-xs font-medium text-slate-400">Typical Labelling Elements</p>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                {current.labels.join(' · ')}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={buildServiceEnquiryUrl(`${current.tabLabel} Diagrams`, 'Diagrams & Drawings')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire for {current.tabLabel}</span>
              </a>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 px-2 py-2"
              >
                <span>Open Work Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
