import type { Metadata } from "next";
import { origin, type Tool } from "./catalog";

export const brand = "Awesome SEO Tools";
export const homeTitle = "SEO Tools Directory for Keyword Research, Audits & Analytics";
export const description = "Compare SEO tools for keyword research, technical audits and backlinks. Review step-by-step guides to SE Ranking, Whitespark and Ahrefs Keyword Generator.";
export function metadataFor(title: string, text: string, path: string): Metadata {
  const url = origin + path;
  const image = origin + "/api/og?title=" + encodeURIComponent(title.split(" | ")[0]);
  return {
    title, description: text,
    alternates: { canonical: url, types: { "application/rss+xml": origin + "/feed.xml" } },
    openGraph: { type: "website", title, description: text, siteName: brand, url, locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description: text, images: [image] },
  };
}

const publisher = {
  "@type": "Person", "@id": origin + "/#publisher", name: "zhuima", url: "https://github.com/zhuima",
  sameAs: ["https://x.com/ilovek8s"],
};
const project = {
  "@type": ["Project", "Organization"], "@id": origin + "/#project",
  name: brand, url: origin + "/", logo: origin + "/logo.png",
  description: "An independent SEO tools directory maintained by zhuima.",
  member: { "@id": publisher["@id"] },
  contactPoint: { "@type": "ContactPoint", contactType: "Directory feedback", url: "https://tally.so/r/w7WWja" },
};
export const website = {
  "@type": "WebSite", "@id": origin + "/#website", name: brand, url: origin + "/",
  inLanguage: "en", description, publisher: { "@id": project["@id"] }, maintainer: { "@id": publisher["@id"] },
};
export function Schema({ nodes }: { nodes: Record<string, unknown>[] }) {
  const value = JSON.stringify({ "@context": "https://schema.org", "@graph": [publisher, project, website, ...nodes] })
    .replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: value }} />;
}
export function breadcrumbs(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList", "@id": origin + items[items.length - 1][1] + "#breadcrumb",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem", name, position: i + 1, item: origin + path,
    })),
  };
}
export function collection(title: string, path: string, items: Tool[], faq: { question: string; answer: string }[]) {
  const url = origin + path;
  return [
    { "@type": "CollectionPage", "@id": url, url, name: title, inLanguage: "en",
      isPartOf: { "@id": website["@id"] }, mainEntity: { "@id": url + "#directory" } },
    { "@type": "ItemList", "@id": url + "#directory", name: title, numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem", name: item.title, position: i + 1, url: origin + item.path,
      })) },
    { "@type": "FAQPage", "@id": url + "#faq", isPartOf: { "@id": url },
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })) },
  ];
}
