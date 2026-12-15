import { siteConfig } from "@/config/site";
import type { GuideArticle } from "@/types/guide";
import type { InstallerRecord } from "@/types/installer";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.domain,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.domain}/icon.svg`,
    },
    image: `${siteConfig.domain}/opengraph-image`,
    description: siteConfig.description,
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.contactEmail,
      areaServed: "GB",
      availableLanguage: "English",
    },
  };
}

export function buildItemListJsonLd(
  name: string,
  items: Array<{ name: string; href: string; description?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: item.href.startsWith("http")
        ? item.href
        : `${siteConfig.domain}${item.href}`,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.domain,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.domain}/installers?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.href.startsWith("http")
        ? item.href
        : `${siteConfig.domain}${item.href}`,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(guide: GuideArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Organization",
      name: guide.authorName,
      url: siteConfig.domain,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.domain,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.domain}/guides/${guide.slug}`,
    },
  };
}

/**
 * Only emit LocalBusiness structured data for non-demo verified real business records.
 * Never emit LocalBusiness JSON-LD for demonstration profiles or unverified attributes.
 */
export function buildLocalBusinessJsonLd(installer: InstallerRecord) {
  if (installer.isDemoRecord) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "ElectricalContractor",
    name: installer.name,
    description: installer.shortDescription,
    url: `${siteConfig.domain}/installers/${installer.slug}`,
    areaServed: installer.serviceAreas,
    address: {
      "@type": "PostalAddress",
      addressLocality: installer.cityName,
      addressRegion: installer.region,
      addressCountry: "GB",
    },
  };
}
