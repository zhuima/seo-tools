import { categories, type Tool } from "@/app/lib/catalog";
import { guides } from "@/app/lib/guides";

export default function Tab({ selected, tools }: { selected: string; tools: Tool[] }) {
  return (
    <nav aria-label="Tool categories" className="flex flex-wrap gap-2 border-y border-slate-200 py-4">
      {categories.map(slug => (
        <a key={slug} href={"/categories/" + slug} aria-current={selected === slug ? "page" : undefined}
          className={"inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm " + (selected === slug ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-orange-50")}>
          {guides[slug].name}
          <span className={"text-xs tabular-nums " + (selected === slug ? "text-slate-300" : "text-slate-500")}>{tools.filter(t => t.tags.includes(slug)).length}</span>
        </a>
      ))}
    </nav>
  );
}
