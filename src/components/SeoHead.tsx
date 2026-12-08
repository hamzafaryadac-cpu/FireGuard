import { useEffect } from 'react';
import { SITE_CONFIG } from '@/content/site';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  schemaType?: 'LocalBusiness' | 'Service' | 'Product' | 'Article';
  schemaData?: Record<string, unknown>;
}

export function SeoHead({
  title,
  description,
  path = '/',
  schemaType = 'LocalBusiness',
  schemaData,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('Fire Guard') ? title : `${title} | Fire Guard`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : SITE_CONFIG.siteUrl;
    const canonicalUrl = `${origin}${path}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.brandName,
      description:
        'Professional fire safety service company supplying certified fire-fighting hardware, installations, inspections, and preventive maintenance.',
      url: origin,
      telephone: SITE_CONFIG.phoneDisplay,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.address,
      },
      areaServed: SITE_CONFIG.coverageArea,
    };

    const serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Fire Protection Engineering, Equipment Supply & Maintenance',
      provider: {
        '@type': 'LocalBusiness',
        name: SITE_CONFIG.brandName,
      },
      areaServed: SITE_CONFIG.coverageArea,
      description,
    };

    const graph = [localBusinessSchema, serviceSchema];
    if (schemaData) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': schemaType,
        ...schemaData,
      } as never);
    }

    let scriptEl = document.getElementById('fireguard-jsonld') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'fireguard-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(graph);
  }, [title, description, path, schemaType, schemaData]);

  return null;
}
