const groups = [
  ["Directory", [["All categories", "/#directory"], ["Choosing a tool", "/#compare"], ["FAQs", "/#faq"], ["Privacy policy", "/privacy"]]],
  ["Community", [["Submit a tool", "https://tally.so/r/mYOZMB"], ["Feedback", "https://tally.so/r/w7WWja"], ["GitHub", "https://github.com/zhuima"], ["X / Twitter", "https://x.com/ilovek8s"]]],
  ["More resources", [["Chuhai Tools", "https://chuhai.tools/"], ["Awesome Cloudflare", "https://cloudflare.chuhai.tools/"], ["ChatNext", "https://chat.ruankao.eu.org/"], ["Indie Hacker Tools", "https://github.com/weijunext/indie-hacker-tools"]]],
] as const;

export default function Footer() {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white">
      <div className="site-shell py-9 text-sm text-slate-600">
        <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1.2fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <a href="/" className="text-xl font-bold tracking-tight text-slate-950">Awesome <span className="text-orange-700">SEO Tools</span></a>
            <p className="mb-3 mt-2 max-w-sm leading-6">An independent directory of search tools and guides maintained by <a className="text-link" href="https://github.com/zhuima">zhuima</a>. Listings link to publishers, documentation or source repositories.</p>
            <div lang="zh-CN" data-nosnippet=""><a href="https://www.gamsgo.com/share/5zGER" rel="sponsored nofollow noopener noreferrer" target="_blank" className="text-orange-800 hover:underline">推广 · GamsGo · 数字订阅优惠</a></div>
          </div>
          {groups.map(([group, links]) => <nav key={group} aria-label={group}>
            <p className="font-semibold text-slate-900">{group}</p>
            <ul className="mt-3 space-y-2.5">{links.map(([name, url]) => <li key={name}><a className="hover:text-orange-800 hover:underline" href={url}>{name}</a></li>)}</ul>
          </nav>)}
        </div>
        <div className="mt-7 flex flex-wrap gap-x-4 gap-y-3 border-t border-slate-100 pt-4 text-xs">
          <span>© {new Date().getFullYear()} Awesome SEO Tools</span>
          <a href="/sitemap.xml">Sitemap</a><a href="/llms.txt">llms.txt</a><a href="/feed.xml">RSS</a>
          <a href="https://www.producthunt.com/posts/essential-seo-tools-for-seo-pros-in-2024">Product Hunt</a>
          <a href="https://gpts.works/">GPTs Works</a>
          <a href="https://ruankao.eu.org/">软考通关宝典</a><a href="https://blog.mianshi.link/">博客</a><a href="https://nav.ruankao.eu.org/">AIGC</a>
        </div>
      </div>
    </footer>
  );
}
