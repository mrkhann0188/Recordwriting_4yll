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
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { RealRecordsShowcase } from '../components/RealRecordsShowcase';
import { InteractiveDiagramShowcase } from '../components/InteractiveDiagramShowcase';
import { mainServiceGroups, projectSupportTracks } from '../data/servicesData';
import { siteConfig, buildServiceEnquiryUrl, buildWhatsAppUrl } from '../config/siteConfig';

const groupSurfaceMap: Record<
  string,
  {
    sectionBg: string;
    cardBg: string;
    borderColor: string;
    iconBg: string;
    visual?: { src: string; alt: string; label: string };
    highlights: string[];
  }
> = {
  'record-writing': {
    sectionBg: 'bg-[#F7F0E8] border-b border-[#17243D]/12',
    cardBg: 'bg-[#F2DCE6]',
    borderColor: 'border-[#17243D]/15',
    iconBg: 'bg-[#17243D] text-[#C5A46D]',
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
    sectionBg: 'bg-[#FAF1F5] border-b border-[#17243D]/12',
    cardBg: 'bg-[#DDE5F1]',
    borderColor: 'border-[#17243D]/15',
    iconBg: 'bg-[#17243D] text-[#C5A46D]',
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
    sectionBg: 'bg-[#F7F0E8] border-b border-[#17243D]/12',
    cardBg: 'bg-[#E9DFF0]',
    borderColor: 'border-[#17243D]/15',
    iconBg: 'bg-[#17243D] text-[#C5A46D]',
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
    sectionBg: 'bg-[#DDE5F1] border-b border-[#17243D]/12',
    cardBg: 'bg-[#E9DFF0]',
    borderColor: 'border-[#17243D]/15',
    iconBg: 'bg-[#17243D] text-[#C5A46D]',
    highlights: [
      'Clean full-sheet academic charts and display boards',
      'School and college exhibition models tailored to syllabus',
      'Custom quotation shared upfront on WhatsApp',
    ],
  },
  'academic-projects': {
    sectionBg: 'bg-[#E9DFF0] border-b border-[#17243D]/12',
    cardBg: 'bg-[#E7E0D5]',
    borderColor: 'border-[#17243D]/15',
    iconBg: 'bg-[#17243D] text-[#C5A46D]',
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
    sectionBg: 'bg-[#F7F0E8] border-b border-[#17243D]/12',
    cardBg: 'bg-[#E7E0D5]',
    borderColor: 'border-[#17243D]/15',
    iconBg: 'bg-[#17243D] text-[#C5A46D]',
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

function renderGroupIcon(groupId: string) {
  const cls = 'w-4 h-4 text-[#C5A46D] shrink-0';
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
        description="Explore Record Writing 4YLL services in Hyderabad: Practical records from ₹400, handwritten assignments from ₹50, MBBS & BiPC diagrams, Major & Minor Project support, and document formatting."
        keywords="Record Writing Services in Hyderabad, Intermediate BiPC Record Writing, MPC Practical Records, Engineering Record Writing, Pharmacy Record Writing, MBBS Diagrams, Handwritten Assignments, College Project Documentation, Assignment Typing Services"
        jsonLd={servicesJsonLd}
      />

      {/* Page Header — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-14 sm:py-18 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
            Record Writing 4YLL · Hyderabad Services Catalog
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F0E8] tracking-tight max-w-3xl">
            <span className="text-[#F2DCE6]">Record Writing</span>, Handwritten Assignments,
            Diagrams &amp; Project Support
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#DDE5F1] max-w-2xl leading-relaxed">
            Search or filter all six core service groups below. Physical handwritten work and digital
            work are kept clearly separate—visit our dedicated{' '}
            <Link to="/online-assignments" className="text-[#F2DCE6] underline hover:text-white">
              Online Assignment Assistance
            </Link>
            ,{' '}
            <Link to="/assignment-help" className="text-[#F2DCE6] underline hover:text-white">
              Subject Assignment Help
            </Link>
            , or{' '}
            <Link to="/thesis-dissertation" className="text-[#F2DCE6] underline hover:text-white">
              Thesis &amp; Dissertation Support
            </Link>{' '}
            pages anytime.
          </p>

          {/* Search & Interactive Category Filters */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#625966] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search MPC, BiPC, MBBS, Engineering, diagrams, projects..."
                aria-label="Search academic services"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F7F0E8] border border-[#C5A46D]/45 text-sm text-[#302B32] placeholder:text-[#625966] focus:border-[#D94F87]"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter service categories"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedGroupId === 'all'}
                onClick={() => setSelectedGroupId('all')}
                className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedGroupId === 'all'
                    ? 'bg-[#D94F87] text-[#FFFFFF] shadow-sm'
                    : 'bg-[#F7F0E8]/12 text-[#F7F0E8] border border-[#C5A46D]/30 hover:bg-[#F7F0E8]/20'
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
                  className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedGroupId === group.id
                      ? 'bg-[#D94F87] text-[#FFFFFF] shadow-sm'
                      : 'bg-[#F7F0E8]/12 text-[#F7F0E8] border border-[#C5A46D]/30 hover:bg-[#F7F0E8]/20'
                  }`}
                >
                  {group.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Service Groups A through F — Alternating High-Contrast Sections & Coloured Cards */}
      {filteredGroups.length === 0 ? (
        <section className="py-16 bg-[#F7F0E8]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-sm p-10 text-center">
              <p className="text-base font-semibold text-[#17243D]">
                No services matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-[#625966]">
                Try clearing your search or message us directly on WhatsApp for custom academic
                requirements.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedGroupId('all');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors"
                >
                  Show All Services
                </button>
                <a
                  href={buildServiceEnquiryUrl(searchQuery.trim() || 'Custom Academic Service')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : (
        filteredGroups.map((group) => {
          const surface = groupSurfaceMap[group.id] ?? {
            sectionBg: 'bg-[#F7F0E8] border-b border-[#17243D]/12',
            cardBg: 'bg-[#DDE5F1]',
            borderColor: 'border-[#17243D]/15',
            iconBg: 'bg-[#17243D] text-[#C5A46D]',
            highlights: [],
          };

          return (
            <section
              key={group.id}
              id={group.id}
              className={`scroll-mt-20 py-14 sm:py-16 ${surface.sectionBg}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header with Category Visual */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-7 border-b border-[#17243D]/15">
                  <div className={surface.visual ? 'lg:col-span-8' : 'lg:col-span-9'}>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#625966]">
                      <span className={`w-7 h-7 rounded-lg ${surface.iconBg} inline-flex items-center justify-center`}>
                        {renderGroupIcon(group.id)}
                      </span>
                      <span className="font-bold text-[#17243D] tabular-nums">{group.code}.</span>
                      <span>{group.items.length} services available</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold tabular-nums text-[#D94F87]">
                        {group.pricingText}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#17243D] tracking-tight">
                      {group.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-[#302B32] leading-relaxed max-w-2xl">
                      {group.subtitle}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[#625966]">{group.pricingNote}</p>
                  </div>

                  {surface.visual ? (
                    <div className="lg:col-span-4">
                      <div className="relative h-40 sm:h-44 rounded-2xl overflow-hidden border border-[#17243D]/20 shadow-md bg-[#17243D]">
                        <EditorialImage
                          src={surface.visual.src}
                          alt={surface.visual.alt}
                          className="w-full h-full object-cover"
                          fallbackTitle={group.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#17243D]/85 via-transparent to-transparent" />
                        <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-semibold text-[#F7F0E8]">
                          {surface.visual.label}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="lg:col-span-3 lg:text-right">
                      <a
                        href={buildServiceEnquiryUrl(group.title, 'Service Category Enquiry')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-xs sm:text-sm font-semibold hover:bg-[#BE3B72] shadow-sm transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Request Quote</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Real Record Photos + Readymade Inter Records inside Record Writing section */}
                {group.id === 'record-writing' && (
                  <div className="mt-6">
                    <RealRecordsShowcase compact />
                  </div>
                )}

                {/* Real Hand-Drawn Diagram Photos inside Diagrams & Drawings section */}
                {group.id === 'diagrams-drawings' && (
                  <div className="mt-6 mb-8">
                    <InteractiveDiagramShowcase compact background="cream" />
                  </div>
                )}

                {/* Service Cards Grid with Coloured Cards, View Details + WhatsApp Enquiry */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.items.map((item) => {
                    const cardKey = `${group.id}-${item.name}`;
                    const isExpanded = Boolean(expandedCards[cardKey]);

                    return (
                      <article
                        key={cardKey}
                        className={`rounded-2xl ${surface.cardBg} border ${surface.borderColor} hover:border-[#C5A46D] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all p-5 flex flex-col justify-between`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2.5">
                            <h3 className="font-display text-base font-semibold text-[#17243D] leading-snug">
                              {item.name}
                            </h3>
                            <span className={`w-8 h-8 rounded-lg ${surface.iconBg} inline-flex items-center justify-center shrink-0`}>
                              {renderGroupIcon(group.id)}
                            </span>
                          </div>
                          <p className="mt-2.5 text-xs sm:text-sm text-[#302B32] leading-relaxed">
                            {item.detail}
                          </p>

                          {isExpanded && (
                            <div className="mt-3 rounded-xl bg-[#F7F0E8] border border-[#17243D]/12 p-3 space-y-1.5 text-xs text-[#302B32]">
                              {surface.highlights.map((hl) => (
                                <p key={hl} className="flex items-start gap-1.5">
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-[#D94F87] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{hl}</span>
                                </p>
                              ))}
                              <p className="text-[11px] text-[#625966] pt-1">
                                Final quotation is confirmed on WhatsApp based on pages, diagrams,
                                and submission date.
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-5 pt-3.5 border-t border-[#17243D]/12 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#17243D] tabular-nums">
                              {group.isStartingPrice
                                ? group.id === 'record-writing'
                                  ? 'Starting ₹400'
                                  : 'Starting ₹50'
                                : 'Custom Quote'}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCardDetails(cardKey)}
                              aria-expanded={isExpanded}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                            >
                              <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>

                          <a
                            href={buildServiceEnquiryUrl(item.name, group.title)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-xs font-semibold hover:bg-[#BE3B72] shadow-xs transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>WhatsApp Enquiry</span>
                          </a>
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

      {/* SEPARATE MAJOR & MINOR PROJECT SUPPORT SECTION — Soft Blush (#FAF1F5) */}
      <section
        id="major-minor-projects"
        aria-labelledby="major-minor-projects-heading"
        className="scroll-mt-20 py-16 sm:py-20 bg-[#FAF1F5] text-[#302B32] border-b border-[#17243D]/12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
              Dedicated Project Guidance &amp; Documentation Tracks
            </p>
            <h2
              id="major-minor-projects-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
            >
              Major Project Support &amp; Minor Project Support
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
              Structured academic guidance, research formatting, presentation design, and
              documentation assistance tailored to your college review schedule—available via
              customized quotation.
            </p>
          </div>

          {/* Transparent Academic Support Scope Statement */}
          <div className="mt-6 rounded-2xl bg-[#F7F0E8] border border-[#C5A46D] shadow-sm p-4 sm:p-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#302B32] leading-relaxed">
              <strong className="text-[#17243D]">Academic Support Scope:</strong> Our Major and
              Minor Project offerings are strictly{' '}
              <strong>
                academic guidance, research support, editing, PPT designing, and documentation
                formatting services
              </strong>{' '}
              designed to help you organize and present your own work clearly—not completed graded
              work to be submitted as a student&apos;s own.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {projectSupportTracks.map((track) => (
              <article
                key={track.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border shadow-md ${
                  track.id === 'major'
                    ? 'bg-[#17243D] text-[#F7F0E8] border-[#C5A46D]/40'
                    : 'bg-[#E7E0D5] text-[#302B32] border-[#17243D]/18'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      track.id === 'major' ? 'text-[#C5A46D]' : 'text-[#D94F87]'
                    }`}
                  >
                    {track.label}
                  </p>
                  <h3
                    className={`mt-1.5 font-display text-2xl sm:text-3xl font-semibold ${
                      track.id === 'major' ? 'text-[#F7F0E8]' : 'text-[#17243D]'
                    }`}
                  >
                    {track.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      track.id === 'major' ? 'text-[#DDE5F1]' : 'text-[#302B32]'
                    }`}
                  >
                    {track.subtitle}
                  </p>
                  <p
                    className={`mt-3 text-xs font-semibold ${
                      track.id === 'major' ? 'text-[#F2DCE6]' : 'text-[#17243D]'
                    }`}
                  >
                    Ideal for: {track.idealFor}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {track.items.map((item) => (
                      <li
                        key={item.name}
                        className={`rounded-xl p-3.5 border ${
                          track.id === 'major'
                            ? 'bg-[#F7F0E8]/8 border-[#C5A46D]/25'
                            : 'bg-[#F7F0E8] border-[#17243D]/12 shadow-xs'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              track.id === 'major' ? 'text-[#C5A46D]' : 'text-[#D94F87]'
                            }`}
                            aria-hidden="true"
                          />
                          <div>
                            <p
                              className={`text-sm font-semibold capitalize ${
                                track.id === 'major' ? 'text-[#F7F0E8]' : 'text-[#17243D]'
                              }`}
                            >
                              {item.name}
                            </p>
                            <p
                              className={`mt-0.5 text-xs leading-relaxed ${
                                track.id === 'major' ? 'text-[#DDE5F1]/90' : 'text-[#625966]'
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
                  className={`mt-7 pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                    track.id === 'major' ? 'border-[#C5A46D]/25' : 'border-[#17243D]/15'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      track.id === 'major' ? 'text-[#DDE5F1]' : 'text-[#625966]'
                    }`}
                  >
                    Customized Quotation on Enquiry
                  </span>
                  <a
                    href={buildWhatsAppUrl(track.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-xs sm:text-sm font-semibold hover:bg-[#BE3B72] shadow-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Request {track.id === 'major' ? 'Major' : 'Minor'} Project Quote</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Separate Sections Directory — Powder Blue (#DDE5F1) before Deep Navy Footer */}
      <section className="py-14 bg-[#DDE5F1] border-t border-[#17243D]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 hover:border-[#C5A46D] shadow-sm p-6 flex flex-col justify-between transition-all">
              <div>
                <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                  13 Subject Categories
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#17243D]">
                  Subject-Wise Assignment Help
                </h2>
                <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                  Management, Finance, Nursing, Law, Psychology, Programming, Statistics &amp; SPSS,
                  Engineering, Computer Science, Mathematics, Science &amp; Commerce.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/assignment-help"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#17243D] text-[#F7F0E8] text-xs font-semibold hover:bg-[#233558] transition-colors"
                >
                  <span>Browse Subject Categories</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-[#E7E0D5] border border-[#17243D]/15 hover:border-[#C5A46D] shadow-sm p-6 flex flex-col justify-between transition-all">
              <div>
                <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                  Separate Specialist Division
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#17243D]">
                  Thesis &amp; Dissertation Support
                </h2>
                <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                  PhD, Medical, and Post-Graduation thesis documentation, formatting, data analysis
                  presentation, literature review formatting, and referencing support.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/thesis-dissertation"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#17243D] text-[#F7F0E8] text-xs font-semibold hover:bg-[#233558] transition-colors"
                >
                  <span>Visit Thesis &amp; Dissertation</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-[#E9DFF0] border border-[#17243D]/15 hover:border-[#C5A46D] shadow-sm p-6 flex flex-col justify-between transition-all">
              <div>
                <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                  Separate Digital Division
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#17243D]">
                  Online Assignment Assistance
                </h2>
                <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                  Typed assignments, coding &amp; programming support, Word/PDF formatting, and
                  online submission guidance shared directly over WhatsApp—starting from ₹50.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/online-assignments"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-xs font-semibold hover:bg-[#BE3B72] transition-colors"
                >
                  <span>Visit Online Assistance</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
