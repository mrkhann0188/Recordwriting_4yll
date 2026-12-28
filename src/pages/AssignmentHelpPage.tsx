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

      {/* Page Header */}
      <section className="bg-[#0B1B34] text-white py-14 sm:py-18 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
                Subject-Wise Academic Support · Starting at ₹50
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
                <span className="italic font-semibold text-[#D4AF37]">Assignment Help</span> Across
                All Academic Subjects
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#EEF4FA] leading-relaxed">
                Expand any discipline below to browse supported subjects and send a direct WhatsApp
                enquiry. Starting assignment assistance begins at{' '}
                <span className="text-[#EAF6F5] font-bold tabular-nums">₹50</span>; final pricing
                depends on subject, length, format (handwritten or typed), and submission date.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F4F7FB] text-[#0B1B34] border-2 border-[#D4AF37] px-6 py-4 shrink-0 shadow-lg">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                Assignments Starting Price
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-[#0D9488] tabular-nums">
                From ₹50 <span className="text-xs font-sans font-normal text-[#475569]">/ assignment</span>
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                Exact rate shared upon reviewing requirements
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by category or subject (Python, SPSS, Law)..."
                aria-label="Filter assignment categories"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white text-sm text-[#0F172A] placeholder:text-[#475569]/80 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={expandAll}
                className="px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/25 hover:border-[#D4AF37] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Collapse All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Expandable 13 Categories */}
      <section className="py-14 sm:py-16 bg-[#F4F7FB] text-[#0F172A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {filteredCategories.length === 0 ? (
            <div className="rounded-2xl bg-[#EEF4FA] border border-[#0B1B34]/12 p-10 text-center">
              <p className="text-base font-bold text-[#0B1B34]">
                No subject categories matched &ldquo;{searchTerm}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-[#475569]">
                We still support custom academic subjects—message us on WhatsApp directly with your
                syllabus or assignment sheet.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}, I need assignment help for: ${searchTerm}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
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
                  className={`rounded-2xl border overflow-hidden transition-all shadow-sm ${
                    isOpen
                      ? 'bg-[#EEF4FA] border-[#0B1B34]/30 shadow-md'
                      : 'bg-[#EEF4FA]/75 border-[#0B1B34]/12 hover:bg-[#EEF4FA]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <span className="hidden sm:inline-flex w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] items-center justify-center shrink-0 mt-0.5">
                        <BookOpen className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#475569]">
                          <span className="text-[#0D9488] tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{category.subjects.length} subject areas</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums text-[#0B1B34]">From ₹50</span>
                        </div>
                        <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0B1B34]">
                          {category.name}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-[#0F172A]/85">{category.summary}</p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0B1B34] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0D9488]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#0B1B34]/12 bg-[#F8F5EE]"
                    >
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {category.subjects.map((subject) => (
                          <li
                            key={subject}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F7FB] border border-[#0B1B34]/15 hover:border-[#D4AF37] px-4 py-3 shadow-sm transition-colors"
                          >
                            <span className="text-sm font-semibold text-[#0B1B34]">{subject}</span>
                            <a
                              href={buildServiceEnquiryUrl(subject, `${category.name} Assignment Help`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-bold text-[#0D9488] hover:underline whitespace-nowrap shrink-0"
                            >
                              Enquire &rarr;
                            </a>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 pt-4 border-t border-[#0B1B34]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-[#475569]">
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
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Enquire {category.name}</span>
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

      {/* Distinction Footer Note */}
      <section className="py-12 bg-[#F8F5EE] border-t border-[#EAF6F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#F1F5F9] border border-[#0B1B34]/15 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B1B34]">
                Need Online Typed Assignments or Practical Records Instead?
              </h2>
              <p className="mt-1.5 text-sm text-[#0F172A]/85">
                Explore our separate Online Assignment Assistance page for digital Word/PDF
                submissions, or our Services page for practical lab records.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/online-assignments"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors"
              >
                <span>Online Assignments</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1B34] hover:bg-[#071224] text-white text-xs font-semibold transition-colors"
              >
                <span>Practical Records</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
