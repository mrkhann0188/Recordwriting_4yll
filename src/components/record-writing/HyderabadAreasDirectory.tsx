import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ChevronDown,
  MapPin,
  Bike,
  Users,
  MessageCircle,
  X,
} from 'lucide-react';
import { hyderabadRegionalGroups } from '../../data/recordWritingPageData';
import { buildWhatsAppUrl, siteConfig } from '../../config/siteConfig';

export function HyderabadAreasDirectory() {
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>([
    'central-hyderabad',
    'north-hyderabad-secunderabad',
  ]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!normalizedQuery) return hyderabadRegionalGroups;
    return hyderabadRegionalGroups
      .map((group) => {
        const regionMatch = group.region.toLowerCase().includes(normalizedQuery);
        const matchedAreas = regionMatch
          ? group.areas
          : group.areas.filter((area) => area.toLowerCase().includes(normalizedQuery));
        return { ...group, areas: matchedAreas };
      })
      .filter((group) => group.areas.length > 0);
  }, [normalizedQuery]);

  const totalMatches = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.areas.length, 0),
    [filteredGroups],
  );

  const toggleRegion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const expandAll = () => setOpenIds(hyderabadRegionalGroups.map((g) => g.id));
  const collapseAll = () => setOpenIds([]);

  return (
    <div className="space-y-6">
      {/* Citywide Availability & Rapido Delivery Highlight */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#0B1B34] text-white border border-[#D4AF37]/40 p-5 flex items-start gap-4">
          <span className="w-11 h-11 rounded-xl bg-[#1D4ED8]/35 border border-[#2DD4BF]/40 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5 text-[#2DD4BF]" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Citywide Writer Availability (100+ Team)
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              Our network of 100+ academic writers works across Hyderabad &amp; Secunderabad, so
              records can be prepared close to your college or hostel zone.
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-[#EAF6F5] text-[#0B1B34] border border-[#0D9488]/30 p-5 flex items-start gap-4">
          <span className="w-11 h-11 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
            <Bike className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-[#0B1B34]">
              Fast Rapido Delivery &amp; College Pickup
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#334155] leading-relaxed">
              Once your record is verified, we coordinate quick Rapido dispatch to your nearby pin
              or scheduled pickup/drop after confirming exact timing on WhatsApp.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Controls */}
      <div className="rounded-2xl bg-white border border-[#CBD5E1] p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xl">
          <Search
            className="w-4 h-4 text-[#0D9488] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locality (e.g., Tarnaka, Kukatpally, Madhapur, Shamshabad, Old City)..."
            aria-label="Search Hyderabad and Secunderabad service areas"
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear locality search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1B34] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-semibold text-[#475569] tabular-nums">
            {totalMatches} {totalMatches === 1 ? 'locality' : 'localities'} ·{' '}
            {filteredGroups.length} {filteredGroups.length === 1 ? 'region' : 'regions'}
          </span>
          <span className="text-[#CBD5E1]" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={expandAll}
            className="font-semibold text-[#1D4ED8] hover:text-[#0B1B34] transition-colors cursor-pointer whitespace-nowrap"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="font-semibold text-[#475569] hover:text-[#0B1B34] transition-colors cursor-pointer whitespace-nowrap"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Collapsible Regional Accordions */}
      {filteredGroups.length === 0 ? (
        <div className="rounded-2xl bg-[#FBF7F0] border border-[#E6D5A9] p-8 text-center">
          <p className="font-display text-lg font-bold text-[#0B1B34]">
            No exact match for &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1.5 text-sm text-[#475569]">
            We still coordinate Rapido delivery &amp; writer availability across Greater Hyderabad
            and pan-India. Check your exact location directly on WhatsApp.
          </p>
          <a
            href={buildWhatsAppUrl(
              `Hello ${siteConfig.businessName}! I am located near ${query}. Please confirm record writing and delivery availability for my area.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Check &ldquo;{query}&rdquo; on WhatsApp</span>
          </a>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredGroups.map((group, idx) => {
            const isOpen = normalizedQuery ? true : openIds.includes(group.id);
            const surfaceTint =
              idx % 3 === 0
                ? 'bg-[#EEF4FA] border-[#BFDBFE]'
                : idx % 3 === 1
                ? 'bg-[#FBF7F0] border-[#E6D5A9]'
                : 'bg-[#EAF6F5] border-[#99F6E4]';

            return (
              <div
                key={group.id}
                className={`rounded-2xl border overflow-hidden transition-shadow ${
                  isOpen ? 'shadow-md' : 'shadow-xs'
                } ${surfaceTint}`}
              >
                <button
                  type="button"
                  onClick={() => toggleRegion(group.id)}
                  aria-expanded={isOpen}
                  aria-controls={`region-panel-${group.id}`}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/40 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="font-display text-lg font-bold text-[#0B1B34]">
                        {group.region}
                      </h3>
                      <span className="text-xs font-semibold text-[#0D9488] tabular-nums">
                        {group.areas.length} localities
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#475569]">{group.summary}</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0B1B34] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`region-panel-${group.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-2 border-t border-[#0B1B34]/10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                        {group.areas.map((area) => (
                          <a
                            key={area}
                            href={buildWhatsAppUrl(
                              `Hello ${siteConfig.businessName}! I am near ${area} (${group.region}). Please confirm record writing, writer slot, and Rapido delivery availability.`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/85 hover:bg-[#0B1B34] border border-[#0B1B34]/10 text-xs font-semibold text-[#0B1B34] hover:text-white transition-colors"
                          >
                            <MapPin
                              className="w-3.5 h-3.5 text-[#0D9488] group-hover:text-[#D4AF37] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">{area}</span>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-xs text-[#475569] leading-relaxed">
        Delivery note: Exact writer slot, pickup feasibility, and Rapido delivery charges depend on
        order size and drop pin — always confirmed with you directly on WhatsApp (
        <span className="font-semibold text-[#0B1B34] tabular-nums">{siteConfig.displayPhone}</span>
        ) before you confirm the order.
      </p>
    </div>
  );
}
