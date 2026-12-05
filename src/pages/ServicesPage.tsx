import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Search, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RealRecordsShowcase } from '../components/RealRecordsShowcase';
import { mainServiceGroups } from '../data/servicesData';
import { buildServiceEnquiryUrl } from '../config/siteConfig';

export function ServicesPage() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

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

  return (
    <>
      <SeoHead
        title="Services – Record Writing, Handwritten Assignments & Diagrams | Record Writing 4YLL"
        description="Explore Record Writing 4YLL services in Habsiguda, Tarnaka, Hyderabad: Practical records starting at ₹400, handwritten assignments starting at ₹50, diagrams, art & craft, projects, and document services."
        keywords="Record Writing 4YLL, Record Writing Services in Hyderabad, Intermediate MPC BiPC Records, Engineering Lab Records, Pharmacy Records, MBBS Records, Handwritten Assignments Hyderabad, Academic Diagrams, Project Documentation"
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0a1730] to-[#071124] border-b border-white/10 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-amber-300">
            Record Writing 4YLL · Hyderabad Services Catalog
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight max-w-3xl">
            Record Writing, Handwritten Assignments &amp; Academic Documentation
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Every service below has a direct WhatsApp enquiry button so you can share your subject,
            syllabus, and submission date immediately. Looking for{' '}
            <Link to="/thesis-dissertation" className="text-amber-300 underline hover:text-amber-200">
              Thesis &amp; Dissertation Support
            </Link>{' '}
            or{' '}
            <Link to="/online-assignments" className="text-amber-300 underline hover:text-amber-200">
              Online Assignment Assistance
            </Link>
            ? Visit their dedicated pages.
          </p>

          {/* Search & Interactive Category Filters */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search records, MBBS, MPC, diagrams, reports..."
                aria-label="Search academic services"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0d1d3a] border border-white/15 text-sm text-white placeholder:text-slate-400 focus:border-amber-400"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter service categories"
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedGroupId === 'all'}
                onClick={() => setSelectedGroupId('all')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedGroupId === 'all'
                    ? 'bg-[#f6c445] text-[#071124] font-semibold'
                    : 'bg-[#0d1d3a] text-slate-300 border border-white/10 hover:text-white'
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
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedGroupId === group.id
                      ? 'bg-[#f6c445] text-[#071124] font-semibold'
                      : 'bg-[#0d1d3a] text-slate-300 border border-white/10 hover:text-white'
                  }`}
                >
                  {group.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Service Groups A through F */}
      <section className="py-14 sm:py-16 bg-[#071124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredGroups.length === 0 ? (
            <div className="rounded-2xl bg-[#0d1d3a] border border-white/10 p-10 text-center">
              <p className="text-base font-medium text-white">
                No services matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Try clearing your search or message us directly on WhatsApp for custom academic
                requirements.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGroupId('all');
                }}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
              >
                Show All Services
              </button>
            </div>
          ) : (
            filteredGroups.map((group) => (
              <div
                key={group.id}
                id={group.id}
                className="scroll-mt-24 pt-2 first:pt-0"
              >
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="font-semibold text-amber-300 tabular-nums">
                        {group.code}.
                      </span>
                      <span>{group.items.length} services available</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                      {group.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="md:text-right shrink-0">
                    <p
                      className={`text-sm sm:text-base font-semibold tabular-nums ${
                        group.isStartingPrice ? 'text-amber-300' : 'text-slate-200'
                      }`}
                    >
                      {group.pricingText}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400 max-w-xs md:ml-auto">
                      {group.pricingNote}
                    </p>
                  </div>
                </div>

                {/* Real Record Photos + Readymade Intermediate Records inside Record Writing section */}
                {group.id === 'record-writing' && (
                  <div className="mt-6">
                    <RealRecordsShowcase compact />
                  </div>
                )}

                {/* Cards Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.items.map((item) => (
                    <article
                      key={item.name}
                      className="rounded-xl bg-[#0d1d3a] border border-white/10 hover:border-amber-400/35 transition-colors p-5 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="font-display text-base font-semibold text-white leading-snug">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                          {group.isStartingPrice
                            ? group.id === 'record-writing'
                              ? 'From ₹400'
                              : 'From ₹50'
                            : 'Custom Quote'}
                        </span>
                        <a
                          href={buildServiceEnquiryUrl(item.name, group.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f6c445]/15 border border-amber-400/30 text-amber-300 text-xs font-semibold hover:bg-[#f6c445] hover:text-[#071124] transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Enquire</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Dedicated Separate Sections Directory */}
      <section className="py-14 bg-[#0a1730] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#071124] border border-amber-400/30 p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-amber-300">Separate Specialist Division</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  Thesis &amp; Dissertation Support
                </h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  PhD, Medical, and Post-Graduation thesis documentation, formatting, data analysis
                  presentation, literature review formatting, and referencing support. Quotation on
                  request.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/thesis-dissertation"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
                >
                  <span>Visit Thesis &amp; Dissertation Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-[#071124] border border-white/15 p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-amber-300">Separate Digital Division</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  Online Assignment Assistance
                </h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Typed assignments, coding &amp; programming support, Word/PDF formatting, and
                  online submission guidance shared directly over WhatsApp—starting from ₹50.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/online-assignments"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
                >
                  <span>Visit Online Assignment Assistance Page</span>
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
