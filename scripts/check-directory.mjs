// node scripts/check-directory.mjs [http://127.0.0.1:3212 | https://seo.chuhai.tools]
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = new URL(process.argv[2] || "http://127.0.0.1:3212");
const origin = "https://seo.chuhai.tools";
const promotion = "https://www.gamsgo.com/share/5zGER";
const failures = [];

async function read(path, status = 200, destination) {
  const url = new URL(path, base);
  assert.equal(url.origin, base.origin, path);
  const response = await fetch(url, { signal: AbortSignal.timeout(30000), redirect: "manual" });
  assert.equal(response.status, status, path + " HTTP " + response.status + ", expected " + status);
  if (destination) {
    const location = response.headers.get("location");
    assert(location && new URL(location, url).href === new URL(destination, url).href,
      path + " redirected to " + location + ", expected " + destination);
  }
  return response.text();
}

async function check(label, run) {
  try {
    await run();
  } catch (error) {
    failures.push(label + "  " + error.message);
  }
}

function markup(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
}

function tags(html, name) {
  return [...html.matchAll(new RegExp("<" + name + "\\b[^>]*>", "gi"))].map(([tag]) =>
    Object.fromEntries([...tag.matchAll(/\s([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value])));
}

function robots(html) {
  return tags(html, "meta").filter(tag => tag.name === "robots").map(tag => tag.content).join(", ");
}

const sitemap = await read("/sitemap.xml");
assert.match(sitemap, /<urlset\b/);
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, text]) => {
  const url = new URL(text);
  assert.equal(text, origin + url.pathname, "Unexpected sitemap entry: " + text);
  assert(!url.pathname.startsWith("/categories/query-"), text);
  return url.pathname;
});
const all = new Set(paths);
assert.equal(paths.length, all.size, "Duplicate sitemap entries");
assert(all.has("/") && all.has("/privacy"), "Missing home or privacy page");
const directories = paths.filter(path => path.startsWith("/categories/"));
const tools = paths.filter(path => path.startsWith("/tools/about-"));
assert(directories.length && tools.length, "Empty category or tool list");
const baseline = JSON.parse(await readFile(new URL("../app/lib/snapshot.json", import.meta.url), "utf8"));
const destinations = new Set(baseline.map(row => row.link.trim()));
assert(tools.length >= destinations.size, "Fewer tools than published destinations in the snapshot");
for (const row of baseline) {
  const path = "/tools/about-" + row.slug.trim().replace(/\s+/g, "-");
  assert(all.has(path), "Previously published tool missing from sitemap: " + path);
}

await check("/robots.txt", async () => {
  const rules = await read("/robots.txt");
  assert.match(rules, /^User-agent:\s*\*\s*$/im);
  assert.match(rules, /^Allow:\s*\/\s*$/im);
  assert(!/^Disallow:\s*\/\s*$/im.test(rules), "Global disallow");
  assert(rules.includes("Sitemap: " + origin + "/sitemap.xml"), "Missing sitemap reference");
});

await check("/llms.txt", async () => {
  const llms = await read("/llms.txt");
  for (const path of ["/sitemap.xml", "/feed.xml", ...directories, ...tools]) {
    assert(llms.includes("(" + origin + path + ")"), "Missing " + path);
  }
});

await check("/feed.xml", async () => {
  const feed = await read("/feed.xml");
  assert.match(feed, /<rss\b[^>]*>[\s\S]*<channel>[\s\S]*<\/channel>\s*<\/rss>/);
  const links = new Set();
  for (const [, item] of feed.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const link = item.match(/<link>(.+?)<\/link>/)?.[1];
    assert(link && link.startsWith(origin + "/tools/about-") && all.has(link.slice(origin.length)), "Invalid RSS link " + link);
    assert(!links.has(link) && item.includes("<guid>" + link + "</guid>"), "Invalid RSS guid " + link);
    assert.match(item, /<title>[^<]+<\/title>/);
    assert(Number.isFinite(Date.parse(item.match(/<pubDate>(.+?)<\/pubDate>/)?.[1])), "Missing or invalid pubDate");
    links.add(link);
  }
  assert(links.size > 0, "Empty RSS feed");
});

