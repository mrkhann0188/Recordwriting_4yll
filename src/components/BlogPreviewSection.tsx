import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { blogArticles } from '../data/blogData';
import { ScrollReveal } from './ScrollReveal';

export function BlogPreviewSection() {
  const featured = blogArticles.slice(0, 4);

  return (
    <section
      id="academic-guides"
      aria-labelledby="academic-guides-heading"
      className="py-16 sm:py-20 bg-[#FFFFFF] text-[#202938]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D5A642]">Latest Updates &amp; Academic Guides</p>
              <h2
                id="academic-guides-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#142B52] tracking-tight"
              >
                Practical Record, Assignment &amp; Documentation Guides
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
                Useful checklists and course-specific formatting guides written for Intermediate,
                Engineering, Pharmacy, MBBS, and Degree students in Hyderabad.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read all {blogArticles.length} guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((article, idx) => (
            <ScrollReveal key={article.slug} delay={idx * 0.04}>
              <article
                className={`h-full rounded-2xl p-6 flex flex-col justify-between border transition-all hover:border-[#D5A642] hover:shadow-md ${
                  idx % 2 === 0
                    ? 'bg-[#FFF6E8] border-[#F5EBDD]'
                    : 'bg-[#EAF1FA] border-[#142B52]/10'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#667085]">
                    <span className="font-semibold text-[#244A7C]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#142B52] leading-snug">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="hover:text-[#244A7C] transition-colors"
                    >
                      {article.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#667085] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#142B52]/10">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#D5A642]" aria-hidden="true" />
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
