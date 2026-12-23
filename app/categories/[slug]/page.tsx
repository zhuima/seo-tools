import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Home from "@/app/components/Home";
import { categories } from "@/app/lib/catalog";
import { guides } from "@/app/lib/guides";
import { brand, metadataFor } from "@/app/lib/seo";

type Props = { params: { slug: string } };
export const revalidate = 3600;
export function generateStaticParams() { return categories.map(slug => ({ slug })); }

export function generateMetadata({ params: { slug } }: Props): Metadata {
  if (slug.startsWith("query-")) return {
    title: "Search results | " + brand, robots: { index: false, follow: true },
  };
  if (!categories.includes(slug)) return {};
  const guide = guides[slug];
  return metadataFor(guide.name + " | " + brand, guide.intro, "/categories/" + slug);
}

export default function CategoryPage({ params: { slug } }: Props) {
  if (slug.startsWith("query-")) {
    let query = slug.slice(6);
    try { query = decodeURIComponent(query); } catch { /* Preserve literal percent signs. */ }
    query = query.trim();
    if (!query) redirect("/");
    return <Home query={query} />;
  }
  if (!categories.includes(slug)) notFound();
  return <Home slug={slug} />;
}
