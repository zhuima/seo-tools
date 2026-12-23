export const toolGuides: Record<
  string,
  {
    title: string;
    question: string;
    answer: string;
    steps: string[];
    source: string;
  }
> = {
  "seranking": {
    title: "SE Ranking Keyword Tracking by Location and Device",
    question: "Why does SE Ranking show a different position from my own Google search?",
    answer:
      "A search from your laptop can differ from a tracked mobile search in another city. SE Ranking lets you narrow the comparison to a specific location, device and search engine. Check which URL appeared, too. A product page may replace a guide for the same query even when the reported position barely changes.",
    steps: [
      "Choose one important keyword and set the page you expect to rank as its target URL.",
      "Track the phrase on mobile and desktop for the same search engine and location.",
      "Compare the ranking URLs over several days and inspect any page that repeatedly replaces your target.",
    ],
    source: "https://seranking.com/position-tracking.html",
  },
  "whitespark": {
    title: "Whitespark Local Citation Finder for Business Listings",
    question: "Which missing local citations are worth pursuing first?",
    answer:
      "Start with directories that customers in your service area might actually use. Whitespark compares mentions of your business with those of local competitors. A directory that lists several nearby businesses in your trade is worth checking, especially if it accepts submissions and lets you keep your contact details current.",
    steps: [
      "Set up a campaign for one location and enter the service customers search for in that area.",
      "Review sites that mention several local competitors and check for an existing listing under an older business name.",
      "Prioritize relevant directories that accept submissions and verify your business name, address and phone number before applying.",
    ],
    source: "https://whitespark.ca/local-citation-finder/",
  },
  "ahrefs-keywords-generator": {
    title: "Ahrefs Keyword Generator for Long-Tail Search Ideas",
    question: "How do I turn a broad topic into a useful article idea?",
    answer:
      "Start with a short phrase such as \"coffee grinder\" and look for a specific problem in the suggestions. A phrase about cleaning a grinder calls for different instructions than one about choosing a model. Use estimated monthly searches to compare similar ideas, then check whether the results match the article you can write.",
    steps: [
      "Enter a product or topic in Ahrefs Keyword Generator and choose the search market you want to reach.",
      "Pick several longer phrases and group them by the task each reader wants to complete.",
      "Compare search results for the phrases in one group and draft a headline that names the shared task.",
    ],
    source: "https://ahrefs.com/keyword-generator",
  },
  "keyword-surfer": {
    title: "Keyword Surfer for Comparing Keyword Ideas in Chrome",
    question: "How can I tell whether two keywords belong on the same page?",
    answer:
      "Keyword Surfer shows related phrases, estimated search volume and an overlap score alongside Google results. Use the score to select a pair to investigate. If both searches return many of the same pages and readers want the same outcome, a single article may answer both queries well.",
    steps: [
      "Run a Google search in Chrome with Keyword Surfer enabled and check the selected country.",
      "Choose a related phrase and note its overlap score and estimated volume.",
      "Search for that phrase in a second tab and compare the top URLs and page types side by side.",
    ],
    source: "https://surfer.ai/keyword-surfer-extension/",
  },
  "keyword-tool": {
    title: "Keyword Tool for Local Google Autocomplete Research",
    question: "How can I find the words customers use in different countries?",
    answer:
      "Keyword Tool collects Google Autocomplete suggestions for a chosen domain and language. For example, an online shop can compare the phrases around \"running shoes\" in two English-speaking markets. Look for differences in sizing terms, brands and shopping questions. Autocomplete can reveal local wording, but the order of suggestions does not measure search volume.",
    steps: [
      "Choose Google in Keyword Tool, select a country and language, and enter a product name.",
      "Repeat the search for a second country while keeping the language and product name the same.",
      "Compare the two lists and check local search results before adopting a regional phrase on a product page.",
    ],
    source: "https://keywordtool.io/",
  },
};
