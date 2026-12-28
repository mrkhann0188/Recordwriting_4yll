import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Search,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  PenTool,
  Compass,
  Palette,
  FolderKanban,
  FileText,
  Calculator,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { RealRecordsShowcase } from '../components/RealRecordsShowcase';
import { InteractiveDiagramShowcase } from '../components/InteractiveDiagramShowcase';
import { FeaturedServicesGrid } from '../components/FeaturedServicesGrid';
import { mainServiceGroups, projectSupportTracks } from '../data/servicesData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { useEstimateModal, type EstimateServiceType } from '../context/EstimateModalContext';

const groupVisualMap: Record<
  string,
  {
    sectionBg: string;
    cardBg: string;
    cardBorder: string;
    iconBg: string;
    iconColor: string;
    detailBg: string;
    priceColor: string;
    estimateType: EstimateServiceType;
    visual?: { src: string; alt: string; label: string };
    highlights: string[];
  }
> = {
  'record-writing': {
    sectionBg: 'bg-[#F4F7FB]',
    cardBg: 'bg-[#EAF6F5]',
    cardBorder: 'border-[#0D9488]/20 hover:border-[#D4AF37]',
    iconBg: 'bg-[#0B1B34]',
    iconColor: 'text-[#D4AF37]',
    detailBg: 'bg-[#F4F7FB]',
    priceColor: 'text-[#0D9488]',
    estimateType: 'Handwritten Record',
    visual: {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.08_PM_23e10c2a.jpeg',
      alt: 'Completed practical record books stacked by Record Writing 4YLL in Hyderabad',
      label: 'Real Hyderabad Record Stacks',
    },
    highlights: [
      'Consistent handwriting from Index to Final Result',
      '24-hour same-day delivery for one 100-page record',
      'Rapido delivery across Hyderabad by our 100+ member team',
    ],
  },
  'handwritten-assignments': {
    sectionBg: 'bg-[#F8F5EE]',
    cardBg: 'bg-[#EEF4FA]',
    cardBorder: 'border-[#0B1B34]/15 hover:border-[#D4AF37]',
    iconBg: 'bg-[#0B1B34]',
    iconColor: 'text-[#D4AF37]',
    detailBg: 'bg-[#F4F7FB]',
    priceColor: 'text-[#0D9488]',
    estimateType: 'Assignment',
    visual: {
      src: siteConfig.editorialImages.practicalRecords,
      alt: 'Neat handwritten academic assignment sheets and study notebooks on a desk',
      label: 'Neat Handwritten Presentation',
    },
    highlights: [
      'Prepared on A4 ruled/unruled sheets or college booklets',
      'Fast turnaround completed within hours',
      'Kept strictly separate from digital/online assignments',
    ],
  },
  'diagrams-drawings': {
    sectionBg: 'bg-[#F1F5F9]',
    cardBg: 'bg-[#F8F5EE]',
    cardBorder: 'border-[#0B1B34]/15 hover:border-[#D4AF37]',
    iconBg: 'bg-[#0B1B34]',
    iconColor: 'text-[#D4AF37]',
    detailBg: 'bg-[#F4F7FB]',
    priceColor: 'text-[#0B1B34]',
    estimateType: 'Other service',
    visual: {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.28_PM__1__7ed079fe.jpeg',
      alt: 'Hand-drawn human circulatory system pencil anatomy diagram by Record Writing 4YLL',
      label: 'Real Hand-Drawn Diagrams',
    },
    highlights: [
      'Sharp HB/2B pencil outlines with clean shading',
      'Ruler-straight right-side anatomical & biological labels',
      'Drawn inside record books or on bordered sheets',
    ],
  },
  'art-craft': {
    sectionBg: 'bg-[#EAF6F5]',
    cardBg: 'bg-[#F1F5F9]',
    cardBorder: 'border-[#0B1B34]/15 hover:border-[#D4AF37]',
    iconBg: 'bg-[#0B1B34]',
    iconColor: 'text-[#D4AF37]',
    detailBg: 'bg-[#F4F7FB]',
    priceColor: 'text-[#0B1B34]',
    estimateType: 'Other service',
    highlights: [
      'Clean full-sheet academic charts and display boards',
      'School and college exhibition models tailored to syllabus',
      'Custom quotation shared upfront on WhatsApp',
    ],
  },
  'academic-projects': {
    sectionBg: 'bg-[#F4F7FB]',
    cardBg: 'bg-[#F8F5EE]',
    cardBorder: 'border-[#0B1B34]/15 hover:border-[#D4AF37]',
    iconBg: 'bg-[#0B1B34]',
    iconColor: 'text-[#D4AF37]',
    detailBg: 'bg-[#F4F7FB]',
    priceColor: 'text-[#0B1B34]',
    estimateType: 'Other service',
    visual: {
      src: siteConfig.editorialImages.thesisVolumes,
      alt: 'Formatted college project documentation and bound academic reports',
      label: 'Major & Minor Project Formatting',
    },
    highlights: [
      'University-compliant margins, index, and figure lists',
      'Separate Major Project and Minor Project guidance tracks',
      'Editing, PPT designing, and APA/IEEE referencing support',
    ],
  },
  'document-services': {
    sectionBg: 'bg-[#EEF4FA]',
    cardBg: 'bg-[#EAF6F5]',
    cardBorder: 'border-[#0D9488]/20 hover:border-[#D4AF37]',
    iconBg: 'bg-[#0B1B34]',
    iconColor: 'text-[#D4AF37]',
    detailBg: 'bg-[#F4F7FB]',
    priceColor: 'text-[#0B1B34]',
    estimateType: 'Other service',
    visual: {
      src: siteConfig.editorialImages.onlineWorkspace,
      alt: 'Formatted Word and PDF academic documents prepared cleanly on a study workspace',
      label: 'Word, PDF & Citation Support',
    },
    highlights: [
      'Accurate typing from handwritten drafts and equations',
      'Proofreading for grammar, headings, and typography',
      'Print-ready PDF export with APA, MLA, IEEE, or Vancouver citations',
    ],
  },
};

