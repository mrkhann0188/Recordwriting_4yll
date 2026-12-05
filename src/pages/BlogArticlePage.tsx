import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { blogArticles, getBlogArticleBySlug } from '../data/blogData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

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

      {/* Article Hero — Deep Navy to Royal Blue */}
      <section className="bg-gradient-to-br from-[#142B52] via-[#1b3a6b] to-[#244A7C] text-[#FFFFFF] py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D5A642] hover:text-[#FFFFFF] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Academic Guides</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#EAF1FA]/85">
            <span className="font-semibold text-[#D5A642]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Hyderabad, Telangana</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FFFFFF] leading-tight tracking-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#EAF1FA]/90 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Readable Editorial Article Body — Pure White (#FFFFFF) */}
      <article className="py-12 sm:py-16 bg-[#FFFFFF] text-[#202938]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#142B52] tracking-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((para) => (
                <p key={para} className="text-base text-[#202938]/90 leading-[1.78]">
                  {para}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 rounded-2xl bg-[#FFF6E8] border border-[#F5EBDD] p-5 sm:p-6 space-y-3 text-sm sm:text-base text-[#202938]">
                  {sec.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#D5A642] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Article Action Box — Deep Navy */}
          <div className="rounded-2xl bg-[#142B52] text-[#FFFFFF] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#D5A642]">Need Help Before Your Deadline?</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
                Enquire Directly with {siteConfig.businessName}
              </h3>
              <p className="mt-2 text-sm text-[#EAF1FA]/85 leading-relaxed">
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
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              <Link
                to={article.relatedServicePath}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#FFFFFF]/12 text-[#FFFFFF] text-xs sm:text-sm font-medium hover:bg-[#FFFFFF]/20 transition-colors whitespace-nowrap"
              >
                <span>{article.relatedServiceLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D5A642]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Guides — Soft Blue (#EAF1FA) */}
      <section className="py-12 sm:py-16 bg-[#EAF1FA] text-[#202938] border-t border-[#142B52]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B52]">
              More Academic Guides
            </h2>
            <Link
              to="/blog"
              className="text-xs sm:text-sm font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors"
            >
              View all guides
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="rounded-2xl bg-[#FFFFFF] border border-[#142B52]/12 p-5 hover:border-[#D5A642] shadow-sm transition-all block"
              >
                <p className="text-xs font-semibold text-[#244A7C]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#142B52]">
                  {item.shortTitle}
                </h3>
                <p className="mt-1.5 text-xs text-[#667085] line-clamp-2">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
