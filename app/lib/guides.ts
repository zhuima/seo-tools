export const guides: Record<
  string,
  { name: string; intro: string; question: string; answer: string }
> = {
  "all-in-one-seo-tool": {
    name: "On-Page SEO",
    intro: "Compare SEO suites for reviewing page titles, finding internal linking opportunities and deciding which pages to update first.",
    question: "How can I tell whether an SEO suite will help my editors?",
    answer: "Try the same five pages in two tools, such as Ahrefs and Moz Pro. Include a product page, a guide and a pair of similar articles. Ask an editor to pick the first three fixes from each report. Look for clear examples, affected URLs and a way to verify the changes.",
  },

  "blog": {
    name: "SEO Blogs & Guides",
    intro: "Find practical guides to search fundamentals, image SEO and site audits, plus official updates on how Google crawls and indexes pages.",
    question: "Where should I check advice about a change to Google Search?",
    answer: "Start with the Google Search Central Blog for the announcement and rollout dates. Then check the current documentation for the feature and compare it with the date of the advice you found. For a worked example, look for a guide that shows the affected pages and explains how the author measured the change.",
  },

  "keyword-research": {
    name: "Keyword Research",
    intro: "Find the phrases people use, compare demand across markets and group related searches into topics for new pages or existing articles.",
    question: "Do two similar keywords need separate pages?",
    answer: "Use Keyword Tool or Google Keyword Planner to collect variations, then compare the results for each phrase in your target market. If the same pages answer both searches, one strong page may suffice. If one search brings up tutorials and the other lists products, plan separate pages for those tasks.",
  },

  "content-optimization": {
    name: "Content Optimization",
    intro: "Compare tools for planning article briefs, spotting gaps in existing content and reviewing how clearly a page answers a reader's question.",
    question: "What should I test before choosing a content editor?",
    answer: "Open an older article in a tool such as Clearscope or Frase. Check whether its suggestions uncover a missing step, example or definition a reader would need. Try a specialist topic too. A useful editor lets you skip irrelevant terms and share a brief without losing your own research notes.",
  },

  "miscellaneous-tools": {
    name: "Site Performance & Rank Tracking",
    intro: "Explore tools for measuring page load times, checking a site's technical setup and tracking search positions for selected keywords.",
    question: "Which tool should I use after a site redesign?",
    answer: "Use GTmetrix or Pingdom to compare load times on representative pages under consistent test conditions. If you also want to track changes in search visibility, set up a fixed keyword list in SerpWatch or SerpBear. Record the launch date and check both sets of results against your prelaunch baseline.",
  },

  "validator-checker": {
    name: "SEO Validators & Checkers",
    intro: "Check for broken links, errors in robots.txt and malformed XML sitemaps before a release or while investigating a crawl issue.",
    question: "My sitemap passes validation. Why are some URLs missing from search?",
    answer: "A validator can confirm that a sitemap is readable. Pick one missing URL and check its HTTP status, robots.txt rules, indexing directives and canonical URL. Then use URL Inspection in Google Search Console to see whether Google discovered the page and which URL it selected as canonical.",
  },

  "seo-browser-extension": {
    name: "SEO Browser Extensions",
    intro: "Inspect redirects, metadata and rendered content as you browse. Compare extensions for quick page checks and debugging after a release.",
    question: "Which extension helps when a page title looks wrong?",
    answer: "Start with Redirect Path to confirm which URL the browser actually loaded. Use META SEO inspector to read the title on that page, then compare it with the title in the original HTML. A difference may point to a script replacing the title after the page loads.",
  },

  "seo-analytics": {
    name: "SEO Analytics",
    intro: "Compare tools for measuring search visibility, understanding visitor behavior and connecting organic traffic to actions on your site.",
    question: "Why do Search Console clicks and Google Analytics sessions differ?",
    answer: "Search Console counts clicks from Google Search. Google Analytics counts sessions on your site, so several clicks can lead to one session. Consent settings and missing tags can also affect measurement. Compare the same dates, landing pages and traffic source before investigating large gaps on specific pages.",
  },

  "technical-seo": {
    name: "Technical SEO",
    intro: "Find crawlers and inspection tools to check redirects, internal links, canonical tags and indexing issues across a site.",
    question: "Should I run a full crawl or inspect individual URLs?",
    answer: "For a single missing page, start with URL Inspection in Google Search Console. For a problem affecting an entire section, crawl a sample with Screaming Frog SEO Spider or Sitebulb. Group results by page template and check whether affected URLs share a redirect, indexing directive or internal linking pattern.",
  },

  "backlink-analysis": {
    name: "Backlink Analysis",
    intro: "Compare tools for finding referring domains, monitoring lost links and organizing outreach to sites that cover your topic.",
    question: "How do I check whether a reported lost backlink really disappeared?",
    answer: "Open the referring page from a report in Majestic or Monitor Backlinks. Search for the link and check its destination, including any redirects. The publisher may have moved the article or updated the URL. Confirm that the link is missing or broken before asking the publisher to restore it.",
  },
};

export const homeFaq: { question: string; answer: string }[] = [
  {
    question: "Which free SEO tools should I start with?",
    answer: "Verify your site in Google Search Console to see which pages appear in search and which queries bring clicks. Run PageSpeed Insights on a few important pages to check performance. If you need to measure signups or purchases, add Google Analytics and configure the actions you want to track.",
  },
  {
    question: "My pages get many impressions but few clicks. What should I check?",
    answer: "In Google Search Console, filter by page and compare queries with similar positions on the same device and in the same country. Check what those results look like. If readers want a calculator and your page offers a guide, changing the title alone is unlikely to solve the problem.",
  },
  {
    question: "How do I choose between a hosted SEO platform and a desktop crawler?",
    answer: "A hosted SEO platform can run scheduled checks while your computer is off. A desktop crawler gives you direct control over each test. For a software review, try both on the same 20 URLs. Compare the redirects they report, whether you can export the affected links, and what the next scheduled check would cost.",
  },
  {
    question: "How do I tell a crawling problem from an indexing problem?",
    answer: "Inspect a URL in Google Search Console and review the last crawl date, fetch result and indexing status. If the fetch failed, investigate access rules and server errors. If Google fetched the page but left it out of the index, check for a noindex directive, duplicate content or a different canonical URL.",
  },
  {
    question: "How can I check whether AI search answers cite my site?",
    answer: "Choose five questions your readers ask. Check each AI search platform once a week and record the date, question, answer and cited URLs. Count how many answers link directly to your domain. Compare those citations with referral traffic in your analytics. A citation can appear without sending a click, and results may vary across sessions.",
  },
];