function renderGroupIcon(groupId: string, colorClass = 'text-[#D4AF37]') {
  const cls = `w-4 h-4 ${colorClass} shrink-0`;
  switch (groupId) {
    case 'record-writing':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'handwritten-assignments':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'diagrams-drawings':
      return <Compass className={cls} aria-hidden="true" />;
    case 'art-craft':
      return <Palette className={cls} aria-hidden="true" />;
    case 'academic-projects':
      return <FolderKanban className={cls} aria-hidden="true" />;
    default:
      return <FileText className={cls} aria-hidden="true" />;
  }
}

export function ServicesPage() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const { openEstimateModal } = useEstimateModal();

  const toggleCardDetails = (key: string) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return mainServiceGroups
      .filter((group) => selectedGroupId === 'all' || group.id === selectedGroupId)
      .map((group) => {
        if (!query) return group;
        const matchingItems = group.items.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            item.detail.toLowerCase().includes(query) ||
            group.title.toLowerCase().includes(query),
        );
        return { ...group, items: matchingItems };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedGroupId, searchQuery]);

  const servicesJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Record Writing, Handwritten Assignments & Academic Documentation Services',
      provider: {
        '@type': 'LocalBusiness',
        name: siteConfig.businessName,
        telephone: '+91-8019612300',
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.streetAddress,
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.state,
          addressCountry: 'IN',
        },
      },
      areaServed: {
        '@type': 'City',
        name: 'Hyderabad',
      },
    }),
    [],
  );

  return (
    <>
      <SeoHead
        title="Services – Record Writing, Assignments, Diagrams & Projects | Record Writing 4YLL"
        description="Explore Record Writing 4YLL services in Hyderabad: Handwritten records from ₹400, assignments from ₹50, MBBS & BiPC diagrams, Major & Minor Project support, and document formatting."
        keywords="Record Writing Services in Hyderabad, Intermediate BiPC Record Writing, MPC Practical Records, Engineering Record Writing, Pharmacy Record Writing, MBBS Diagrams, Handwritten Assignments, College Project Documentation, Assignment Typing Services"
        jsonLd={servicesJsonLd}
      />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#071224] via-[#0B1B34] to-[#12326B] text-white py-14 sm:py-18 border-b border-[#14B8A6]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD4BF]">
            Record Writing 4YLL · Complete Services Directory
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight max-w-3xl">
            <span className="italic font-semibold text-[#D4AF37]">Academic &amp; Record Writing</span>{' '}
            Services for Every Stream
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            Explore all 10 core service categories below with starting prices and instant WhatsApp
            enquiry buttons. Physical handwritten work and digital services are kept cleanly
            organized—also visit{' '}
            <Link to="/online-assignments" className="text-[#2DD4BF] underline hover:text-white">
              Online Assignment Assistance
            </Link>
            ,{' '}
            <Link to="/assignment-help" className="text-[#2DD4BF] underline hover:text-white">
              Subject Assignment Help
            </Link>
            , or{' '}
            <Link to="/thesis-dissertation" className="text-[#2DD4BF] underline hover:text-white">
              Thesis &amp; Dissertation Support
            </Link>
            .
          </p>

          {/* Search & Interactive Category Filters */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search records, assignments, PPT, thesis, PDF..."
                aria-label="Search academic services"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#14B8A6]/45 text-sm text-[#0F172A] placeholder:text-[#64748B] shadow-sm focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter service categories"
              className="flex items-center gap-2 overflow-x-auto pb-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedGroupId === 'all'}
                onClick={() => setSelectedGroupId('all')}
                className={`px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedGroupId === 'all'
                    ? 'bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] text-white border-[#2DD4BF]/50 shadow-sm'
                    : 'bg-[#112647] text-[#CBD5E1] border-[#1E3A5F] hover:border-[#2DD4BF]/50 hover:text-white'
                }`}
              >
                All Categories
              </button>
              {mainServiceGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedGroupId === group.id}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedGroupId === group.id
                      ? 'bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] text-white border-[#2DD4BF]/50 shadow-sm'
                      : 'bg-[#112647] text-[#CBD5E1] border-[#1E3A5F] hover:border-[#2DD4BF]/50 hover:text-white'
                  }`}
                >
                  {group.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 Core Service Categories Interactive 3D Cards */}
      <FeaturedServicesGrid filterQuery={searchQuery} />

      {/* Main Service Groups */}
      {filteredGroups.length === 0 ? (
        <section className="py-16 bg-[#F4F7FB] border-b border-[#0B1B34]/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#EAF6F5] border border-[#0D9488]/20 rounded-2xl shadow-sm p-10 text-center">
              <p className="text-lg font-display font-bold text-[#0B1B34]">
                No services matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-[#475569]">
                Try clearing your search or request a custom quotation directly on WhatsApp.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedGroupId('all');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Show All Services
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openEstimateModal({
                      serviceType: 'Other service',
                      subject: searchQuery.trim() || undefined,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] text-xs font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Request a Quotation</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        filteredGroups.map((group) => {
          const surface = groupVisualMap[group.id] ?? {
            sectionBg: 'bg-[#F4F7FB]',
            cardBg: 'bg-[#F8F5EE]',
            cardBorder: 'border-[#0B1B34]/15 hover:border-[#D4AF37]',
            iconBg: 'bg-[#0B1B34]',
            iconColor: 'text-[#D4AF37]',
            detailBg: 'bg-[#F4F7FB]',
            priceColor: 'text-[#0D9488]',
            estimateType: 'Other service' as EstimateServiceType,
            highlights: [],
          };

          const priceTag = group.isStartingPrice
            ? group.id === 'record-writing'
              ? 'From ₹400'
              : 'From ₹50'
            : 'Custom quotation';

          return (
            <section
              key={group.id}
              id={group.id}
              className={`scroll-mt-20 py-14 sm:py-16 ${surface.sectionBg} text-[#0F172A] border-b border-[#0B1B34]/10`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-7 border-b border-[#0B1B34]/12">
                  <div className={surface.visual ? 'lg:col-span-8' : 'lg:col-span-9'}>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#475569]">
                      <span
                        className={`w-8 h-8 rounded-lg ${surface.iconBg} inline-flex items-center justify-center shadow-sm`}
                      >
                        {renderGroupIcon(group.id, surface.iconColor)}
                      </span>
                      <span className="font-bold text-[#0B1B34] tabular-nums">{group.code}.</span>
                      <span>{group.items.length} services</span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-bold tabular-nums ${surface.priceColor}`}>
                        {priceTag}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]">
                      {group.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                      {group.subtitle}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#0F172A]">{group.pricingNote}</p>
                  </div>

                  {surface.visual ? (
                    <div className="lg:col-span-4">
                      <div className="relative h-40 sm:h-44 rounded-2xl overflow-hidden border border-[#D4AF37]/50 shadow-md bg-[#0B1B34]">
                        <EditorialImage
                          src={surface.visual.src}
                          alt={surface.visual.alt}
                          className="w-full h-full object-cover"
                          fallbackTitle={group.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B34]/85 via-[#0B1B34]/20 to-transparent" />
                        <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#D4AF37]">
                          {surface.visual.label}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="lg:col-span-3 lg:text-right">
                      <button
                        type="button"
                        onClick={() =>
                          openEstimateModal({
                            serviceType: surface.estimateType,
                            subject: group.title,
                          })
                        }
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-xs font-semibold shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Calculator className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                        <span>Get Price Estimate</span>
                      </button>
                    </div>
                  )}
                </div>

                {group.id === 'record-writing' && (
                  <div className="mt-8">
                    <RealRecordsShowcase compact />
                  </div>
                )}

                {group.id === 'diagrams-drawings' && (
                  <div className="mt-6 mb-8">
                    <InteractiveDiagramShowcase compact background="lavender" />
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.items.map((item) => {
                    const cardKey = `${group.id}-${item.name}`;
                    const isExpanded = Boolean(expandedCards[cardKey]);

                    return (
                      <article
                        key={cardKey}
                        className={`${surface.cardBg} border ${surface.cardBorder} rounded-2xl shadow-sm hover:shadow-md p-5 flex flex-col justify-between transition-all`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2.5">
                            <h3 className="font-display text-base font-bold text-[#0B1B34] leading-snug">
                              {item.name}
                            </h3>
                            <span
                              className={`w-8 h-8 rounded-lg ${surface.iconBg} inline-flex items-center justify-center shrink-0 shadow-sm`}
                            >
                              {renderGroupIcon(group.id, surface.iconColor)}
                            </span>
                          </div>
                          <p className="mt-2.5 text-xs sm:text-sm text-[#0F172A]/90 leading-relaxed">
                            {item.detail}
                          </p>

                          {isExpanded && (
                            <div
                              className={`mt-3 ${surface.detailBg} border border-[#0B1B34]/12 rounded-xl p-3 space-y-1.5 text-xs text-[#0F172A]`}
                            >
                              {surface.highlights.map((hl) => (
                                <p key={hl} className="flex items-start gap-1.5">
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{hl}</span>
                                </p>
                              ))}
                              <p className="text-[11px] text-[#475569] pt-1">
                                Final quotation is confirmed on WhatsApp based on pages, diagrams,
                                and submission date.
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-5 pt-3.5 border-t border-dashed border-[#0B1B34]/15 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-xs font-bold ${surface.priceColor} bg-[#F4F7FB] border border-[#D4AF37]/60 px-2.5 py-0.5 rounded-full tabular-nums`}
                            >
                              {priceTag}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCardDetails(cardKey)}
                              aria-expanded={isExpanded}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1B34] hover:text-[#0D9488] transition-colors cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide' : 'Details'}</span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              openEstimateModal({
                                serviceType: surface.estimateType,
                                subject: item.name,
                              })
                            }
                            className="w-full h-9 rounded-lg inline-flex items-center justify-center gap-1.5 bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-xs font-semibold shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                            <span>
                              {group.isStartingPrice
                                ? 'Get Price Estimate'
                                : 'Request a Quotation'}
                            </span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })
      )}

      {/* Major & Minor Project Support Section — Powder Blue */}
      <section
        id="major-minor-projects"
        aria-labelledby="major-minor-projects-heading"
        className="scroll-mt-20 py-16 sm:py-20 bg-[#EEF4FA] text-[#0F172A] border-b border-[#0B1B34]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
              Dedicated Project Guidance &amp; Documentation Tracks
            </p>
            <h2
              id="major-minor-projects-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
            >
              Major Project Support &amp; Minor Project Support
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#0F172A]/90 leading-relaxed">
              Structured academic guidance, research formatting, presentation design, and
              documentation assistance tailored to your college review schedule—available via
              customized quotation.
            </p>
          </div>

          <div className="mt-6 bg-[#F4F7FB] border border-[#D4AF37] rounded-2xl shadow-sm p-4 sm:p-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0B1B34] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed">
              <strong className="text-[#0B1B34]">Academic Support Scope:</strong> Our Major and
              Minor Project offerings are strictly{' '}
              <strong className="text-[#0B1B34]">
                academic guidance, research support, editing, PPT designing, and documentation
                formatting services
              </strong>{' '}
              designed to help you organize and present your own work clearly—not completed graded
              work to be submitted as a student&apos;s own.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {projectSupportTracks.map((track) => {
              const isMajor = track.id === 'major';
              return (
                <article
                  key={track.id}
                  className={`p-6 sm:p-8 rounded-2xl shadow-md flex flex-col justify-between border ${
                    isMajor
                      ? 'bg-[#0B1B34] text-[#F4F7FB] border-[#D4AF37]'
                      : 'bg-[#F8F5EE] text-[#0F172A] border-[#0B1B34]/15'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                        isMajor ? 'text-[#D4AF37]' : 'text-[#0D9488]'
                      }`}
                    >
                      {track.label}
                    </p>
                    <h3
                      className={`mt-1.5 font-display text-2xl sm:text-3xl font-bold ${
                        isMajor ? 'text-[#F4F7FB]' : 'text-[#0B1B34]'
                      }`}
                    >
                      {track.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isMajor ? 'text-[#EEF4FA]' : 'text-[#475569]'
                      }`}
                    >
                      {track.subtitle}
                    </p>
                    <p
                      className={`mt-3 text-xs font-semibold ${
                        isMajor ? 'text-[#EAF6F5]' : 'text-[#0B1B34]'
                      }`}
                    >
                      Ideal for: {track.idealFor}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {track.items.map((item) => (
                        <li
                          key={item.name}
                          className={`rounded-xl border p-3.5 ${
                            isMajor
                              ? 'bg-[#F4F7FB]/8 border-[#F4F7FB]/15'
                              : 'bg-[#F4F7FB] border-[#0B1B34]/12'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isMajor ? 'text-[#D4AF37]' : 'text-[#0D9488]'
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <p
                                className={`text-sm font-semibold capitalize ${
                                  isMajor ? 'text-[#F4F7FB]' : 'text-[#0B1B34]'
                                }`}
                              >
                                {item.name}
                              </p>
                              <p
                                className={`mt-0.5 text-xs leading-relaxed ${
                                  isMajor ? 'text-[#EEF4FA]' : 'text-[#475569]'
                                }`}
                              >
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-7 pt-5 border-t border-dashed flex flex-wrap items-center justify-between gap-3 ${
                      isMajor ? 'border-[#F4F7FB]/20' : 'border-[#0B1B34]/15'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.08em] ${
                        isMajor ? 'text-[#D4AF37]' : 'text-[#475569]'
                      }`}
                    >
                      Custom quotation
                    </span>
                    <a
                      href={buildWhatsAppUrl(track.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold shadow-sm transition-colors whitespace-nowrap ${
                        isMajor
                          ? 'bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] border border-[#D4AF37]/50'
                          : 'bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB]'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                      <span>Request {isMajor ? 'Major' : 'Minor'} Quote</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Separate Sections Directory */}
      <section className="py-14 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#EAF6F5] border border-[#0D9488]/20 hover:border-[#D4AF37] rounded-2xl shadow-sm hover:shadow-md p-6 flex flex-col justify-between transition-all">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
                  13 Subject Categories
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0B1B34]">
                  Subject-Wise Assignment Help
                </h2>
                <p className="mt-2 text-sm text-[#0F172A]/90 leading-relaxed">
                  Management, Finance, Nursing, Law, Psychology, Programming, Statistics &amp; SPSS,
                  Engineering, Computer Science, Mathematics, Science &amp; Commerce.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/assignment-help"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-xs font-semibold transition-colors"
                >
                  <span>Browse Subjects</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-[#F8F5EE] border border-[#0B1B34]/15 hover:border-[#D4AF37] rounded-2xl shadow-sm hover:shadow-md p-6 flex flex-col justify-between transition-all">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B34]">
                  Specialist Division
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0B1B34]">
                  Thesis &amp; Dissertation Support
                </h2>
                <p className="mt-2 text-sm text-[#0F172A]/90 leading-relaxed">
                  PhD, Medical, and Post-Graduation thesis documentation, formatting, data analysis
                  presentation, literature review formatting, and referencing support.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/thesis-dissertation"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-xs font-semibold transition-colors"
                >
                  <span>Thesis &amp; Dissertation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-[#F1F5F9] border border-[#0B1B34]/15 hover:border-[#D4AF37] rounded-2xl shadow-sm hover:shadow-md p-6 flex flex-col justify-between transition-all">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
                  Digital Division · From ₹50
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0B1B34]">
                  Online Assignment Assistance
                </h2>
                <p className="mt-2 text-sm text-[#0F172A]/90 leading-relaxed">
                  Typed assignments, coding &amp; programming support, Word/PDF formatting, and
                  online submission guidance shared directly over WhatsApp—starting From ₹50.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/online-assignments"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] text-xs font-semibold shadow-sm transition-colors"
                >
                  <span>Online Assistance</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
