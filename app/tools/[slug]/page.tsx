import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getCatalog, getNotes } from "@/app/lib/catalog";
import { brand, metadataFor } from "@/app/lib/seo";
import { toolGuides } from "@/app/lib/toolGuides";
import PostsDetail from "@/app/components/PostsDetail";

type Props = { params: { slug: string } };
export const revalidate = 3600;
export function generateStaticParams() { return []; }

async function detail(slug: string) {
  const tools = await getCatalog();
  const path = "/tools/" + slug.replace(/(?:\s|%20)+/g, "-");
  const tool = tools.find(item => item.path === path);
  if (!tool) notFound();
  if (tool.path !== "/tools/" + slug) permanentRedirect(tool.path);
  return { tools, tool };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tool } = await detail(params.slug);
  return metadataFor(toolGuides[tool.slug]?.title || tool.title + " | " + brand, tool.description, tool.path);
}

export default async function Page({ params }: Props) {
  const { tool, tools } = await detail(params.slug);
  const related = tools.filter(t => t.link !== tool.link && t.tags.some(tag => tool.tags.includes(tag))).slice(0, 3);
  return <PostsDetail tool={tool} related={related} notes={await getNotes(tool)} />;
}
