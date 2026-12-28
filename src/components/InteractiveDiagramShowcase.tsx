import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { featuredDiagramPhotos, type DiagramShowcaseGroup } from '../data/galleryData';
import { EditorialImage } from './EditorialImage';
import { buildServiceEnquiryUrl } from '../config/siteConfig';
import { useEstimateModal } from '../context/EstimateModalContext';

type DiagramFilterTab = 'all' | DiagramShowcaseGroup;

const diagramTabs: { id: DiagramFilterTab; label: string }[] = [
  { id: 'all', label: 'All Diagrams' },
  { id: 'anatomy', label: 'Anatomy & Medical' },
  { id: 'botany-zoology', label: 'Botany & Zoology' },
  { id: 'engineering', label: 'Engineering & Circuits' },
];

interface InteractiveDiagramShowcaseProps {
  compact?: boolean;
  background?: 'lavender' | 'ivory' | 'sage' | 'powder' | 'champagne';
}

const bgClasses: Record<NonNullable<InteractiveDiagramShowcaseProps['background']>, string> = {
  lavender: 'bg-[#F1F5F9]',
  ivory: 'bg-[#F4F7FB]',
  sage: 'bg-[#EAF6F5]',
  powder: 'bg-[#EEF4FA]',
  champagne: 'bg-[#F8F5EE]',
};

export function InteractiveDiagramShowcase({
  compact = false,
  background = 'lavender',
}: InteractiveDiagramShowcaseProps) {
  const [activeTab, setActiveTab] = useState<DiagramFilterTab>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { openEstimateModal } = useEstimateModal();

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
  const sectionBgClass = bgClasses[background];

  return (
    <section
      id="diagrams-preview"
      aria-labelledby="diagrams-showcase-heading"
      className={
        compact
          ? 'mt-8'
          : `py-16 sm:py-20 ${sectionBgClass} text-[#0F172A] border-y border-[#0B1B34]/10`
      }
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0B1B34]/12 pb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
              Original Hand-Drawn Work · Record Writing 4YLL
            </p>
            <h2
              id="diagrams-showcase-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
            >
              Real Hand-Drawn Academic Diagrams &amp; Record Pages
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Browse authentic pencil-drawn Anatomy, Medical Physiology, Botany, Zoology, and
              Engineering diagrams completed by our Hyderabad team—tap any sheet to zoom in and
              inspect our labelling and handwriting quality.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#0B1B34] hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Full {featuredDiagramPhotos.length}+ Diagram Gallery</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter hand-drawn diagrams by subject"
          className="mt-6 flex flex-wrap gap-2"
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
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B1B34] text-[#F4F7FB] border-[#0B1B34] shadow-sm'
                    : 'bg-[#F4F7FB] text-[#0F172A] border-[#0B1B34]/15 hover:border-[#D4AF37] hover:bg-[#EAF6F5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Real Diagram Photo Grid */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredPhotos.map((photo, idx) => {
            const cardTint =
              idx % 3 === 0
                ? 'bg-[#F8F5EE]'
                : idx % 3 === 1
                  ? 'bg-[#EAF6F5]'
                  : 'bg-[#EEF4FA]';
            return (
              <article
                key={photo.id}
                className={`group rounded-2xl overflow-hidden ${cardTint} border border-[#0B1B34]/15 shadow-sm hover:shadow-md hover:border-[#D4AF37] transition-all flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Zoom ${photo.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F7FB] border-b border-[#0B1B34]/10 text-left cursor-pointer"
                >
                  {photo.imageUrl && (
                    <EditorialImage
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0B1B34]/85 text-[#F4F7FB] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0D9488]">
                      {photo.category}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-[#0B1B34] leading-snug">
                      {photo.title}
                    </h3>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#0B1B34]/10 flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="font-semibold text-[#475569] hover:text-[#0B1B34] transition-colors cursor-pointer"
                    >
                      Zoom Sheet
                    </button>
                    <a
                      href={buildServiceEnquiryUrl(photo.title, 'Diagrams & Drawings')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B1B34] hover:text-[#0D9488] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 rounded-2xl flex flex-wrap items-center justify-between gap-4 bg-[#0B1B34] text-[#F4F7FB] border border-[#D4AF37]/45 p-6 shadow-md">
          <div>
            <p className="text-sm sm:text-base font-semibold text-[#F4F7FB]">
              Need custom labelled pencil diagrams for MBBS, Nursing, BiPC, Botany, Zoology, or
              Engineering?
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#EEF4FA]">
              Request a custom quotation by sharing your diagram list on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openEstimateModal({
                serviceType: 'Other service',
                subject: 'Custom Academic Diagrams',
              })
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] border border-[#D4AF37]/45 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Request a Quotation</span>
          </button>
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0B1B34]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#F4F7FB] border border-[#D4AF37]/50 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#0B1B34]/10 bg-[#0B1B34] text-[#F4F7FB]">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#D4AF37]">
                {activePhoto.category} · {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close diagram preview"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#EEF4FA] hover:text-[#F4F7FB] hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#F8F5EE] max-h-[70vh] flex items-center justify-center overflow-hidden">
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-[#F4F7FB] hover:bg-[#0D9488] border border-[#D4AF37]/40 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Next diagram"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-[#F4F7FB] hover:bg-[#0D9488] border border-[#D4AF37]/40 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F4F7FB] border-t border-[#0B1B34]/10">
              <div>
                <h4 className="font-display text-lg font-bold text-[#0B1B34]">
                  {activePhoto.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#475569]">{activePhoto.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activePhoto.title, 'Diagrams & Drawings')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
