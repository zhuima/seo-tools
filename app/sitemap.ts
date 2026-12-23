import type { MetadataRoute } from "next";
import { editorialDate, categories, getCatalog, origin } from "@/app/lib/catalog";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tools = await getCatalog();
  return [
    { url: origin + "/", lastModified: editorialDate },
    { url: origin + "/privacy", lastModified: "2024-05-27" },
    ...categories.map(tag => ({ url: origin + "/categories/" + tag, lastModified: editorialDate })),
    ...tools.map(tool => ({ url: origin + tool.path, lastModified: tool.modified })),
  ];
}
