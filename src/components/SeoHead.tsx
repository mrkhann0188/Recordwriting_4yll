import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  keywords,
  ogType = 'website',
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const ogImageUrl = `${window.location.origin}${siteConfig.logoPath}`;

    upsertMetaTag('meta[name="description"]', 'name', 'description', description);
    upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', siteConfig.businessName);
    upsertMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);

    upsertMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    if (keywords) {
      upsertMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Manage page-specific JSON-LD structured data cleanly
    const existingScript = document.getElementById('rw4yll-page-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'rw4yll-page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const dynamicScript = document.getElementById('rw4yll-page-jsonld');
      if (dynamicScript) {
        dynamicScript.remove();
      }
    };
  }, [title, description, keywords, ogType, jsonLd]);

  return null;
}
