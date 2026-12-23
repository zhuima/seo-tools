export default function Search({ query }: { query: string }) {
  return (
    <form role="search" action="/" className="mx-auto mt-5 flex max-w-2xl gap-2">
      <input type="search" name="query" defaultValue={query} aria-label="Search tools and guides"
        className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 focus:border-orange-600"
        placeholder="Search by tool, task or website" />
      <button type="submit" className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700 sm:px-6">Search</button>
    </form>
  );
}
