import Brand from "@/app/components/Brand";
import Tab from "@/app/components/Tab";
import Search from "@/app/components/Search";
import PostsList from "@/app/components/PostsList";
import GamsGoPromotion from "@/app/components/gamsgo-promotion";
import { categories, getCatalog } from "@/app/lib/catalog";
import { guides, homeFaq } from "@/app/lib/guides";
import { breadcrumbs, collection, Schema } from "@/app/lib/seo";

const choices = [
  ["Find queries to target", "keyword-research", "Start with a seed topic in Keyword Planner. Compare suggested phrases with queries already reaching your site in Search Console. Look for an existing page that nearly answers a specific question."],
  ["Investigate a missing page", "technical-seo", "Use URL Inspection to see which version Google selected. Compare the canonical URL, internal links and sitemap entry. A crawler can show whether the same mistake affects an entire page template."],
  ["Improve a slow landing page", "miscellaneous-tools", "Run PageSpeed Insights and check whether it has real visitor data for this URL. Use a repeatable lab test in GTmetrix to isolate one change, such as a smaller hero image."],
  ["Measure results after a change", "seo-analytics", "Record the release date and compare equal periods with the same weekdays. Check clicks and impressions by page in Search Console, then look at conversions on those landing pages in your analytics."],
];

export default async function Home({ slug = "", query = "" }: { slug?: string; query?: string }) {
  const tools = await getCatalog();
  const home = !slug && !query;
  const guide = guides[slug];
  const terms = query.toLowerCase().split(/\s+/);
  const items = tools.filter(tool => {
    if (!query) return tool.tags.includes(slug || "all-in-one-seo-tool");
    const text = [tool.title, tool.description, tool.slug, tool.link, ...tool.tags.flatMap(tag => [tag, guides[tag].name])].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
  const title = query ? "Search results" : guide?.name || "SEO Tools Directory";
  const path = slug ? "/categories/" + slug : "/";
  const faq = home ? homeFaq : guide ? [guide] : [];
  return (
    <div className="site-shell">
      {!query && <Schema nodes={[
        ...collection(title, path, items, faq),
        ...(slug ? [breadcrumbs([["Home", "/"], [title, path]])] : []),
      ]} />}
      {home && <GamsGoPromotion />}
      {slug && <nav id="breadcrumb" aria-label="Breadcrumb" className="mt-4 text-sm"><a className="text-link" href="/">Home</a> / {title}</nav>}
      <Brand title={title} text={query ? "Matches for “" + query + "”" : guide?.intro ||
        "Search " + tools.length + " tools and guides across " + categories.length + " categories. Compare SEO software for keyword research, technical audits, content optimization and analytics."} />
      <Search query={query} />
      <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-orange-800">
        <a href="https://tally.so/r/mYOZMB" className="hover:underline">Submit a tool</a>
        <a href="https://tally.so/r/w7WWja" className="hover:underline">Send feedback</a>
        <a href="/#compare" className="hover:underline">Choosing a tool</a>
      </div>
      <section id="directory" className="mt-7 scroll-mt-4">
        <Tab selected={slug} tools={tools} />
        <h2 className="my-5 text-xl font-bold text-slate-950">{home ? "On-page SEO tools" : query ? "Results" : "Tools and resources"}
          <span className="ml-3 text-sm font-normal text-slate-500">{items.length} listings</span>
        </h2>
        <PostsList posts={items} />
      </section>
      {home && <section id="compare" className="mt-10 scroll-mt-5 border-t border-slate-200 pt-7">
        <h2 className="text-2xl font-bold text-slate-950">Which SEO tool fits your task?</h2>
        <p className="mt-3 max-w-4xl leading-7">
          Start with the question your business needs to answer. <a className="text-link" href="/tools/about-google-search-console">Google Search Console</a> reports the searches that showed your site.
          For a fixed list of terms, <a className="text-link" href="/tools/about-seranking">SE Ranking</a> tracks positions by location and device.
          A local shop looking for missing directory listings can compare nearby competitors with <a className="text-link" href="/tools/about-whitespark">Whitespark</a>.
        </p>
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full table-fixed text-left text-sm leading-6">
            <thead className="bg-slate-100"><tr><th scope="col" className="w-1/3 p-3 sm:w-1/4 sm:px-5">Your goal</th><th scope="col" className="p-3 sm:px-5">What to check first</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {choices.map(([goal, category, answer]) => <tr key={category} className="align-top">
                <th scope="row" className="p-3 [overflow-wrap:anywhere] sm:p-5"><a href={"/categories/" + category} className="text-link">{goal}</a></th>
                <td className="p-3 sm:p-5">{answer}</td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <h3 className="mt-6 text-lg font-semibold text-slate-950">How should I compare two SEO reports?</h3>
        <p className="mt-2 max-w-4xl leading-7">
          Suppose a product page gets 2,000 impressions and 4 clicks. Its click-through rate is 4 ÷ 2,000 = 0.2%.
          A guide with 200 impressions and 6 clicks has a 3% rate and brings in two more clicks.
          Before changing the product title, review its top queries and separate brand searches from product questions.
          Match the date range, country and device in both reports.
        </p>
        <p className="mt-4 text-sm leading-6">For definitions and limitations, see the <a className="text-link" href="https://support.google.com/webmasters/answer/7576553?hl=en">Search Console Performance report</a> and the <a className="text-link" href="https://developers.google.com/speed/docs/insights/v5/about">PageSpeed Insights documentation</a>.</p>
      </section>}
      {faq.length > 0 && <section id="faq" className="mt-10 scroll-mt-5 border-t border-slate-200 pt-7">
        <h2 className="mb-3 text-2xl font-bold text-slate-950">{home ? "SEO tool questions" : "Selection guide"}</h2>
        {faq.map(({ question, answer }) => <details key={question} open={Boolean(slug)} className="border-b border-slate-200 py-4">
          <summary className="cursor-pointer font-semibold text-slate-900">{question}</summary>
          <p className="mt-3 max-w-4xl leading-7 text-slate-600">{answer}</p>
        </details>)}
      </section>}
    </div>
  );
}
