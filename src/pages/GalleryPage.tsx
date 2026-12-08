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

const galleryCardPalette = [
  'bg-[#F2DCE6]',
  'bg-[#DDE5F1]',
  'bg-[#E9DFF0]',
];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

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

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomLevel(1);
  };

  // Lock background scroll & enable keyboard controls when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null || zoomLevel > 1) return;
    const endX = e.changedTouches[0]?.clientX ?? null;
    const endY = e.changedTouches[0]?.clientY ?? null;
    if (endX === null || endY === null) return;

    const deltaX = endX - touchStartX.current;
    const deltaY = endY - touchStartY.current;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) && filteredItems.length > 1) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const toggleTapZoom = () => {
    setZoomLevel((z) => (z > 1 ? 1 : 2));
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const galleryJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'Record Writing 4YLL Practical Records & Hand-Drawn Diagrams Gallery',
      description:
        '36 authentic photographs of handwritten practical record books, MBBS anatomy diagrams, Botany & Zoology drawings, and Engineering lab records created in Hyderabad.',
      creator: {
        '@type': 'Organization',
        name: siteConfig.businessName,
      },
    }),
    [],
  );

  return (
    <>
      <SeoHead
        title="Work & Diagram Gallery – 36 Real Practical Records & Diagrams | Record Writing 4YLL"
        description="View 36 real Record Writing 4YLL photographs across MBBS Anatomy diagrams, Botany & Zoology sheets, Intermediate MPC & BiPC records, Engineering lab manuals, and Pharmacy/Nursing formats."
        keywords="Record Writing Samples Hyderabad, MBBS Diagrams, Intermediate BiPC Record Writing, MPC Practical Records, Engineering Record Writing, Botany Zoology Diagrams, Practical Records Gallery Hyderabad"
        jsonLd={galleryJsonLd}
      />

      {/* Page Header — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-12 sm:py-16 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {siteConfig.businessName} · {realPhotoCount} Authentic Records &amp; Diagram Photos
                </span>
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F0E8] tracking-tight">
                Real Practical Records &amp;{' '}
                <span className="text-[#F2DCE6]">Hand-Drawn Diagrams</span> Gallery
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#DDE5F1] leading-relaxed">
                Explore all 12 practical record photographs and 24 hand-drawn Anatomy, Medical
                Physiology, Botany, Zoology, and Engineering diagram photos prepared by our
                Hyderabad team. Tap any image for full-screen zoom or swipe across photos on mobile.
              </p>
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-md transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Latest Photos on {siteConfig.instagramHandle}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Category Filter Strip — Soft Lavender (#E9DFF0) */}
      <section className="bg-[#E9DFF0] border-b border-[#17243D]/12 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter gallery by academic category"
            className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap -mx-1 px-1"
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
                  className={`px-3.5 py-2.5 min-h-[40px] rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums border ${
                    isSelected
                      ? 'bg-[#17243D] text-[#F7F0E8] border-[#17243D] shadow-sm'
                      : 'bg-[#F7F0E8] text-[#17243D] border-[#17243D]/15 hover:border-[#C5A46D] hover:bg-[#F2DCE6]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-[#625966] sm:hidden">
            Swipe categories horizontally · Showing {filteredItems.length} item
            {filteredItems.length === 1 ? '' : 's'}
          </p>
        </div>
      </section>

      {/* Responsive Image Grid — Warm Cream (#F7F0E8) with Coloured Cards */}
      <section className="py-12 sm:py-16 bg-[#F7F0E8] text-[#302B32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={Math.min(idx * 0.02, 0.14)}>
                <article
                  className={`h-full group rounded-2xl overflow-hidden ${galleryCardPalette[idx % galleryCardPalette.length]} border border-[#17243D]/15 hover:border-[#C5A46D] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setZoomLevel(1);
                    }}
                    aria-label={`Open ${item.title} in full-screen lightbox`}
                    className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none bg-[#17243D]"
                  >
                    {item.imageUrl && !item.isPlaceholder ? (
                      <EditorialImage
                        src={item.imageUrl}
                        alt={`${item.title} – Record Writing 4YLL Hyderabad`}
                        priority={idx < 3}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    ) : (
                      <div className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200">
                        <GalleryBlueprintSvg
                          variant={item.blueprintVariant}
                          category={item.category}
                        />
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#17243D]/90 text-[#F7F0E8] border border-[#C5A46D]/50 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#D94F87]">
                        {item.category}
                        {!item.isPlaceholder ? ' · Original Photo' : ' · Category Preview'}
                      </p>
                      <h2 className="mt-1 font-display text-lg font-semibold text-[#17243D] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#302B32] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#17243D]/12 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxIndex(idx);
                          setZoomLevel(1);
                        }}
                        className="text-xs font-semibold text-[#17243D] hover:text-[#D94F87] py-1 transition-colors"
                      >
                        Full-Screen View
                      </button>
                      <a
                        href={buildServiceEnquiryUrl(item.title, 'Gallery Enquiry')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D94F87] text-[#FFFFFF] text-xs font-semibold hover:bg-[#BE3B72] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enquire Similar</span>
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox with Double-Tap Zoom, Keyboard Nav & Mobile Swipe */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#17243D]/92 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl max-h-[94vh] flex flex-col rounded-2xl bg-[#F7F0E8] border border-[#C5A46D]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Zoom & Close Controls */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#C5A46D]/25 bg-[#17243D] text-[#F7F0E8] shrink-0">
              <div className="text-xs truncate">
                <span className="text-[#C5A46D] font-semibold">{activeItem.category}</span>
                <span className="mx-2 text-[#F7F0E8]/35" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums text-[#DDE5F1]">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {activeItem.imageUrl && !activeItem.isPlaceholder && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))
                      }
                      disabled={zoomLevel <= 1}
                      aria-label="Zoom out"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#DDE5F1] hover:bg-white/10 disabled:opacity-40 transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-[11px] font-medium text-[#DDE5F1] tabular-nums w-10 text-center">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))
                      }
                      disabled={zoomLevel >= 2.5}
                      aria-label="Zoom in"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#DDE5F1] hover:bg-white/10 disabled:opacity-40 transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {zoomLevel > 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        aria-label="Reset zoom"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#C5A46D] hover:bg-white/10 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </>
                )}

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#DDE5F1] hover:text-white hover:bg-white/10 transition-colors ml-1"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Swipeable & Zoomable Image Stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex-1 min-h-[48vh] max-h-[64vh] w-full bg-[#E9DFF0] overflow-auto flex items-center justify-center"
            >
              {activeItem.imageUrl && !activeItem.isPlaceholder ? (
                <img
                  src={activeItem.imageUrl}
                  alt={`${activeItem.title} – Record Writing 4YLL`}
                  referrerPolicy="no-referrer"
                  onClick={toggleTapZoom}
                  title="Click or tap image to toggle zoom"
                  style={{
                    transform: `scale(${zoomLevel})`,
                    transformOrigin: 'center center',
                  }}
                  className="max-h-full max-w-full object-contain transition-transform duration-200 select-none cursor-zoom-in"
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
                    className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#17243D]/90 text-[#F7F0E8] hover:bg-[#D94F87] hover:text-[#FFFFFF] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next gallery item"
                    className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#17243D]/90 text-[#F7F0E8] hover:bg-[#D94F87] hover:text-[#FFFFFF] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption & WhatsApp CTA */}
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F7F0E8] border-t border-[#17243D]/15 shrink-0">
              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-xl font-semibold text-[#17243D]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#625966] leading-relaxed">
                  {activeItem.description}
                </p>
                <p className="mt-1 text-[11px] text-[#17243D] sm:hidden">
                  Swipe left or right for more photos · Tap image to zoom
                </p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activeItem.title, 'Request Work Samples')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-sm transition-colors whitespace-nowrap shrink-0"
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
