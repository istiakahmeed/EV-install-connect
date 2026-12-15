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
    "@id": `${siteConfig.domain}/#organization`,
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
    knowsAbout: [
      "UK EV charger installation",
      "OZEV authorised installers",
      "BS 7671 18th Edition Section 722",
      "NICEIC, NAPIT, ECA, and SELECT electrical schemes",
      "UK Distribution Network Operators (DNO)",
      "Smart EV home charging and solar diversion",
      "Workplace Charging Scheme (WCS)",
    ],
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
    "@id": `${siteConfig.domain}/#website`,
    name: siteConfig.name,
    url: siteConfig.domain,
    inLanguage: "en-GB",
    publisher: {
      "@id": `${siteConfig.domain}/#organization`,
    },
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
  const bodyWords = [
    guide.directAnswer,
    ...guide.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets ?? []),
    ]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    articleSection: guide.category,
    inLanguage: "en-GB",
    wordCount: bodyWords,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    image: `${siteConfig.domain}/opengraph-image`,
    ...(guide.keywords?.length ? { keywords: guide.keywords.join(", ") } : {}),
    citation: guide.sources.map((s) => s.url),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#article-headline", "#quick-answer"],
    },
    author: {
      "@type": "Organization",
      name: guide.authorName,
      url: siteConfig.domain,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.domain,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.domain}/icon.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.domain}/guides/${guide.slug}`,
    },
  };
}

export function buildHowToJsonLd(guide: GuideArticle) {
  if (!guide.howToSteps || guide.howToSteps.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.title,
    description: guide.directAnswer,
    inLanguage: "en-GB",
    step: guide.howToSteps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: step.text,
    })),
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
    ...(installer.contact.phoneDisplay
      ? { telephone: installer.contact.phoneDisplay }
      : {}),
    ...(installer.contact.websiteUrl
      ? { sameAs: [installer.contact.websiteUrl] }
      : {}),
    areaServed: installer.serviceAreas,
    address: {
      "@type": "PostalAddress",
      addressLocality: installer.cityName,
      addressRegion: installer.region,
      addressCountry: "GB",
    },
  };
}
