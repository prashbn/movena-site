import { siteConfig } from "./site-config.ts";
import { blogPath, type BlogPost } from "./blog.ts";
import { faqAnswerText, faqItems } from "./faq.ts";
import type { FeatureQuestion } from "./platform-features.ts";
import type { PublicRoute } from "./routes.ts";

export type JsonLdValue = Record<string, unknown>;

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.origin}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: `${siteConfig.origin}/`,
  email: siteConfig.email,
  sameAs: Object.values(siteConfig.social),
  identifier: {
    "@type": "PropertyValue",
    propertyID: "ACN",
    value: siteConfig.acn,
  },
} satisfies JsonLdValue;

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.origin}/#website`,
  name: siteConfig.name,
  url: `${siteConfig.origin}/`,
  inLanguage: siteConfig.language,
  publisher: { "@id": organizationStructuredData["@id"] },
} satisfies JsonLdValue;

// Describe the web platform using published capabilities. No invented offers,
// ratings or reviews: this identifies the product, not rich-result eligibility.
export const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${siteConfig.origin}/#software`,
  name: siteConfig.name,
  url: `${siteConfig.origin}/platform/`,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Gym CRM and management software",
  operatingSystem: "Web browser",
  inLanguage: siteConfig.language,
  description:
    "Australian gym CRM and management software for leads, memberships, bookings, payments, programs and multiple locations.",
  publisher: { "@id": organizationStructuredData["@id"] },
  featureList: [
    "Lead capture, follow-up reminders and a funnel by location",
    "Agentic workflows for leads that answer gym enquiries, book confirmed consultations and pass unanswered questions to staff",
    "Follow-up email drafts reviewed and approved before sending",
    "Memberships, class bookings and payments",
    "Member contact imports from CSV with a preview before saving",
    "Coach-built programs, session changes and set logging",
    "Workouts and timers on paired TVs",
    "Read-only booking, lead and member check-in reports in ChatGPT and Claude for approved locations",
    "Multiple locations with location-scoped staff access",
    "Staff tasks and comments on a Kanban board",
  ],
} satisfies JsonLdValue;

export function featurePageStructuredData(route: PublicRoute, questions: readonly FeatureQuestion[]): JsonLdValue {
  const url = `${siteConfig.origin}${route.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${url}#page`,
        url,
        name: route.title,
        description: route.description,
        about: { "@id": softwareStructuredData["@id"] },
        isPartOf: { "@id": websiteStructuredData["@id"] },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: questions.map(({ question, answer }) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Movena", item: `${siteConfig.origin}/` },
          { "@type": "ListItem", position: 2, name: "Platform", item: `${siteConfig.origin}/platform/` },
          { "@type": "ListItem", position: 3, name: route.path === "/gym-crm/" ? "Gym CRM" : "Multi-location", item: url },
        ],
      },
    ],
  };
}

export const blogStructuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Movena Blog",
  description:
    "Practical, carefully sourced articles about training, wellbeing, recovery and performance.",
  url: `${siteConfig.origin}/blog/`,
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
    url: `${siteConfig.origin}/`,
  },
} satisfies JsonLdValue;

export const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faqAnswerText(item),
    },
  })),
} satisfies JsonLdValue;

export function articleStructuredData(post: BlogPost): JsonLdValue {
  const url = new URL(blogPath(post.slug), siteConfig.origin).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: new URL(post.image, siteConfig.origin).toString(),
    datePublished: post.published,
    dateModified: post.modified ?? post.published,
    articleSection: post.category,
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: `${siteConfig.origin}/`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: `${siteConfig.origin}/`,
    },
  };
}

export function serializeJsonLd(value: JsonLdValue): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
