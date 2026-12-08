import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { blogArticles, getBlogArticleBySlug } from '../data/blogData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const relatedCardBgs = [
  'bg-[#F2DCE6]',
  'bg-[#DDE5F1]',
  'bg-[#E7E0D5]',
];

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getBlogArticleBySlug(slug) : undefined;

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return blogArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  }, [article]);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    author: {
      '@type': 'Organization',
      name: siteConfig.businessName,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.businessName,
    },
  };

  return (
    <>
      <SeoHead
        title={`${article.shortTitle} | ${siteConfig.businessName}`}
        description={article.metaDescription}
        keywords={article.keywords}
        ogType="article"
        jsonLd={articleJsonLd}
      />

      {/* Article Hero — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-12 sm:py-16 border-b border-[#C5A46D]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A46D] hover:text-[#F2DCE6] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Academic Guides</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#DDE5F1]">
            <span className="font-semibold text-[#F2DCE6]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Hyderabad, Telangana</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F7F0E8] leading-tight tracking-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#DDE5F1] leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Readable Editorial Article Body — Warm Cream (#F7F0E8) */}
      <article className="py-12 sm:py-16 bg-[#F7F0E8] text-[#302B32]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17243D] tracking-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((para) => (
                <p key={para} className="text-base text-[#302B32] leading-[1.78]">
                  {para}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-xs p-5 sm:p-6 space-y-3 text-sm sm:text-base text-[#302B32]">
                  {sec.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#D94F87] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Article Action Box — Deep Navy (#17243D) */}
          <div className="rounded-2xl bg-[#17243D] text-[#F7F0E8] border border-[#C5A46D]/35 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
                Need Help Before Your Deadline?
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F7F0E8]">
                Enquire Directly with {siteConfig.businessName}
              </h3>
              <p className="mt-2 text-sm text-[#DDE5F1] leading-relaxed">
                Records starting at ₹400 (24-hour delivery for one 100-page record) and assignments
                starting at ₹50 (delivered in hours). Send your syllabus photos on WhatsApp for a
                clear upfront quote.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.businessName}, I just read your guide on "${article.shortTitle}" and would like to enquire about ${article.whatsappTopic}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              <Link
                to={article.relatedServicePath}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F7F0E8]/12 border border-[#C5A46D]/30 text-[#F7F0E8] text-xs sm:text-sm font-medium hover:bg-[#F7F0E8]/20 transition-colors whitespace-nowrap"
              >
                <span>{article.relatedServiceLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Guides — Soft Lavender (#E9DFF0) */}
      <section className="py-12 sm:py-16 bg-[#E9DFF0] text-[#302B32] border-t border-[#17243D]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#17243D]">
              More Academic Guides
            </h2>
            <Link
              to="/blog"
              className="text-xs sm:text-sm font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
            >
              View all guides →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((item, idx) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className={`rounded-2xl ${relatedCardBgs[idx % relatedCardBgs.length]} border border-[#17243D]/15 p-5 hover:border-[#C5A46D] shadow-sm hover:shadow-md transition-all block`}
              >
                <p className="text-xs font-bold text-[#D94F87]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#17243D]">
                  {item.shortTitle}
                </h3>
                <p className="mt-1.5 text-xs text-[#302B32] line-clamp-2">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
