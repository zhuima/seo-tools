import { cache } from "react";
import { unstable_cache } from "next/cache";
import { NotionToMarkdown } from "notion-to-md";
import notion from "@/app/utils/notionClient";
import { tabMap } from "@/app/config/tabMap";
import type { Item } from "@/app/types/posts";
import snapshot from "./snapshot.json";
import notes from "./notes.json";
import { editorial } from "./editorial";

export const origin = "https://seo.chuhai.tools";
export const categories = Object.values(tabMap);
type Row = Omit<(typeof snapshot)[number], "demo" | "icon" | "coverImage"> & { icon: string | null; coverImage: string | null; demo: string | null; pageId?: string };
export const editorialDate = "2026-12-23";
export type Tool = Row & { path: string; modified: string };

function web(url?: string | null) {
  url = url?.trim();
  if (!url || !/^https?:\/\//i.test(url)) return null;
  try {
    const target = new URL(url);
    return target.username || target.password ? null : url;
  } catch { return null; }
}

const loadNotion = unstable_cache(async () => {
  const rows: Row[] = [];
  let cursor: string | undefined;
  do {
    const result = await notion.databases.query({
      database_id: process.env.DATABASE_ID!,
      filter: { property: "Tags", multi_select: { is_not_empty: true } },
      sorts: [{ property: "Date", direction: "descending" }],
      start_cursor: cursor,
    });
    for (const page of result.results) {
      if (page.object !== "page" || !("last_edited_time" in page) || !("properties" in page)) continue;
      const p = (page as unknown as Item).properties;
      rows.push({
        pageId: page.id, lastEditTime: page.last_edited_time,
        slug: p.Slug?.rich_text?.[0]?.plain_text || "",
        title: p.Title?.title?.[0]?.plain_text || "",
        description: p.Description?.rich_text?.map(part => part.plain_text).join("") || "",
        link: p.Link?.url, tags: p.Tags?.multi_select?.map(tag => tag.name) || [],
        icon: p.Icon?.url, coverImage: p.CoverImage?.url, demo: p.Demo?.url,
        isFree: p.IsFree?.checkbox, isFire: p.IsFire?.checkbox,
      });
    }
    cursor = result.next_cursor || undefined;
  } while (cursor);
  if (!rows.length) throw new Error("Empty tools directory");
  return rows;
}, ["seo-tools-directory-v1"], { revalidate: 3600 });

const original = new Map(snapshot.map(row => [row.link, row]));
function normalize(rows: Row[]) {
  const byLink = new Map<string, Tool>();
  const paths = new Set<string>();
  for (const record of rows) {
    // Imported Notion URL fields may include leading spaces. Normalize before
    // validation, deduplication and editorial lookups, including cached rows.
    const link = web(record.link);
    if (!link) continue;
    const row = { ...record, link };
    const tags = row.tags.map(name => tabMap[name]).filter(tag => categories.includes(tag));
    if (!tags.length || !row.title || !row.slug) continue;
    const existing = byLink.get(row.link);
    if (existing) {
      existing.tags = Array.from(new Set([...existing.tags, ...tags]));
      continue;
    }
    // Preserve the established toolbar URL when the suite and extension share a slug.
    let slug = row.slug.trim().replace(/\s+/g, "-");
    if (slug === "ahrefs" && row.link === "https://ahrefs.com/") slug = "ahrefs-suite";
    if (!/^[\w.-]+$/.test(slug)) continue;
    const base = slug;
    for (let i = 2; paths.has(slug); i++) slug = base + "-" + i;
    paths.add(slug);
    // New edits in the owner's database supersede the editorial copy.
    const source = original.get(row.link);
    const copy = source && row.lastEditTime <= source.lastEditTime ? editorial[row.link] : undefined;
    byLink.set(row.link, {
      ...row, tags, slug, path: "/tools/about-" + slug,
      link: row.link === "https://www.woorank.com/en/privacy" ? "https://www.woorank.com/en/extension" : row.link,
      title: copy?.title || row.title, description: copy?.description || row.description.trim(),
      modified: copy ? editorialDate : row.lastEditTime,
      demo: web(row.demo), icon: web(row.icon), coverImage: web(row.coverImage),
    });
  }
  return Array.from(byLink.values());
}

export const getCatalog = cache(async function getCatalog() {
  if (process.env.NOTION_TOKEN && process.env.DATABASE_ID) {
    try {
      const tools = normalize(await loadNotion());
      if (tools.length) return tools;
    } catch {
      console.warn("Notion unavailable. Using the published directory snapshot.");
    }
  }
  return normalize(snapshot);
});

const loadNotes = unstable_cache(async (pageId: string) => {
  const converter = new NotionToMarkdown({ notionClient: notion });
  return converter.toMarkdownString(await converter.pageToMarkdown(pageId)).parent || "";
}, ["seo-tools-markdown-v1"], { revalidate: 3600 });

export async function getNotes(item: Tool) {
  const fallback = (notes as Record<string, string>)[item.path] || "";
  if (!item.pageId) return fallback;
  if (original.get(item.link)?.lastEditTime === item.lastEditTime) return fallback;
  try { return await loadNotes(item.pageId); } catch { return fallback; }
}
