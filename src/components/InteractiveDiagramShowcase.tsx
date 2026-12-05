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
  background?: 'softblue' | 'cream' | 'white';
}

export function InteractiveDiagramShowcase({
  compact = false,
  background = 'softblue',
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
      ? 'bg-[#FFF6E8] border-y border-[#F5EBDD]'
      : background === 'white'
        ? 'bg-[#FFFFFF] border-y border-[#142B52]/10'
        : 'bg-[#EAF1FA] border-y border-[#142B52]/10';

  return (
    <section
      id="diagrams-preview"
      aria-labelledby="diagrams-showcase-heading"
      className={compact ? 'mt-8' : `py-16 sm:py-20 ${sectionBgClass}`}
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D5A642]">
              <PenTool className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Original Hand-Drawn Work · Record Writing 4YLL</span>
            </div>
            <h2
              id="diagrams-showcase-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#142B52] tracking-tight"
            >
              Real Hand-Drawn Academic Diagrams &amp; Record Pages
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
              Browse authentic pencil-drawn Anatomy, Medical Physiology, Botany, Zoology, and
              Engineering diagrams completed by our Hyderabad team—tap any sheet to zoom in and
              inspect our labelling and handwriting quality.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore full {featuredDiagramPhotos.length}+ diagram gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
                    ? 'bg-[#142B52] text-[#FFFFFF] shadow-sm'
                    : 'bg-[#FFF6E8] text-[#142B52] border border-[#F5EBDD] hover:border-[#D5A642]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Real Diagram Photo Grid */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredPhotos.map((photo, idx) => (
            <article
              key={photo.id}
              className="group rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#142B52]/10 shadow-sm hover:shadow-md hover:border-[#D5A642] transition-all flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Zoom ${photo.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF6E8] text-left"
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
                  className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#142B52]/85 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-[#D5A642]">{photo.category}</p>
                  <h3 className="mt-1 font-display text-sm sm:text-base font-semibold text-[#142B52] leading-snug">
                    {photo.title}
                  </h3>
                </div>
                <div className="mt-3 pt-3 border-t border-[#142B52]/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="text-xs font-medium text-[#667085] hover:text-[#142B52] transition-colors"
                  >
                    Zoom Sheet
                  </button>
                  <a
                    href={buildServiceEnquiryUrl(photo.title, 'Diagrams & Drawings')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#D5A642]" aria-hidden="true" />
                    <span>Order Similar</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FFFFFF] border border-[#142B52]/10 p-5 sm:p-6 shadow-sm">
          <div>
            <p className="text-sm sm:text-base font-semibold text-[#142B52]">
              Need custom labelled pencil diagrams for MBBS, Nursing, BiPC, Botany, Zoology, or
              Engineering?
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#667085]">
              Send your diagram list on WhatsApp for a quick fixed quote and neat hand-drawn sheets.
            </p>
          </div>
          <a
            href={buildServiceEnquiryUrl('Custom Academic Diagrams & Record Drawings', 'Diagrams & Drawings')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors whitespace-nowrap shrink-0"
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
          className="fixed inset-0 z-50 bg-[#142B52]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#FFFFFF] border border-[#142B52]/20 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#142B52]/10 bg-[#142B52] text-[#FFFFFF]">
              <span className="text-xs font-semibold text-[#D5A642]">
                {activePhoto.category} · {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close diagram preview"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#FFFFFF]/80 hover:text-[#FFFFFF] hover:bg-white/10"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#FFF6E8] max-h-[70vh] flex items-center justify-center overflow-hidden">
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142B52]/90 text-[#FFFFFF] hover:bg-[#D5A642] hover:text-[#142B52] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Next diagram"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142B52]/90 text-[#FFFFFF] hover:bg-[#D5A642] hover:text-[#142B52] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFFFF]">
              <div>
                <h4 className="font-display text-lg font-semibold text-[#142B52]">
                  {activePhoto.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#667085]">{activePhoto.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activePhoto.title, 'Diagrams & Drawings')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] whitespace-nowrap shrink-0"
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
