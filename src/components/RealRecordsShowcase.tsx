import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpenCheck,
} from 'lucide-react';
import { featuredRecordPhotos } from '../data/galleryData';
import { EditorialImage } from './EditorialImage';
import { siteConfig, buildWhatsAppUrl, buildServiceEnquiryUrl } from '../config/siteConfig';

interface RealRecordsShowcaseProps {
  compact?: boolean;
}

/**
 * Displays authentic Record Writing 4YLL record photos (Intermediate, Engineering, Medical,
 * and hand-drawn diagrams) alongside the dedicated Readymade Intermediate Records callout.
 */
export function RealRecordsShowcase({ compact = false }: RealRecordsShowcaseProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const photos = compact ? featuredRecordPhotos.slice(0, 6) : featuredRecordPhotos;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, photos.length]);

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  const readymadeWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I want to enquire about Readymade Intermediate Practical Record Books (MPC / BiPC). Please share availability and pricing.`,
  );

  return (
    <section
      id="real-records-showcase"
      aria-labelledby="real-records-heading"
      className={compact ? 'mb-10' : 'py-16 sm:py-20 bg-[#071124] border-t border-white/10'}
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        {/* Readymade Intermediate Records Highlight Banner */}
        <div
          id="readymade-inter-records"
          className="rounded-2xl bg-gradient-to-br from-[#0e2144] via-[#0b1b38] to-[#08142b] border border-amber-400/40 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ready to Submit · TS &amp; AP Board Syllabus</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Readymade Practical Records Available for Intermediate Students
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Alongside custom records written from your own observation book,{' '}
              <span className="text-white font-medium">{siteConfig.businessName}</span> also
              provides <span className="text-amber-300 font-semibold">readymade handwritten Intermediate record books</span>{' '}
              for 1st Year &amp; 2nd Year MPC and BiPC students—covering Physics, Chemistry, Botany,
              and Zoology with clean pencil diagrams and syllabus-aligned experiments.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-200">
              <span>TS &amp; AP Inter 1st &amp; 2nd Year</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>MPC &amp; BiPC Complete Sets</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Physics, Chemistry, Botany &amp; Zoology</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Rapido &amp; College Delivery</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={readymadeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book Readymade Inter Records</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-amber-300 hover:text-amber-200"
              >
                <span>Or enquire with page count</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setLightboxIndex(1)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-white/15 bg-[#071124] text-left"
              aria-label="Enlarge Intermediate All-Subjects Practical Record Books photo"
            >
              <EditorialImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM__1__b3dd19ac.jpeg"
                alt="Readymade Intermediate Physics, Chemistry, Botany, and Zoology practical record books by Record Writing 4YLL"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-white/15 bg-[#071124] text-left"
              aria-label="Enlarge Intermediate BiPC and MPC hand-drawn diagrams photo"
            >
              <EditorialImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM__2__48c4986c.jpeg"
                alt="Hand-drawn Botany and Biology practical record diagrams by Record Writing 4YLL"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </button>
          </div>
        </div>

        {/* Real Records Photo Grid */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-amber-300">
              Original Work Photos · {siteConfig.businessName}
            </p>
            <h3
              id="real-records-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight"
            >
              Real Completed Records &amp; Diagrams Showcase
            </h3>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0"
          >
            <span>View all 12+ photos in Gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {photos.map((photo, idx) => (
            <article
              key={photo.id}
              className="group rounded-2xl overflow-hidden bg-[#0d1d3a] border border-white/10 hover:border-amber-400/40 transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect ${photo.title}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#060f20] text-left"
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
                  className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#071124]/80 border border-white/15 text-slate-100 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium text-amber-300">{photo.category}</p>
                  <h4 className="mt-1 font-display text-sm sm:text-base font-semibold text-white leading-snug">
                    {photo.title}
                  </h4>
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="text-xs text-slate-300 hover:text-white transition-colors"
                  >
                    Zoom Photo
                  </button>
                  <a
                    href={buildServiceEnquiryUrl(photo.title, 'Record Writing')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Order Similar</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#0d1d3a] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-[#071124]">
              <span className="text-xs text-amber-300 font-semibold">
                {activePhoto.category} · {lightboxIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#060f20] max-h-[70vh] flex items-center justify-center overflow-hidden">
              {activePhoto.imageUrl && (
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              )}
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                    }
                    aria-label="Previous record photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071124]/85 border border-white/20 text-white hover:bg-[#f6c445] hover:text-[#071124] flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                    aria-label="Next record photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071124]/85 border border-white/20 text-white hover:bg-[#f6c445] hover:text-[#071124] flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display text-lg font-semibold text-white">
                  {activePhoto.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">{activePhoto.description}</p>
              </div>
              <a
                href={buildServiceEnquiryUrl(activePhoto.title, 'Record Writing')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
