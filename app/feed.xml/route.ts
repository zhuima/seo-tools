import { getCatalog, origin } from "@/app/lib/catalog";
import { brand, description } from "@/app/lib/seo";

export const revalidate = 3600;

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const tools = (await getCatalog()).slice().sort((a, b) => b.lastEditTime.localeCompare(a.lastEditTime));
  const items = tools.slice(0, 25).map(tool => {
    const url = escape(origin + tool.path);
    return "<item><title>" + escape(tool.title) + "</title><link>" + url + "</link><guid>" + url +
      "</guid><description>" + escape(tool.description) + "</description><pubDate>" +
      new Date(tool.lastEditTime).toUTCString() + "</pubDate></item>";
  });
  const xml = '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>' + brand +
    "</title><link>" + origin + "/</link><description>" + escape(description) +
    "</description><language>en</language>" + items.join("") + "</channel></rss>";
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
