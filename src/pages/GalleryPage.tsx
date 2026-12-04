import { useState, useEffect, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, MessageCircle, Instagram } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { GalleryBlueprintSvg } from '../components/GalleryBlueprintSvg';
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from '../data/galleryData';
import { siteConfig, buildServiceEnquiryUrl } from '../config/siteConfig';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Keyboard controls for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <SeoHead
        title="Work Gallery – Practical Records, Diagrams & Assignments | Record Writing 4YLL"
        description="Browse Record Writing 4YLL work categories including Intermediate MPC & BiPC records, Engineering, Pharmacy, MBBS records, Anatomy, Botany & Zoology diagrams, handwritten assignments, and completed projects."
        keywords="Record Writing Samples Hyderabad, Intermediate MPC BiPC Records Gallery, Engineering Pharmacy MBBS Practical Records, Anatomy Botany Zoology Diagrams, Handwritten Assignments"
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0a1730] to-[#071124] border-b border-white/10 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-amber-300">
                {siteConfig.businessName} · Work Showcase
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
                Gallery of Academic Work Categories
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                Filter across our 10 academic categories and click any card to inspect details in
                lightbox view. Original {siteConfig.businessName} work photos will populate these
                slots as they are uploaded—we never pass off stock photography as actual student
                orders.
              </p>
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0d1d3a] border border-pink-400/35 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4 text-pink-400" aria-hidden="true" />
              <span>See Updates on {siteConfig.instagramHandle}</span>
            </a>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter gallery by academic category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {galleryCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#f6c445] text-[#071124] font-semibold'
                      : 'bg-[#0d1d3a] text-slate-300 border border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Gallery Grid */}
      <section className="py-14 sm:py-16 bg-[#071124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group rounded-2xl overflow-hidden bg-[#0d1d3a] border border-white/10 hover:border-amber-400/40 transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox preview`}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none"
                >
                  {item.imageUrl && !item.isPlaceholder ? (
                    <EditorialImage
                      src={item.imageUrl}
                      alt={item.title}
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
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#071124]/80 border border-white/15 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-amber-300/90 font-medium">{item.category}</p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
                    >
                      Open Preview
                    </button>
                    <a
                      href={buildServiceEnquiryUrl(item.category, 'Gallery Enquiry')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ask for Samples</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#0d1d3a] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#071124]">
              <div className="text-xs text-slate-300">
                <span className="text-amber-300 font-semibold">{activeItem.category}</span>
                <span className="mx-2 text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#060f20]">
              {activeItem.imageUrl && !activeItem.isPlaceholder ? (
                <EditorialImage
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <GalleryBlueprintSvg
                  variant={activeItem.blueprintVariant}
                  category={activeItem.category}
                />
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                      )
                    }
                    aria-label="Previous gallery item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071124]/85 border border-white/20 text-white hover:bg-[#f6c445] hover:text-[#071124] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next gallery item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071124]/85 border border-white/20 text-white hover:bg-[#f6c445] hover:text-[#071124] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{activeItem.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activeItem.category, 'Request Work Samples')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Request Sample on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
