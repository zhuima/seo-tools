import type { Tool } from "@/app/lib/catalog";
import { guides } from "@/app/lib/guides";
import Mark from "./Mark";

export default function PostsList({ posts }: { posts: Tool[] }) {
  if (!posts.length) return <p className="py-12 text-center">No matching tools. Try a shorter phrase or <a href="/#directory" className="text-link">browse categories</a>.</p>;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map(item => (
        <li key={item.path} className="min-w-0">
          <a href={item.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors [overflow-wrap:anywhere] hover:border-orange-400">
            <div className="flex items-center gap-3">
              <Mark name={item.title} icon={item.icon} />
              <div className="min-w-0">
                <h3 className="font-bold leading-snug text-slate-950 group-hover:text-orange-800">{item.title}{item.isFire && " 🔥"}</h3>
                <span className="text-xs text-slate-500">{new URL(item.link).hostname.replace(/^www\./, "")}</span>
              </div>
            </div>
            <p className="my-4 text-sm leading-6 text-slate-600">{item.description}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
              <span>{item.tags.map(tag => guides[tag].name).join(" · ")}</span>
              <span className="font-semibold text-orange-800">View details →</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
