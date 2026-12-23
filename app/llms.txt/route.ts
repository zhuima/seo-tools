import { categories, origin, getCatalog } from "@/app/lib/catalog";
import { guides } from "@/app/lib/guides";
import { brand } from "@/app/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const tools = await getCatalog();
  const lines = [
    "# " + brand, "",
    "> Independent English directory of " + tools.length + " SEO tools, browser extensions and guides. Curated by zhuima.",
    "", "## Using the directory", "",
    "- [Choosing a tool](" + origin + "/#compare): Choose a tool for research, crawling, performance or analytics.",
    "- [FAQ](" + origin + "/#faq): Understand impressions, clicks, indexing and citations.",
    "- [Sitemap](" + origin + "/sitemap.xml): All category and resource pages.",
    "- [RSS](" + origin + "/feed.xml): Recently updated listings.",
    "", "For current features, pricing or usage limits, follow the original publisher link on each resource page. Advertising is separate from editorial listings.",
    "", "## Categories", "",
    ...categories.map(tag => "- [" + guides[tag].name + "](" + origin + "/categories/" + tag + "): " + guides[tag].intro),
    "", "## Resource pages", "",
    ...tools.map(t => "- [" + t.title.replace(/[\[\]\r\n]/g, " ") + "](" + origin + t.path + "): " + t.tags.map(tag => guides[tag].name).join(", ")),
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
