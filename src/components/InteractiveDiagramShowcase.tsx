import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  PenTool,
} from 'lucide-react';
import { featuredDiagramPhotos, type DiagramShowcaseGroup } from '../data/galleryData';
import { EditorialImage } from './EditorialImage';
import { buildServiceEnquiryUrl } from '../config/siteConfig';

type DiagramFilterTab = 'all' | DiagramShowcaseGroup;

const diagramTabs: { id: DiagramFilterTab; label: string }[] = [
  { id: 'all', label: 'All Diagrams' },
  { id: 'anatomy', label: 'Anatomy & Medical' },
  { id: 'botany-zoology', label: 'Botany & Zoology' },
  { id: 'engineering', label: 'Engineering & Circuits' },
];

interface InteractiveDiagramShowcaseProps {
  compact?: boolean;
  background?: 'lavender' | 'cream' | 'stone' | 'softblue';
}

export function InteractiveDiagramShowcase({
  compact = false,
  background = 'lavender',
}: InteractiveDiagramShowcaseProps) {
  const [activeTab, setActiveTab] = useState<DiagramFilterTab>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    const list =
      activeTab === 'all'
        ? featuredDiagramPhotos
        : featuredDiagramPhotos.filter((item) => item.diagramGroup === activeTab);
    return compact ? list.slice(0, 8) : list.slice(0, 12);
  }, [activeTab, compact]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeTab]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const sectionBgClass =
    background === 'cream'
      ? 'bg-[#F7F0E8] border-y border-[#17243D]/10'
      : background === 'stone'
        ? 'bg-[#E7E0D5] border-y border-[#17243D]/10'
        : background === 'softblue'
          ? 'bg-[#DDE5F1] border-y border-[#17243D]/10'
          : 'bg-[#E9DFF0] border-y border-[#17243D]/10';

  return (
    <section
      id="diagrams-preview"
      aria-labelledby="diagrams-showcase-heading"
      className={compact ? 'mt-8' : `py-16 sm:py-20 ${sectionBgClass}`}
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
              <PenTool className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Original Hand-Drawn Work · Record Writing 4YLL</span>
            </div>
            <h2
              id="diagrams-showcase-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
            >
              Real Hand-Drawn Academic Diagrams &amp; Record Pages
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
              Browse authentic pencil-drawn Anatomy, Medical Physiology, Botany, Zoology, and
              Engineering diagrams completed by our Hyderabad team—tap any sheet to zoom in and
              inspect our labelling and handwriting quality.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore full {featuredDiagramPhotos.length}+ diagram gallery</span>
            <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter hand-drawn diagrams by subject"
          className="mt-7 flex flex-wrap gap-2"
        >
          {diagramTabs.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#17243D] text-[#F7F0E8] shadow-sm'
                    : 'bg-[#F7F0E8] text-[#17243D] border border-[#17243D]/15 hover:bg-[#F2DCE6] hover:border-[#D94F87]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Real Diagram Photo Grid — Alternating Warm Cream & Blush Pink Cards */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredPhotos.map((photo, idx) => {
            const cardTone =
              compact
                ? 'bg-[#E9DFF0]'
                : idx % 2 === 0
                  ? 'bg-[#F7F0E8]'
                  : 'bg-[#F2DCE6]';
            return (
              <article
                key={photo.id}
                className={`group rounded-2xl overflow-hidden ${cardTone} border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 hover:shadow-lg hover:border-[#D94F87] hover:-translate-y-0.5 transition-all flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Zoom ${photo.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F0E8] text-left"
                >
                  {photo.imageUrl && (
                    <EditorialImage
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#17243D]/85 text-[#F7F0E8] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#D94F87]">{photo.category}</p>
                    <h3 className="mt-1 font-display text-sm sm:text-base font-semibold text-[#17243D] leading-snug">
                      {photo.title}
                    </h3>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#17243D]/15 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs font-medium text-[#625966] hover:text-[#17243D] transition-colors"
                    >
                      Zoom Sheet
                    </button>
                    <a
                      href={buildServiceEnquiryUrl(photo.title, 'Diagrams & Drawings')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#D94F87]" aria-hidden="true" />
                      <span>Order Similar</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA — Blush Pink (#F2DCE6) */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 p-5 sm:p-6 shadow-md shadow-[#17243D]/8">
          <div>
            <p className="text-sm sm:text-base font-semibold text-[#17243D]">
              Need custom labelled pencil diagrams for MBBS, Nursing, BiPC, Botany, Zoology, or
              Engineering?
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#302B32]">
              Send your diagram list on WhatsApp for a quick fixed quote and neat hand-drawn sheets.
            </p>
          </div>
          <a
            href={buildServiceEnquiryUrl('Custom Academic Diagrams & Record Drawings', 'Diagrams & Drawings')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enquire for Diagrams</span>
          </a>
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#17243D]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#F7F0E8] border border-[#C5A46D]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#C5A46D]/25 bg-[#17243D] text-[#F7F0E8]">
              <span className="text-xs font-semibold text-[#C5A46D]">
                {activePhoto.category} · {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close diagram preview"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#F7F0E8]/80 hover:text-[#F7F0E8] hover:bg-white/10"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#E7E0D5] max-h-[70vh] flex items-center justify-center overflow-hidden">
              {activePhoto.imageUrl && (
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              )}
              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length,
                      )
                    }
                    aria-label="Previous diagram"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#17243D]/90 text-[#F7F0E8] hover:bg-[#D94F87] hover:text-[#FFFFFF] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Next diagram"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#17243D]/90 text-[#F7F0E8] hover:bg-[#D94F87] hover:text-[#FFFFFF] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F7F0E8]">
              <div>
                <h4 className="font-display text-lg font-semibold text-[#17243D]">
                  {activePhoto.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#625966]">{activePhoto.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activePhoto.title, 'Diagrams & Drawings')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] whitespace-nowrap shrink-0 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
