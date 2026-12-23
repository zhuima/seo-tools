import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { origin, type Tool } from "@/app/lib/catalog";
import { guides } from "@/app/lib/guides";
import { Schema, website, breadcrumbs } from "@/app/lib/seo";
import PostsList from "@/app/components/PostsList";
import Mark from "@/app/components/PostsList/Mark";
import { toolGuides } from "@/app/lib/toolGuides";
import PageView from "./PageView";

export default function PostsDetail({ tool, related, notes }: { tool: Tool; related: Tool[]; notes: string }) {
  const tutorial = toolGuides[tool.slug];
  const guide = guides[tool.tags[0]];
  const category = "/categories/" + tool.tags[0];
  const url = origin + tool.path;
  const host = new URL(tool.link).hostname.replace(/^www\./, "");
  return (
    <article className="site-shell [overflow-wrap:anywhere]">
      <Schema nodes={[
        breadcrumbs([["Home", "/"], [guide.name, category], [tool.title, tool.path]]),
        { "@type": "WebPage", "@id": url, url, name: tool.title, description: tool.description,
          isPartOf: { "@id": website["@id"] }, inLanguage: "en", breadcrumb: { "@id": url + "#breadcrumb" },
          mainEntity: { "@type": "CreativeWork", name: tool.title, url: tool.link, description: tool.description } },
        ...(tutorial ? [{ "@type": "HowTo", "@id": url + "#walkthrough", name: tutorial.question,
          description: tutorial.answer, citation: tutorial.source,
          step: tutorial.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
        }] : []),
      ]} />
      <PageView url={url} />
      <nav aria-label="Breadcrumb" id="breadcrumb" className="mb-6 mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
        <a className="hover:underline" href="/">Home</a> / <a className="hover:underline" href={category}>{guide.name}</a> / {tool.title}
      </nav>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="flex items-center gap-4">
          <Mark name={tool.title} icon={tool.icon} />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">{tool.title}</h1>
            <p className="mt-1 text-sm text-slate-600">{host}</p>
          </div>
        </div>
        <p className="my-5 max-w-4xl leading-7">{tool.description}</p>
        <div className="flex flex-wrap gap-2 text-sm">
          {tool.tags.map(tag => <a key={tag} href={"/categories/" + tag} className="rounded-lg bg-slate-100 px-3 py-1 hover:underline">{guides[tag].name}</a>)}
          {tool.isFree && <span className="rounded-lg bg-emerald-50 px-3 py-1 text-emerald-800">Free option</span>}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
          <a className="rounded-lg bg-orange-700 px-5 py-3 font-semibold text-white hover:bg-orange-800" target="_blank" rel="noopener noreferrer" href={tool.link}>Visit {host} ↗</a>
          {tool.demo && <a className="text-link" href={tool.demo}>Open demo</a>}
          <a className="text-link" href="https://tally.so/r/w7WWja">Suggest a correction</a>
        </div>
        {tool.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={tool.title + " preview"} className="mt-6 h-auto max-h-96 rounded-lg object-contain object-left" width="960" height="540" loading="lazy" src={tool.coverImage} />
        )}
        {notes && <section className="prose mt-6 max-w-4xl border-t pt-5" lang={/[\u4e00-\u9fff]/.test(notes) ? "zh-CN" : "en"}>
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ h1: "h2" }}>{notes}</ReactMarkdown>
        </section>}
      </div>
      {tutorial && <section id="walkthrough" className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <h2 className="text-xl font-bold text-slate-950">{tutorial.question}</h2>
        <p className="mt-3 max-w-4xl leading-7">{tutorial.answer}</p>
        <ol className="my-4 list-decimal space-y-2 pl-6">{tutorial.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <a href={tutorial.source} className="text-link">Official {tool.title} reference ↗</a>
      </section>}
      <h2 className="mb-3 mt-8 text-xl font-bold text-slate-950">{guide.question}</h2>
      <p className="max-w-4xl leading-7">{guide.answer}</p>
      {related.length > 0 && <>
        <h2 className="mb-4 mt-8 text-xl font-bold text-slate-950">Related tools and guides</h2>
        <PostsList posts={related} />
      </>}
    </article>
  );
}
