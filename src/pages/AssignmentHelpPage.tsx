import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle, Search, ArrowRight, BookOpen } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { assignmentHelpCategories } from '../data/servicesData';
import { siteConfig, buildServiceEnquiryUrl, buildWhatsAppUrl } from '../config/siteConfig';

export function AssignmentHelpPage() {
  const [expandedIds, setExpandedIds] = useState<string[]>(['management', 'engineering']);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return assignmentHelpCategories;
    return assignmentHelpCategories.filter(
      (cat) =>
        cat.name.toLowerCase().includes(query) ||
        cat.summary.toLowerCase().includes(query) ||
        cat.subjects.some((subj) => subj.toLowerCase().includes(query)),
    );
  }, [searchTerm]);

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const expandAll = () => setExpandedIds(filteredCategories.map((c) => c.id));
  const collapseAll = () => setExpandedIds([]);

  return (
    <>
      <SeoHead
        title="Assignment Help by Subject – Starting at ₹50 | Record Writing 4YLL Hyderabad"
        description="Subject-wise academic assignment help in Hyderabad across Management, Finance, Nursing, Law, Psychology, Programming, SPSS, Engineering, CS, Math, Science & Commerce. Starting from ₹50."
        keywords="Assignment Writing Services Hyderabad, Academic Assignment Assistance, Engineering Assignments, Nursing Assignments, Management Assignments, Programming Assignments, Statistics SPSS Help"
      />

      {/* Page Header — Deep Navy to Royal Blue */}
      <section className="bg-gradient-to-br from-[#142B52] via-[#1b3a6b] to-[#244A7C] text-[#FFFFFF] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D5A642]">
                Subject-Wise Academic Support · Starting at ₹50 per Assignment
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFFFFF] tracking-tight">
                <span className="text-[#D5A642]">Assignment Help</span> Across All Academic Subjects
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#EAF1FA]/90 leading-relaxed">
                Expand any discipline below to browse supported subjects and send a direct WhatsApp
                enquiry. Starting assignment assistance begins at{' '}
                <span className="text-[#D5A642] font-semibold tabular-nums">₹50</span>; final
                pricing depends on subject, length, format (handwritten or typed), and submission
                date.
              </p>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] text-[#142B52] border border-[#D5A642] px-5 py-4 shrink-0 shadow-lg">
              <p className="text-xs font-semibold text-[#667085]">Assignments Starting Price</p>
              <p className="mt-1 font-display text-2xl font-semibold text-[#142B52] tabular-nums">
                From <span className="text-[#D5A642]">₹50</span> / assignment
              </p>
              <p className="mt-1 text-xs text-[#667085]">
                Exact rate shared upon reviewing requirements
              </p>
            </div>
          </div>

          {/* Search and Expand/Collapse Controls */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by category or subject (e.g., Python, SPSS, Law)..."
                aria-label="Filter assignment categories"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-white/25 text-sm text-[#202938] placeholder:text-[#667085] focus:border-[#D5A642]"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={expandAll}
                className="px-3.5 py-2 rounded-lg bg-[#FFFFFF]/15 border border-white/20 text-xs font-semibold text-[#FFFFFF] hover:bg-[#D5A642] hover:text-[#142B52] transition-colors"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-3.5 py-2 rounded-lg bg-[#FFFFFF]/15 border border-white/20 text-xs font-semibold text-[#FFFFFF] hover:bg-[#D5A642] hover:text-[#142B52] transition-colors"
              >
                Collapse All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Expandable 13 Categories — Pure White background with Soft Blue (#EAF1FA) cards, Navy icons & Gold hover */}
      <section className="py-14 sm:py-16 bg-[#FFFFFF] text-[#202938]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5">
          {filteredCategories.length === 0 ? (
            <div className="rounded-2xl bg-[#EAF1FA] border border-[#142B52]/12 p-10 text-center">
              <p className="text-base font-semibold text-[#142B52]">
                No subject categories matched &ldquo;{searchTerm}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-[#667085]">
                We still support custom academic subjects—message us on WhatsApp directly with your
                syllabus or assignment sheet.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}, I need assignment help for: ${searchTerm}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire About This Subject</span>
              </a>
            </div>
          ) : (
            filteredCategories.map((category, index) => {
              const isOpen = expandedIds.includes(category.id) || searchTerm.trim().length > 0;
              const panelId = `category-panel-${category.id}`;

              return (
                <div
                  key={category.id}
                  className="rounded-2xl bg-[#EAF1FA] border border-[#142B52]/12 hover:border-[#D5A642] transition-colors overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#EAF1FA]/80 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="hidden sm:inline-flex w-10 h-10 rounded-xl bg-[#142B52] text-[#FFFFFF] items-center justify-center shrink-0 mt-0.5">
                        <BookOpen className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#667085]">
                          <span className="font-bold text-[#142B52] tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{category.subjects.length} key subject areas</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-semibold text-[#244A7C]">
                            Starting from ₹50
                          </span>
                        </div>
                        <h2 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#142B52]">
                          {category.name}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-[#667085]">{category.summary}</p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#142B52] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D5A642]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#142B52]/10 bg-[#FFFFFF]"
                    >
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {category.subjects.map((subject) => (
                          <li
                            key={subject}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#EAF1FA]/60 border border-[#142B52]/10 hover:border-[#D5A642] transition-colors px-4 py-3"
                          >
                            <span className="text-sm font-medium text-[#202938]">{subject}</span>
                            <a
                              href={buildServiceEnquiryUrl(subject, `${category.name} Assignment Help`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-[#142B52] hover:text-[#D5A642] whitespace-nowrap shrink-0 transition-colors"
                            >
                              Enquire
                            </a>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 pt-4 border-t border-[#142B52]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-[#667085]">
                          Starting price: ₹50 per assignment. Final pricing depends on word count,
                          diagrams, format, and deadline.
                        </p>
                        <a
                          href={buildServiceEnquiryUrl(
                            `${category.name} Assignment`,
                            'Assignment Help',
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D5A642] text-[#142B52] text-xs font-semibold hover:bg-[#c69734] transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Enquire for {category.name}</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Helpful Distinction Footer Note — Warm Cream */}
      <section className="py-12 bg-[#FFF6E8] border-t border-[#F5EBDD]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] shadow-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#142B52]">
                Need Online Typed Assignments or Practical Records Instead?
              </h2>
              <p className="mt-1.5 text-sm text-[#667085]">
                Explore our separate Online Assignment Assistance page for digital Word/PDF
                submissions, or our Services page for practical lab records.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/online-assignments"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#142B52] text-[#FFFFFF] text-xs font-semibold hover:bg-[#244A7C] transition-colors"
              >
                <span>Online Assignments</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D5A642]" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EAF1FA] border border-[#142B52]/12 text-[#142B52] text-xs font-semibold hover:border-[#D5A642] transition-colors"
              >
                <span>Practical Records</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D5A642]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
