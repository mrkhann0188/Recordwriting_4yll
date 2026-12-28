import { useState, useEffect, useMemo, useRef, type TouchEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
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
import { AcademicSubpageHeader } from '../components/AcademicSubpageHeader';
import { EditorialImage } from '../components/EditorialImage';
import { GalleryBlueprintSvg } from '../components/GalleryBlueprintSvg';
import { BeforeAfterFormatShowcase } from '../components/BeforeAfterFormatShowcase';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  galleryItems,
  realPhotoCount,
  type GalleryItem,
} from '../data/galleryData';
import { siteConfig, buildServiceEnquiryUrl } from '../config/siteConfig';

const ourWorkCategories = [
  'All',
  'Handwritten Practical Records',
  'Intermediate MPC & BiPC Records',
  'Engineering Practical Records',
  'Pharmacy & Medical Records',
  'Handwritten Assignments',
  'Lab Records & Observation Books',
  'Academic Diagrams & Illustrations',
  'Project Files & Documentation',
  'PPT & Presentation Samples',
  'Thesis & Dissertation Samples',
  'Research Paper Formatting Samples',
  'Charts, Models & Creative Projects',
] as const;

type OurWorkCategory = (typeof ourWorkCategories)[number];

interface WorkEntry {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: Exclude<OurWorkCategory, 'All'>[];
  imageUrl?: string;
  isPlaceholder: boolean;
  blueprintVariant: GalleryItem['blueprintVariant'];
  badge: string;
}

function mapGalleryItemToCategories(item: GalleryItem): Exclude<OurWorkCategory, 'All'>[] {
  const cats = new Set<Exclude<OurWorkCategory, 'All'>>();
  const allOld = [item.category, ...(item.additionalCategories ?? [])];

  allOld.forEach((c) => {
    if (c === 'Intermediate MPC' || c === 'Intermediate BiPC') {
      cats.add('Intermediate MPC & BiPC Records');
      cats.add('Handwritten Practical Records');
    }
    if (c === 'Engineering') {
      cats.add('Engineering Practical Records');
      cats.add('Handwritten Practical Records');
      cats.add('Lab Records & Observation Books');
    }
    if (c === 'Pharmacy' || c === 'MBBS' || c === 'Nursing') {
      cats.add('Pharmacy & Medical Records');
      cats.add('Handwritten Practical Records');
    }
    if (c === 'Physics and Chemistry') {
      cats.add('Lab Records & Observation Books');
      cats.add('Handwritten Practical Records');
    }
    if (c === 'Anatomy Diagrams' || c === 'Botany and Zoology') {
      cats.add('Academic Diagrams & Illustrations');
    }
    if (c === 'Handwritten Assignments') {
      cats.add('Handwritten Assignments');
    }
    if (c === 'Projects') {
      cats.add('Project Files & Documentation');
      cats.add('Charts, Models & Creative Projects');
    }
    if (c === 'Degree and PG') {
      cats.add('Handwritten Practical Records');
      cats.add('Project Files & Documentation');
    }
  });

  if (cats.size === 0) cats.add('Handwritten Practical Records');
  return Array.from(cats);
}

const digitalSamplePreviews: WorkEntry[] = [
  {
    id: 'preview-ppt-samples',
    title: 'PPT & Presentation Slide Layout',
    subtitle: 'Category Preview · Request Recent Samples on WhatsApp',
    description:
      'Structured seminar, viva, and project defense slides designed cleanly with custom academic themes, tables, and charts.',
    categories: ['PPT & Presentation Samples'],
    isPlaceholder: true,
    blueprintVariant: 'project-report',
    badge: 'PPT Preview',
  },
  {
    id: 'preview-thesis-samples',
    title: 'Thesis & Dissertation Formatting Layout',
    subtitle: 'Category Preview · Request Recent Samples on WhatsApp',
    description:
      'University-compliant chapter layout, auto Table of Contents, list of figures, and citation styling formatted cleanly for PG & PhD scholars.',
    categories: ['Thesis & Dissertation Samples'],
    isPlaceholder: true,
    blueprintVariant: 'project-report',
    badge: 'Thesis Preview',
  },
  {
    id: 'preview-research-paper-samples',
    title: 'Research Paper Formatting Layout',
    subtitle: 'Category Preview · APA, IEEE & Vancouver Templates',
    description:
      'Clean two-column and single-column journal manuscript formatting with aligned references, tables, and figure captions.',
    categories: ['Research Paper Formatting Samples'],
    isPlaceholder: true,
    blueprintVariant: 'handwritten-sheet',
    badge: 'Research Preview',
  },
];

