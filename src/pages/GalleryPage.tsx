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
  type GalleryCategory,
} from '../data/galleryData';
import { siteConfig, buildServiceEnquiryUrl } from '../config/siteConfig';
import { ScrollReveal } from '../components/ScrollReveal';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(
    () => galleryItems.filter((item) => matchesGalleryCategory(item, activeCategory)),
    [activeCategory],
  );

  const realPhotoCount = useMemo(
    () => galleryItems.filter((item) => !item.isPlaceholder && item.imageUrl).length,
    [],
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
        title="Work Gallery – Real Practical Records & Diagrams | Record Writing 4YLL"
        description="Browse real Record Writing 4YLL photos across Intermediate MPC & BiPC, Engineering, Pharmacy, MBBS, Nursing, Degree & PG, Anatomy Diagrams, Botany & Zoology, Physics & Chemistry, Assignments, and Projects."
        keywords="Record Writing Samples Hyderabad, Intermediate MPC BiPC Records Gallery, Engineering Pharmacy MBBS Practical Records, Anatomy Botany Zoology Diagrams, Handwritten Assignments"
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0a1730] to-[#071124] border-b border-white/10 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {siteConfig.businessName} · {realPhotoCount} Authentic Business Photos
                </span>
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
                Our Work &amp; Real Records Gallery
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                Every photograph shown here is an authentic {siteConfig.businessName} record or
                diagram photo—never stock imagery. Filter across all 12 categories below, click any
                photo for full-screen zoom, or swipe left/right on mobile.
              </p>
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0d1d3a] border border-pink-400/40 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4 text-pink-400" aria-hidden="true" />
              <span>Latest Photos on {siteConfig.instagramHandle}</span>
            </a>
          </div>

          {/* All 12 Interactive Category Filters */}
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
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    isSelected
                      ? 'bg-[#f6c445] text-[#071124]'
                      : 'bg-[#0d1d3a] text-slate-300 border border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Masonry-Feel Gallery Grid (Light Contrast Canvas) */}
      <section className="py-14 sm:py-16 bg-[#f8fafc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={Math.min(idx * 0.03, 0.2)}>
                <article className="break-inside-avoid group rounded-2xl overflow-hidden bg-white border border-slate-200 hover:border-[#1d4ed8]/45 shadow-sm hover:shadow-md transition-all flex flex-col">
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setZoomLevel(1);
                    }}
                    aria-label={`Open ${item.title} in full-screen lightbox`}
                    className="relative w-full overflow-hidden text-left focus-visible:outline-none bg-[#071124]"
                  >
                    {item.imageUrl && !item.isPlaceholder ? (
                      <EditorialImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-auto max-h-[380px] object-cover group-hover:scale-[1.03] transition-transform duration-200"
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
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#071124]/85 border border-white/20 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#1d4ed8]">
                        {item.category}
                        {!item.isPlaceholder ? ' · Original Photo' : ' · Category Preview'}
                      </p>
                      <h2 className="mt-1 font-display text-lg font-semibold text-[#071124]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxIndex(idx);
                          setZoomLevel(1);
                        }}
                        className="text-xs font-semibold text-slate-600 hover:text-[#071124] transition-colors"
                      >
                        Full-Screen Zoom
                      </button>
                      <a
                        href={buildServiceEnquiryUrl(item.category, 'Gallery Enquiry')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16a34a] hover:text-[#15803d]"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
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
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => {
            setLightboxIndex(null);
            setZoomLevel(1);
          }}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#0d1d3a] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Zoom Controls */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#071124]">
              <div className="text-xs text-slate-300 truncate">
                <span className="text-amber-300 font-semibold">{activeItem.category}</span>
                <span className="mx-2 text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">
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
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-[11px] font-medium text-slate-300 tabular-nums w-10 text-center">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))
                      }
                      disabled={zoomLevel >= 2.5}
                      aria-label="Zoom in"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {zoomLevel > 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        aria-label="Reset zoom"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-amber-300 hover:bg-white/10 transition-colors"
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
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors ml-1"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Swipeable & Zoomable Image Stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative h-[55vh] sm:h-[62vh] w-full bg-[#050c1b] overflow-auto flex items-center justify-center"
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071124]/85 border border-white/20 text-white hover:bg-[#f6c445] hover:text-[#071124] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next gallery item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071124]/85 border border-white/20 text-white hover:bg-[#f6c445] hover:text-[#071124] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption & WhatsApp CTA */}
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0d1d3a]">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">{activeItem.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activeItem.category, 'Request Work Samples')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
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
