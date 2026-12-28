import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { featuredRecordPhotos, realPhotoCount } from '../data/galleryData';
import { EditorialImage } from './EditorialImage';
import { siteConfig, buildWhatsAppUrl, buildServiceEnquiryUrl } from '../config/siteConfig';
import { useEstimateModal } from '../context/EstimateModalContext';

interface RealRecordsShowcaseProps {
  compact?: boolean;
}

const cardTints = [
  'bg-[#EAF6F5] border-[#0D9488]/20',
  'bg-[#EEF4FA] border-[#0B1B34]/15',
  'bg-[#F1F5F9] border-[#0B1B34]/15',
  'bg-[#F4F7FB] border-[#D4AF37]/45',
];

export function RealRecordsShowcase({ compact = false }: RealRecordsShowcaseProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { openEstimateModal } = useEstimateModal();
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
    `Hello ${siteConfig.businessName}!\n\nI want to enquire about Readymade Intermediate Practical Record Books (MPC / BiPC). Please share availability and quotation.\n\nThank you!`,
  );

  return (
    <section
      id="real-records-showcase"
      aria-labelledby="real-records-heading"
      className={
        compact
          ? 'mb-10'
          : 'py-16 sm:py-20 bg-[#F8F5EE] text-[#0F172A] border-b border-[#0B1B34]/10'
      }
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        {/* Readymade Intermediate Records Highlight Card — Sage Green */}
        <div
          id="readymade-inter-records"
          className="rounded-2xl bg-[#EAF6F5] border border-[#0D9488]/25 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D9488]">
              Ready to Submit · TS &amp; AP Board Syllabus · From ₹400
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]">
              Readymade &amp; Custom Practical Records for Intermediate &amp; College Students
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#0F172A]/90 leading-relaxed">
              Alongside custom records written from your own observation book (
              <span className="font-bold text-[#0B1B34]">From ₹400</span>, with 24-hour same-day
              turnaround for one 100-page record),{' '}
              <span className="text-[#0B1B34] font-semibold">{siteConfig.businessName}</span> also
              provides{' '}
              <span className="text-[#0B1B34] font-semibold">
                readymade handwritten Intermediate record books
              </span>{' '}
              for 1st Year &amp; 2nd Year MPC and BiPC students—covering Physics, Chemistry, Botany,
              and Zoology with clean pencil diagrams.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#475569]">
              <span>TS &amp; AP Inter 1st &amp; 2nd Year</span>
              <span aria-hidden="true" className="text-[#D4AF37]">·</span>
              <span>MPC &amp; BiPC Complete Sets</span>
              <span aria-hidden="true" className="text-[#D4AF37]">·</span>
              <span>24-Hr Same-Day 100-Page Option</span>
              <span aria-hidden="true" className="text-[#D4AF37]">·</span>
              <span>Rapido &amp; College Delivery</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openEstimateModal({
                    serviceType: 'Handwritten Record',
                    course: 'Intermediate',
                    additionalRequirements: 'Readymade Intermediate Record Book (MPC / BiPC)',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-xs font-semibold transition-colors shadow-sm cursor-pointer"
              >
                <span>Get Price Estimate</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </button>
              <a
                href={readymadeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] text-xs font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setLightboxIndex(Math.min(2, photos.length - 1))}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-[#0B1B34]/15 hover:border-[#D4AF37] bg-[#F4F7FB] shadow-sm text-left transition-all cursor-pointer"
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
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-[#0B1B34]/15 hover:border-[#D4AF37] bg-[#F4F7FB] shadow-sm text-left transition-all cursor-pointer"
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
        <div className="mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#0B1B34]/12 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D9488]">
              Handwritten Records – From ₹400 · {siteConfig.businessName}
            </p>
            <h3
              id="real-records-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]"
            >
              Real Completed Practical Records Showcase
            </h3>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#0B1B34] hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All {realPhotoCount} Real Photos</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {photos.map((photo, idx) => (
            <article
              key={photo.id}
              className={`group rounded-2xl overflow-hidden border shadow-sm hover:shadow-md hover:border-[#D4AF37] transition-all flex flex-col ${
                cardTints[idx % cardTints.length]
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect ${photo.title}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4F7FB] border-b border-[#0B1B34]/10 text-left cursor-pointer"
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
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.06em]">
                    <p className="text-[#0D9488] truncate">{photo.category}</p>
                    <span className="text-[#0B1B34] tabular-nums shrink-0">From ₹400</span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-semibold text-[#0B1B34] leading-snug">
                    {photo.title}
                  </h4>
                </div>
                <div className="mt-3 pt-3 border-t border-[#0B1B34]/10 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="font-semibold text-[#475569] hover:text-[#0B1B34] transition-colors cursor-pointer"
                  >
                    Zoom Photo
                  </button>
                  <a
                    href={buildServiceEnquiryUrl(photo.title, 'Record Writing')}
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
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0B1B34]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#F4F7FB] border border-[#D4AF37]/50 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#0B1B34]/10 bg-[#0B1B34] text-[#F4F7FB]">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#D4AF37]">
                {activePhoto.category} · {lightboxIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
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
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                    }
                    aria-label="Previous record photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-[#F4F7FB] hover:bg-[#0D9488] border border-[#D4AF37]/40 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                    aria-label="Next record photo"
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
                href={buildServiceEnquiryUrl(activePhoto.title, 'Record Writing')}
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
