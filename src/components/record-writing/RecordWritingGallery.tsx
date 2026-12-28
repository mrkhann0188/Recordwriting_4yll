import { useState, useMemo, useEffect, useRef, type TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MessageCircle,
  Camera,
} from 'lucide-react';
import { galleryItems, realPhotoCount } from '../../data/galleryData';
import {
  RECORD_GALLERY_CATEGORIES,
  mapToRecordGalleryCategories,
  honestCategoryPreviews,
  type RecordGalleryCategory,
  type RecordGalleryEntry,
} from '../../data/recordWritingPageData';
import { EditorialImage } from '../EditorialImage';
import { GalleryBlueprintSvg } from '../GalleryBlueprintSvg';
import { Tilt3DCard } from '../Tilt3DCard';
import { buildServiceEnquiryUrl } from '../../config/siteConfig';

const allEntries: RecordGalleryEntry[] = [
  ...galleryItems.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    description: item.description,
    categories: mapToRecordGalleryCategories(item),
    imageUrl: item.imageUrl,
    isPlaceholder: item.isPlaceholder,
    blueprintVariant: item.blueprintVariant,
    badge: item.isPlaceholder ? 'Category Preview' : 'Real Work Photo',
  })),
  ...honestCategoryPreviews,
];

const cardSurfaceTints = [
  'bg-[#EEF4FA] border-[#BFDBFE]',
  'bg-[#EAF6F5] border-[#99F6E4]',
  'bg-[#FBF7F0] border-[#E6D5A9]',
];

export function RecordWritingGallery() {
  const [activeCategory, setActiveCategory] = useState<RecordGalleryCategory>('All');
  const [showAllItems, setShowAllItems] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return allEntries;
    return allEntries.filter((entry) => entry.categories.includes(activeCategory));
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    if (activeCategory !== 'All' || showAllItems) return filteredItems;
    return filteredItems.slice(0, 12);
  }, [activeCategory, filteredItems, showAllItems]);

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomLevel(1);
  };

  const goPrev = () => {
    setZoomLevel(1);
    setLightboxIndex((p) =>
      p === null ? null : (p - 1 + filteredItems.length) % filteredItems.length,
    );
  };

  const goNext = () => {
    setZoomLevel(1);
    setLightboxIndex((p) => (p === null ? null : (p + 1) % filteredItems.length));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || zoomLevel > 1) return;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (endX === null) return;
    const dx = endX - touchStartX.current;
    if (Math.abs(dx) > 48 && filteredItems.length > 1) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="space-y-6">
      {/* Category Header + Filter Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
          <Camera className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
          <span>{realPhotoCount} authentic uploaded photos · Click any photo to zoom fullscreen</span>
        </p>
        <p className="text-xs font-medium text-[#475569] tabular-nums">
          Showing {visibleItems.length} of {filteredItems.length} items
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter completed record writing work"
        className="flex flex-wrap items-center gap-2"
      >
        {RECORD_GALLERY_CATEGORIES.map((cat) => {
          const selected = activeCategory === cat;
          const count =
            cat === 'All'
              ? allEntries.length
              : allEntries.filter((e) => e.categories.includes(cat)).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
                setZoomLevel(1);
                if (cat !== 'All') setShowAllItems(true);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                selected
                  ? 'bg-[#0B1B34] text-white border-[#D4AF37] shadow-sm'
                  : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#0D9488] hover:bg-[#EAF6F5]'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* 3D Hover Gallery Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, idx) => {
            const actualIndex = filteredItems.findIndex((f) => f.id === item.id);
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <Tilt3DCard
                  maxTilt={5}
                  className={`rounded-2xl border shadow-sm hover:shadow-xl transition-shadow ${
                    cardSurfaceTints[idx % cardSurfaceTints.length]
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(actualIndex >= 0 ? actualIndex : 0);
                      setZoomLevel(1);
                    }}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1B34]/5 border-b border-[#0B1B34]/10 cursor-pointer group"
                    aria-label={`Open fullscreen zoom preview of ${item.title}`}
                  >
                    {item.imageUrl && !item.isPlaceholder ? (
                      <EditorialImage
                        src={item.imageUrl}
                        alt={`${item.title} – Record Writing 4YLL`}
                        priority={idx < 3}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        fallbackTitle={item.title}
                      />
                    ) : (
                      <div className="w-full h-full">
                        <GalleryBlueprintSvg
                          variant={item.blueprintVariant}
                          category={item.categories[0] ?? 'Academic Sample'}
                        />
                      </div>
                    )}
                    <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0B1B34]/85 text-white opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#0D9488]">
                        <span>{item.categories[0]}</span>
                        <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                        <span className="text-[#475569]">{item.badge}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1B34] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#0B1B34]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxIndex(actualIndex >= 0 ? actualIndex : 0);
                          setZoomLevel(1);
                        }}
                        className="text-xs font-semibold text-[#1D4ED8] hover:text-[#0B1B34] transition-colors cursor-pointer"
                      >
                        Zoom Preview
                      </button>
                      <a
                        href={buildServiceEnquiryUrl(item.title, 'Record Writing Sample Enquiry')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enquire Similar</span>
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Expand all button when viewing All */}
      {activeCategory === 'All' && filteredItems.length > 12 && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setShowAllItems((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#0D9488] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/50 transition-colors cursor-pointer"
          >
            <span>
              {showAllItems
                ? 'Show Fewer Samples (12)'
                : `View All ${filteredItems.length} Real Photos & Previews`}
            </span>
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox with Zoom & Touch Swipe */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0B1B34]/92 flex items-center justify-center p-2 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl max-h-[94vh] flex flex-col rounded-2xl bg-[#FBF7F0] border-2 border-[#D4AF37] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#0B1B34] text-white shrink-0">
              <div className="text-xs font-semibold truncate">
                <span className="text-[#D4AF37]">{activeItem.categories[0]}</span>
                <span className="mx-2 text-white/40">·</span>
                <span className="tabular-nums">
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
                      className="w-8 h-8 rounded-lg hover:bg-white/10 disabled:opacity-35 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-xs w-11 text-center tabular-nums">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))
                      }
                      disabled={zoomLevel >= 2.5}
                      aria-label="Zoom in"
                      className="w-8 h-8 rounded-lg hover:bg-white/10 disabled:opacity-35 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    {zoomLevel > 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        aria-label="Reset zoom"
                        className="w-8 h-8 rounded-lg text-[#FDE68A] hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close fullscreen preview"
                  className="w-8 h-8 rounded-lg hover:bg-white/10 inline-flex items-center justify-center ml-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex-1 min-h-[46vh] max-h-[64vh] bg-[#071224]/5 overflow-auto flex items-center justify-center"
            >
              {activeItem.imageUrl && !activeItem.isPlaceholder ? (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  onClick={() => setZoomLevel((z) => (z > 1 ? 1 : 2))}
                  style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
                  className="max-h-full max-w-full object-contain transition-transform duration-200 cursor-zoom-in"
                />
              ) : (
                <div className="w-full max-w-2xl p-4">
                  <GalleryBlueprintSvg
                    variant={activeItem.blueprintVariant}
                    category={activeItem.categories[0] ?? 'Sample'}
                  />
                </div>
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-white hover:bg-[#0D9488] border border-[#D4AF37]/50 inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-white hover:bg-[#0D9488] border border-[#D4AF37]/50 inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#0B1B34]/15 bg-[#FBF7F0]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B1B34]">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">{activeItem.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activeItem.title, 'Request Similar Work')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Request Similar Work</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
