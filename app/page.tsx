import { redirect } from "next/navigation";
import Home from "@/app/components/Home";
import { metadataFor, homeTitle, description } from "@/app/lib/seo";

export const metadata = metadataFor(homeTitle, description, "/");

export default function Page({ searchParams }: { searchParams: { query?: string } }) {
  const query = typeof searchParams.query === "string" && searchParams.query.trim();
  if (query) redirect("/categories/query-" + encodeURIComponent(query));
  return <Home />;
}