const allWorkEntries: WorkEntry[] = [
  ...galleryItems.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    description: item.description,
    categories: mapGalleryItemToCategories(item),
    imageUrl: item.imageUrl,
    isPlaceholder: item.isPlaceholder,
    blueprintVariant: item.blueprintVariant,
    badge: item.isPlaceholder ? 'Category Preview' : 'Real Work Photo',
  })),
  ...digitalSamplePreviews,
];

const cardTints = [
  'bg-white border-[#CBD5E1]',
  'bg-[#EEF4FA] border-[#BFDBFE]',
  'bg-[#EAF6F5] border-[#99F6E4]',
  'bg-[#FBF7F0] border-[#E6D5A9]',
];

export function OurWorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat');
  const matchedInitial = ourWorkCategories.includes(initialCat as OurWorkCategory)
    ? (initialCat as OurWorkCategory)
    : 'All';

  const [activeCategory, setActiveCategory] = useState<OurWorkCategory>(matchedInitial);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const param = searchParams.get('cat');
    if (param && ourWorkCategories.includes(param as OurWorkCategory)) {
      setActiveCategory(param as OurWorkCategory);
      setLightboxIndex(null);
      setZoomLevel(1);
    }
  }, [searchParams]);

  const selectCategory = (cat: OurWorkCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
    setZoomLevel(1);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ cat });
    }
  };

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return allWorkEntries;
    return allWorkEntries.filter((entry) => entry.categories.includes(activeCategory));
  }, [activeCategory]);

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomLevel(1);
  };
  const goPrev = () => {
    setZoomLevel(1);
    setLightboxIndex((p) => (p === null ? null : (p - 1 + filteredItems.length) % filteredItems.length));
  };
  const goNext = () => {
    setZoomLevel(1);
    setLightboxIndex((p) => (p === null ? null : (p + 1) % filteredItems.length));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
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
    <>
      <SeoHead
        title="Our Work – 36 Real Practical Records, Diagrams & Formatting Samples | Record Writing 4YLL"
        description="Browse 36 authentic photographs of handwritten practical records, Intermediate MPC & BiPC records, Engineering lab manuals, MBBS Anatomy diagrams, Botany & Zoology drawings, plus formatting comparisons."
        keywords="Record Writing 4YLL Portfolio, Our Work Gallery Hyderabad, Practical Record Samples, Engineering Lab Record Photos, BiPC Diagram Samples, Before After Document Formatting"
      />

      <AcademicSubpageHeader
        eyebrow={`Verified Portfolio · ${realPhotoCount} Authentic Uploaded Photos`}
        breadcrumbLabel="Our Work"
        title={
          <>
            Explore <span className="italic font-semibold text-[#D4AF37]">Our Work</span> &amp;
            Real Record Samples
          </>
        }
        description="Real photographs of handwritten practical records, labeled Anatomy, Botany & Zoology diagrams, and Engineering lab books prepared by our Hyderabad team. Categories awaiting uploaded photos show honest layout previews — never misrepresented samples."
        actions={
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-[#D4AF37]/50 hover:border-[#2DD4BF] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>More Updates on {siteConfig.instagramHandle}</span>
          </a>
        }
        aside={
          <div className="rounded-2xl bg-[#112647] border border-[#14B8A6]/45 p-6 shadow-2xl text-white">
            <div className="flex items-center gap-3 mb-3">
              <Camera className="w-6 h-6 text-[#2DD4BF]" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">{realPhotoCount} Real Photos</p>
            </div>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Click any photo to open full-screen zoom preview, swipe across samples on mobile, or
              tap <strong className="text-[#FDE68A]">Request Similar Work</strong> to enquire on
              WhatsApp instantly.
            </p>
          </div>
        }
      />

      {/* 12 Category Filter Bar */}
      <section className="bg-white border-b border-[#CBD5E1] py-5 sticky top-[68px] md:top-[104px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter portfolio by 12 categories"
            className="flex items-center gap-2 overflow-x-auto pb-1.5"
          >
            {ourWorkCategories.map((cat) => {
              const selected = activeCategory === cat;
              const count =
                cat === 'All'
                  ? allWorkEntries.length
                  : allWorkEntries.filter((e) => e.categories.includes(cat)).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    selected
                      ? 'bg-[#0B1B34] text-white border-[#D4AF37] shadow-sm'
                      : 'bg-[#F4F7FB] text-[#0F172A] border-[#CBD5E1] hover:border-[#0D9488]'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12 sm:py-16 bg-[#F4F7FB] border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={Math.min(idx * 0.015, 0.14)}>
                <article
                  className={`h-full group rounded-2xl overflow-hidden border shadow-sm hover:shadow-xl transition-all flex flex-col ${
                    cardTints[idx % cardTints.length]
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setZoomLevel(1);
                    }}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF4FA] border-b border-[#CBD5E1]/70 cursor-pointer"
                    aria-label={`Zoom preview of ${item.title}`}
                  >
                    {item.imageUrl && !item.isPlaceholder ? (
                      <EditorialImage
                        src={item.imageUrl}
                        alt={`${item.title} – Record Writing 4YLL`}
                        priority={idx < 3}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full">
                        <GalleryBlueprintSvg
                          variant={item.blueprintVariant}
                          category={item.categories[0] ?? 'Academic Sample'}
                        />
                      </div>
                    )}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1B34]/85 text-[#FDE68A] text-[10px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                    <span className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0B1B34]/85 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                        {item.categories[0]}
                      </p>
                      <h2 className="mt-1 font-display text-lg font-bold text-[#0B1B34] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#0B1B34]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxIndex(idx);
                          setZoomLevel(1);
                        }}
                        className="text-xs font-semibold text-[#475569] hover:text-[#0B1B34] cursor-pointer"
                      >
                        Full Preview
                      </button>
                      <a
                        href={buildServiceEnquiryUrl(item.title, 'Request Similar Work')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Request Similar Work</span>
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Before-and-After Document Formatting Interactive Comparison */}
      <section className="py-14 bg-[#FBF7F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <BeforeAfterFormatShowcase />
        </div>
      </section>

      {/* Full-Screen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0B1B34]/92 flex items-center justify-center p-2 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl max-h-[94vh] flex flex-col rounded-2xl bg-white border-2 border-[#D4AF37] overflow-hidden shadow-2xl"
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
                      onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                      disabled={zoomLevel <= 1}
                      aria-label="Zoom out"
                      className="w-8 h-8 rounded-lg hover:bg-white/10 disabled:opacity-35 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-xs w-10 text-center tabular-nums">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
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
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-lg hover:bg-white/10 inline-flex items-center justify-center ml-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex-1 min-h-[46vh] max-h-[64vh] bg-[#F8F5EE] overflow-auto flex items-center justify-center"
            >
              {activeItem.imageUrl && !activeItem.isPlaceholder ? (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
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
                    aria-label="Previous item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-white hover:bg-[#0D9488] border border-[#D4AF37]/50 inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1B34]/90 text-white hover:bg-[#0D9488] border border-[#D4AF37]/50 inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#CBD5E1]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B1B34]">{activeItem.title}</h3>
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
    </>
  );
}