const titles = new Set();
const descriptions = new Set();
const listed = new Set();
async function checkPage(path) {
  const html = await read(path);
  const page = markup(html);
  const url = origin + path;
  const meta = tags(page, "meta");
  const links = tags(page, "link");
  assert.deepEqual(links.filter(tag => tag.rel === "canonical").map(tag => tag.href), [url]);
  assert(meta.some(tag => tag.property === "og:url" && tag.content === url), "Incorrect og:url");
  assert(!/\bnoindex\b/i.test(robots(page)), "Sitemap page marked noindex");
  const headings = [...page.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert(headings.length === 1 && headings[0][1].replace(/<[^>]+>/g, "").trim(), "Expected one visible h1");
  const title = page.match(/<title>(.+?)<\/title>/)?.[1]?.trim();
  const description = meta.find(tag => tag.name === "description")?.content?.trim();
  assert(title && !titles.has(title), "Empty or duplicate title: " + title);
  assert(description && !descriptions.has(description), "Empty or duplicate description: " + description);
  titles.add(title);
  descriptions.add(description);
  const anchors = tags(page, "a");
  const ads = anchors.filter(tag => tag.href === promotion);
  assert.equal(ads.length, path === "/" ? 3 : 2, "Unexpected GamsGo link count");
  assert(ads.every(tag => /\bsponsored\b/.test(tag.rel) && /\bnofollow\b/.test(tag.rel)), "Missing sponsored or nofollow");
  assert(!page.includes("xiaobaot.best"), "Obsolete promotion");
  const placements = [...page.matchAll(/<(?:div|aside)\b[^>]*data-nosnippet[^>]*>[\s\S]*?<\/a>/gi)]
    .map(([html]) => html).filter(html => html.includes(promotion));
  assert.equal(placements.length, ads.length, "Missing promotion wrapper");
  for (const placement of placements) {
    assert(placement.includes("Sponsored") && placement.includes("GamsGo"), "Missing English ad label");
    assert(!/\p{Script=Han}|lang="zh/iu.test(placement), "Non-English GamsGo promotion");
  }
  if (path === "/") {
    assert(page.includes("View GamsGo deals") && page.includes("USD"), "Missing English deal details");
  }
  const graph = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    .flatMap(([, body]) => JSON.parse(body)["@graph"] || []);
  assert(graph.some(node => node["@type"] === "WebSite"), "Missing WebSite JSON-LD");
  assert(graph.some(node => /^(CollectionPage|WebPage)$/.test(node["@type"]) && node.url === url), "Missing page JSON-LD");
  if (path === "/" || path.startsWith("/categories/")) {
    const items = graph.find(node => node["@type"] === "ItemList");
    assert(items && items.numberOfItems === items.itemListElement.length, "Incorrect ItemList");
    assert(graph.some(node => node["@type"] === "FAQPage" && node.mainEntity.length), "Missing FAQPage");
    for (const item of items.itemListElement) {
      const target = new URL(item.url).pathname;
      assert(item.url === origin + target && all.has(target), "Unknown listing " + item.url);
      assert(anchors.some(tag => tag.href === target), "Missing visible listing " + target);
      listed.add(target);
    }
  }
}

const queue = paths.values();
async function worker() {
  for (const path of queue) await check(path, () => checkPage(path));
}
await Promise.all([worker(), worker(), worker()]);
const missing = tools.filter(path => !listed.has(path));
if (missing.length) failures.push("Missing from directory: " + missing.join(", "));

await check("Legacy image guide", async () => {
  for (let request = 0; request < 2; request++) {
    await read("/tools/about-google%20image%20docs", 308, "/tools/about-google-image-docs");
  }
});
await check("Multiword search", async () => {
  const results = "/categories/query-keyword%20research";
  await read("/?query=keyword%20research", 307, results);
  const page = markup(await read(results));
  assert(/\bnoindex\b/i.test(robots(page)), "Search results should be noindex");
  assert(tags(page, "a").some(tag => tools.includes(tag.href)), "No matching tool links");
});
await check("Empty search results", async () => {
  const page = markup(await read("/categories/query-no-such-entry-90544"));
  assert(page.includes("No matching tools") && /\bnoindex\b/i.test(robots(page)), "Incorrect empty state");
});
for (const path of ["/tools/about-no-such-entry-90544", "/categories/no-such-entry-90544"]) {
  await check(path, async () => {
    assert(/\bnoindex\b/i.test(robots(markup(await read(path, 404)))), "Missing noindex");
  });
}

if (failures.length) {
  console.error(failures.join("\n"));
  console.error(failures.length + " failures across " + paths.length + " pages and route checks.");
  process.exitCode = 1;
} else {
  console.log("Passed", paths.length, "pages including", tools.length, "tools and", directories.length,
    "categories plus robots, sitemap, RSS, llms.txt, GamsGo, redirects, search and 404 checks.");
}
