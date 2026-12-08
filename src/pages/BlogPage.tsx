import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { blogArticles, type BlogArticle } from '../data/blogData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from '../components/ScrollReveal';

const categories: Array<'All' | BlogArticle['category']> = [
  'All',
  'Intermediate',
  'Engineering',
  'Pharmacy',
  'Medical',
  'Assignments',
  'Guides',
];

const blogCardBgs = [
  'bg-[#F2DCE6]',
  'bg-[#DDE5F1]',
  'bg-[#E9DFF0]',
];

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | BlogArticle['category']>('All');

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'All') return blogArticles;
    return blogArticles.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <SeoHead
        title="Academic Guides & Updates – Record Writing & Assignment Tips | Record Writing 4YLL"
        description="Practical guides for Hyderabad students covering Intermediate MPC & BiPC records, Engineering & Pharmacy lab manuals, MBBS practical records, handwritten assignments, and academic documentation."
        keywords="Intermediate MPC Record Writing Hyderabad, BiPC Practical Records, Engineering Lab Record Assistance, Pharmacy Record Writing Services, MBBS Practical Record Assistance, How to Prepare Practical Records"
      />

      {/* Header — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-14 sm:py-18 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
                {siteConfig.businessName} · Blog &amp; Academic Guides
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F0E8] tracking-tight">
                Practical Record &amp; <span className="text-[#F2DCE6]">Academic Guides</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#DDE5F1] leading-relaxed">
                Straightforward, course-specific checklists and preparation guides for students in
                Hyderabad across Intermediate, Engineering, Pharmacy, MBBS, Degree, and PG streams.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hello ${siteConfig.businessName}, I would like to enquire about your record writing or academic services.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter academic guides by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D94F87] text-[#FFFFFF] shadow-sm'
                      : 'bg-[#F7F0E8]/12 text-[#F7F0E8] border border-[#C5A46D]/30 hover:bg-[#F7F0E8]/22'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Grid — Warm Cream (#F7F0E8) with Coloured Alternating Cards */}
      <section className="py-14 sm:py-16 bg-[#F7F0E8] text-[#302B32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <ScrollReveal key={article.slug} delay={Math.min(idx * 0.04, 0.2)}>
                <article
                  className={`h-full rounded-2xl ${blogCardBgs[idx % blogCardBgs.length]} border border-[#17243D]/15 p-6 shadow-sm hover:border-[#C5A46D] hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#625966]">
                      <span className="font-bold text-[#D94F87]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-semibold text-[#17243D] leading-snug">
                      <Link
                        to={`/blog/${article.slug}`}
                        className="hover:text-[#D94F87] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-sm text-[#302B32] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#17243D]/12 flex items-center justify-between gap-3">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
