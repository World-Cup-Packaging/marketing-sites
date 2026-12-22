import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentView } from "@/components/ContentView";
import { contentMeta } from "@/lib/seo";
import { getPage, getPages } from "@/content";

export const revalidate = 3600; // a publish refreshes it at once (hooks/revalidate.ts)
export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.path.includes("/") && !p.path.startsWith("rebuilds/")).map((p) => { const [section, page] = p.path.split("/"); return { section, page }; });

export async function generateMetadata({ params }: { params: Promise<{ section: string; page: string }> }): Promise<Metadata> {
  const { section, page } = await params;
  const p = await getPage(`${section}/${page}`);
  return p ? contentMeta(p) : {};
}

export default async function SubPage({ params }: { params: Promise<{ section: string; page: string }> }) {
  const { section, page } = await params;
  const [p, parent] = await Promise.all([getPage(`${section}/${page}`), getPage(section)]);
  if (!p) notFound();
  return <ContentView page={p} crumbs={[{ label: parent?.title ?? section }, { label: p.title }]} />;
}
