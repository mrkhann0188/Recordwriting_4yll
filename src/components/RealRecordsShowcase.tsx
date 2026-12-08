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
import { featuredRecordPhotos, realPhotoCount } from '../data/galleryData';
import { EditorialImage } from './EditorialImage';
import { siteConfig, buildWhatsAppUrl, buildServiceEnquiryUrl } from '../config/siteConfig';

interface RealRecordsShowcaseProps {
  compact?: boolean;
}

/**
 * Record Writing Showcase styled on Warm Stone (#E7E0D5) background with Deep Navy (#17243D)
 * headings, Blush Pink (#F2DCE6) handwritten record cards, and Dusty Rose (#D94F87) CTAs.
 */
export function RealRecordsShowcase({ compact = false }: RealRecordsShowcaseProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const photos = compact ? featuredRecordPhotos.slice(0, 6) : featuredRecordPhotos.slice(0, 8);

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
      className={compact ? 'mb-10' : 'py-16 sm:py-20 bg-[#E7E0D5] border-y border-[#17243D]/10'}
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        {/* Readymade Intermediate Records Highlight Card — Blush Pink (#F2DCE6) */}
        <div
          id="readymade-inter-records"
          className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D94F87]">
              <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ready to Submit · TS &amp; AP Board Syllabus · Starting at ₹400</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#17243D] tracking-tight">
              Readymade &amp; Custom Practical Records for Intermediate &amp; College Students
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#302B32] leading-relaxed">
              Alongside custom records written from your own observation book (starting at{' '}
              <span className="font-semibold text-[#17243D]">₹400 per record</span>, with 24-hour
              same-day turnaround for one 100-page record),{' '}
              <span className="text-[#17243D] font-semibold">{siteConfig.businessName}</span> also
              provides{' '}
              <span className="text-[#17243D] font-semibold">
                readymade handwritten Intermediate record books
              </span>{' '}
              for 1st Year &amp; 2nd Year MPC and BiPC students—covering Physics, Chemistry, Botany,
              and Zoology with clean pencil diagrams.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#17243D]">
              <span>TS &amp; AP Inter 1st &amp; 2nd Year</span>
              <span aria-hidden="true" className="text-[#C5A46D]">·</span>
              <span>MPC &amp; BiPC Complete Sets</span>
              <span aria-hidden="true" className="text-[#C5A46D]">·</span>
              <span>24-Hr Same-Day 100-Page Option</span>
              <span aria-hidden="true" className="text-[#C5A46D]">·</span>
              <span>Rapido &amp; College Delivery</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={readymadeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#FFFFFF]" aria-hidden="true" />
                <span>Book Readymade Inter Records</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors"
              >
                <span>Or enquire with page count</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setLightboxIndex(Math.min(2, photos.length - 1))}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-[#17243D]/15 bg-[#F7F0E8] text-left shadow-sm"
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
              onClick={() => setLightboxIndex(Math.min(1, photos.length - 1))}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-[#17243D]/15 bg-[#F7F0E8] text-left shadow-sm"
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
            <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
              Record Writing Starting at ₹400 · {siteConfig.businessName}
            </p>
            <h3
              id="real-records-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#17243D] tracking-tight"
            >
              Real Completed Practical Records Showcase
            </h3>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#17243D] text-[#F7F0E8] text-xs sm:text-sm font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all {realPhotoCount} real photos in Gallery</span>
            <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {photos.map((photo, idx) => (
            <article
              key={photo.id}
              className="group rounded-2xl overflow-hidden bg-[#F2DCE6] border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 hover:shadow-lg hover:border-[#D94F87] hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect ${photo.title}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F0E8] text-left"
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
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold text-[#D94F87]">{photo.category}</p>
                    <span className="text-[11px] font-semibold text-[#17243D] tabular-nums">
                      From ₹400
                    </span>
                  </div>
                  <h4 className="mt-1 font-display text-sm sm:text-base font-semibold text-[#17243D] leading-snug">
                    {photo.title}
                  </h4>
                </div>
                <div className="mt-3 pt-3 border-t border-[#17243D]/15 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="text-xs font-medium text-[#625966] hover:text-[#17243D] transition-colors"
                  >
                    Zoom Photo
                  </button>
                  <a
                    href={buildServiceEnquiryUrl(photo.title, 'Record Writing')}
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
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#17243D]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#F7F0E8] border border-[#C5A46D]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#C5A46D]/25 bg-[#17243D]">
              <span className="text-xs text-[#C5A46D] font-semibold">
                {activePhoto.category} · {lightboxIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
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
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                    }
                    aria-label="Previous record photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#17243D]/90 text-[#F7F0E8] hover:bg-[#D94F87] hover:text-[#FFFFFF] flex items-center justify-center shadow-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                    aria-label="Next record photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#17243D]/90 text-[#F7F0E8] hover:bg-[#D94F87] hover:text-[#FFFFFF] flex items-center justify-center shadow-lg transition-colors"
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
                href={buildServiceEnquiryUrl(activePhoto.title, 'Record Writing')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] whitespace-nowrap shrink-0 transition-colors"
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
