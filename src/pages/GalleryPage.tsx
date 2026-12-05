import { useState, useEffect, useMemo, useRef, type TouchEvent } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MessageCircle,
  Instagram,
  Camera,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { GalleryBlueprintSvg } from '../components/GalleryBlueprintSvg';
import {
  galleryCategories,
  galleryItems,
  matchesGalleryCategory,
  realPhotoCount,
  type GalleryCategory,
} from '../data/galleryData';
import { siteConfig, buildServiceEnquiryUrl } from '../config/siteConfig';
import { ScrollReveal } from '../components/ScrollReveal';

/**
 * Work & Diagram Gallery styled per official specification:
 * Pure White (#FFFFFF) background, clean image grid, Warm Cream (#FFF6E8) category filters,
 * and Deep Navy (#142B52) active filter buttons.
 */
export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(
    () => galleryItems.filter((item) => matchesGalleryCategory(item, activeCategory)),
    [activeCategory],
  );

  const goPrev = () => {
    setZoomLevel(1);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  };

  const goNext = () => {
    setZoomLevel(1);
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setZoomLevel(1);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))));
      } else if (e.key === '-') {
        setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || zoomLevel > 1) return;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (endX === null) return;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 48 && filteredItems.length > 1) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <SeoHead
        title="Work & Diagram Gallery – Real Practical Records & Hand-Drawn Diagrams | Record Writing 4YLL"
        description="Browse real Record Writing 4YLL photos across Anatomy Diagrams, Botany & Zoology, Intermediate MPC & BiPC, Engineering, MBBS, Pharmacy, Nursing, Degree & PG, Assignments, and Projects."
        keywords="Record Writing Samples Hyderabad, Anatomy Diagrams Hyderabad, Botany Zoology Diagrams, Intermediate MPC BiPC Records Gallery, Engineering Pharmacy MBBS Practical Records, Handwritten Assignments"
      />

      {/* Page Header & Category Filter Strip — Pure White (#FFFFFF) */}
      <section className="bg-[#FFFFFF] border-b border-[#142B52]/10 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D5A642]">
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {siteConfig.businessName} · {realPhotoCount} Authentic Records &amp; Diagram Photos
                </span>
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#142B52] tracking-tight">
                Real Practical Records &amp; Hand-Drawn Diagrams Gallery
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#667085] leading-relaxed">
                Every photograph shown here is authentic {siteConfig.businessName} work—including
                Anatomy, Medical Physiology, Botany, Zoology, Intermediate, and Engineering records
                and diagrams. Click any image for full-screen zoom or swipe on mobile.
              </p>
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#142B52] text-[#FFFFFF] text-sm font-semibold hover:bg-[#244A7C] transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
              <span>Latest Photos on {siteConfig.instagramHandle}</span>
            </a>
          </div>

          {/* Warm Cream Category Filters with Deep Navy Active State */}
          <div
            role="tablist"
            aria-label="Filter gallery by academic category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {galleryCategories.map((category) => {
              const isSelected = activeCategory === category;
              const count = galleryItems.filter((item) =>
                matchesGalleryCategory(item, category),
              ).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                    setZoomLevel(1);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums border ${
                    isSelected
                      ? 'bg-[#142B52] text-[#FFFFFF] border-[#142B52] shadow-sm'
                      : 'bg-[#FFF6E8] text-[#142B52] border-[#F5EBDD] hover:border-[#D5A642]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Image Grid — Pure White (#FFFFFF) */}
      <section className="py-12 sm:py-16 bg-[#FFFFFF] text-[#202938]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={Math.min(idx * 0.025, 0.18)}>
                <article className="break-inside-avoid group rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#142B52]/12 hover:border-[#D5A642] shadow-sm hover:shadow-md transition-all flex flex-col">
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setZoomLevel(1);
                    }}
                    aria-label={`Open ${item.title} in full-screen lightbox`}
                    className="relative w-full overflow-hidden text-left focus-visible:outline-none bg-[#FFF6E8]"
                  >
                    {item.imageUrl && !item.isPlaceholder ? (
                      <EditorialImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-auto max-h-[400px] object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    ) : (
                      <div className="aspect-[4/3] w-full group-hover:scale-[1.02] transition-transform duration-200">
                        <GalleryBlueprintSvg
                          variant={item.blueprintVariant}
                          category={item.category}
                        />
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#142B52]/85 text-[#FFFFFF] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#D5A642]">
                        {item.category}
                        {!item.isPlaceholder ? ' · Original Photo' : ' · Category Preview'}
                      </p>
                      <h2 className="mt-1 font-display text-lg font-semibold text-[#142B52]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#667085] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#142B52]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxIndex(idx);
                          setZoomLevel(1);
                        }}
                        className="text-xs font-semibold text-[#667085] hover:text-[#142B52] transition-colors"
                      >
                        Full-Screen Zoom
                      </button>
                      <a
                        href={buildServiceEnquiryUrl(item.title, 'Gallery Enquiry')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#D5A642]" aria-hidden="true" />
                        <span>Enquire Similar Work</span>
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox with Zoom & Mobile Swipe */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#142B52]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => {
            setLightboxIndex(null);
            setZoomLevel(1);
          }}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#FFFFFF] border border-[#142B52]/20 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Zoom Controls */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/15 bg-[#142B52] text-[#FFFFFF]">
              <div className="text-xs truncate">
                <span className="text-[#D5A642] font-semibold">{activeItem.category}</span>
                <span className="mx-2 text-white/35" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums text-[#EAF1FA]">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {activeItem.imageUrl && !activeItem.isPlaceholder && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))
                      }
                      disabled={zoomLevel <= 1}
                      aria-label="Zoom out"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#EAF1FA] hover:bg-white/10 disabled:opacity-40 transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-[11px] font-medium text-[#EAF1FA] tabular-nums w-10 text-center">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))
                      }
                      disabled={zoomLevel >= 2.5}
                      aria-label="Zoom in"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#EAF1FA] hover:bg-white/10 disabled:opacity-40 transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {zoomLevel > 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        aria-label="Reset zoom"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#D5A642] hover:bg-white/10 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    setZoomLevel(1);
                  }}
                  aria-label="Close lightbox preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#EAF1FA] hover:text-white hover:bg-white/10 transition-colors ml-1"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Swipeable & Zoomable Image Stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative h-[55vh] sm:h-[62vh] w-full bg-[#FFF6E8] overflow-auto flex items-center justify-center"
            >
              {activeItem.imageUrl && !activeItem.isPlaceholder ? (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  style={{
                    transform: `scale(${zoomLevel})`,
                    transformOrigin: 'center center',
                  }}
                  className="max-h-full max-w-full object-contain transition-transform duration-200 select-none"
                />
              ) : (
                <div className="w-full h-full max-w-2xl flex items-center justify-center p-4">
                  <GalleryBlueprintSvg
                    variant={activeItem.blueprintVariant}
                    category={activeItem.category}
                  />
                </div>
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous gallery item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142B52]/90 text-[#FFFFFF] hover:bg-[#D5A642] hover:text-[#142B52] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next gallery item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#142B52]/90 text-[#FFFFFF] hover:bg-[#D5A642] hover:text-[#142B52] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption & WhatsApp CTA */}
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFFFF]">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#142B52]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#667085]">{activeItem.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activeItem.title, 'Request Work Samples')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
