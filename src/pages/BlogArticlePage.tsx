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

      {/* Article Hero */}
      <section className="bg-gradient-to-b from-[#0a1730] to-[#071124] border-b border-white/10 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Academic Guides</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span className="font-semibold text-amber-300">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Hyderabad, Telangana</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-white leading-tight tracking-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Readable Editorial Article Body (Crisp White Canvas) */}
      <article className="py-12 sm:py-16 bg-white text-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#071124] tracking-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((para) => (
                <p
                  key={para}
                  className="text-base text-slate-700 leading-[1.75]"
                >
                  {para}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 rounded-2xl bg-[#f8fafc] border border-slate-200 p-5 sm:p-6 space-y-3 text-sm sm:text-base text-slate-700">
                  {sec.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1d4ed8] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Article Action Box */}
          <div className="rounded-2xl bg-[#071124] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-amber-300">Need Help Before Your Deadline?</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                Enquire Directly with {siteConfig.businessName}
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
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
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              <Link
                to={article.relatedServicePath}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-white/10 text-white text-xs sm:text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <span>{article.relatedServiceLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Guides */}
      <section className="py-12 sm:py-16 bg-[#f8fafc] text-slate-900 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#071124]">
              More Academic Guides
            </h2>
            <Link
              to="/blog"
              className="text-xs sm:text-sm font-semibold text-[#1d4ed8] hover:text-[#071124]"
            >
              View all guides
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#1d4ed8]/45 transition-colors block"
              >
                <p className="text-xs font-semibold text-[#1d4ed8]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#071124]">
                  {item.shortTitle}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
