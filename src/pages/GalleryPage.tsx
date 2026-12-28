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

// Contrast cleanly against the Soft Lavender (#F1F5F9) gallery background
const galleryCardTints = [
  'bg-[#EAF6F5] border-[#0D9488]/20',
  'bg-[#EEF4FA] border-[#0B1B34]/15',
  'bg-[#F8F5EE] border-[#0B1B34]/15',
  'bg-[#F4F7FB] border-[#D4AF37]/45',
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

      {/* Page Header */}
      <section className="bg-[#0B1B34] text-[#F4F7FB] py-12 sm:py-16 border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>
                  {siteConfig.businessName} · {realPhotoCount} Authentic Photos
                </span>
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#F4F7FB]">
                Real Practical Records &amp;{' '}
                <span className="italic font-semibold text-[#D4AF37]">Hand-Drawn Diagrams</span>{' '}
                Gallery
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#EEF4FA] leading-relaxed">
                Explore all 12 practical record photographs and 24 hand-drawn Anatomy, Medical
                Physiology, Botany, Zoology, and Engineering diagram photos prepared by our
                Hyderabad team. Tap any image for full-screen zoom or swipe across photos on mobile.
              </p>
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F4F7FB]/10 border border-[#D4AF37]/45 hover:border-[#D4AF37] text-[#F4F7FB] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{siteConfig.instagramHandle}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Category Filter Strip */}
      <section className="bg-[#F4F7FB] border-b border-[#0B1B34]/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter gallery by academic category"
            className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap"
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
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1B34] text-[#F4F7FB] border-[#0B1B34] shadow-sm'
                      : 'bg-[#F8F5EE] text-[#0F172A] border-[#0B1B34]/15 hover:border-[#D4AF37]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-[#475569] sm:hidden">
            Swipe categories · {filteredItems.length} item{filteredItems.length === 1 ? '' : 's'}
          </p>
        </div>
      </section>

      {/* Responsive Image Grid — Soft Lavender Section */}
      <section className="py-12 sm:py-16 bg-[#F1F5F9] text-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={Math.min(idx * 0.015, 0.12)}>
                <article
                  className={`h-full group rounded-2xl overflow-hidden border shadow-sm hover:shadow-md transition-all flex flex-col ${
                    galleryCardTints[idx % galleryCardTints.length]
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setZoomLevel(1);
                    }}
                    aria-label={`Open ${item.title} in full-screen lightbox`}
                    className="relative aspect-[4/3] w-full overflow-hidden text-left bg-[#F4F7FB] border-b border-[#0B1B34]/10 cursor-pointer"
                  >
                    {item.imageUrl && !item.isPlaceholder ? (
                      <EditorialImage
                        src={item.imageUrl}
                        alt={`${item.title} – Record Writing 4YLL Hyderabad`}
                        priority={idx < 3}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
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
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0B1B34]/85 text-[#F4F7FB] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0D9488]">
                        {item.category}
                        {!item.isPlaceholder ? ' · Original' : ' · Preview'}
                      </p>
                      <h2 className="mt-1.5 font-display text-lg font-bold text-[#0B1B34] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#0F172A]/85 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#0B1B34]/10 flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxIndex(idx);
                          setZoomLevel(1);
                        }}
                        className="font-semibold text-[#475569] hover:text-[#0B1B34] transition-colors cursor-pointer"
                      >
                        Full-Screen
                      </button>
                      <a
                        href={buildServiceEnquiryUrl(item.title, 'Gallery Enquiry')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold transition-colors"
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

      {/* Full-Screen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0B1B34]/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl max-h-[94vh] flex flex-col rounded-2xl bg-[#F4F7FB] border border-[#D4AF37]/60 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#0B1B34]/10 bg-[#0B1B34] text-[#F4F7FB] shrink-0">
              <div className="text-xs font-semibold uppercase tracking-[0.08em] truncate">
                <span className="text-[#D4AF37]">{activeItem.category}</span>
                <span className="mx-2 text-[#F4F7FB]/40" aria-hidden="true">·</span>
                <span className="tabular-nums text-[#EEF4FA]">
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
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#EEF4FA] hover:text-[#F4F7FB] hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#EEF4FA] tabular-nums w-10 text-center">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))
                      }
                      disabled={zoomLevel >= 2.5}
                      aria-label="Zoom in"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#EEF4FA] hover:text-[#F4F7FB] hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {zoomLevel > 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        aria-label="Reset zoom"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#D4AF37] hover:bg-white/10 transition-colors cursor-pointer"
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
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#EEF4FA] hover:text-[#F4F7FB] hover:bg-white/10 ml-1 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex-1 min-h-[48vh] max-h-[64vh] w-full bg-[#F8F5EE] overflow-auto flex items-center justify-center"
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-[#F4F7FB] hover:bg-[#0D9488] border border-[#D4AF37]/40 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next gallery item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-[#F4F7FB] hover:bg-[#0D9488] border border-[#D4AF37]/40 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F4F7FB] border-t border-[#0B1B34]/10 shrink-0">
              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-xl font-bold text-[#0B1B34]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {activeItem.description}
                </p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activeItem.title, 'Request Work Samples')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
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
