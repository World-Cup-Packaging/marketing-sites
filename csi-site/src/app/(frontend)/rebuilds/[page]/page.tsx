import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentView } from "@/components/ContentView";
import { contentMeta } from "@/lib/seo";
import { getPage, sectionPaths } from "@/content";

export const revalidate = 3600; // a publish refreshes it at once (hooks/revalidate.ts)
export const generateStaticParams = async () => (await sectionPaths("rebuilds")).map((page) => ({ page }));

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const p = await getPage(`rebuilds/${(await params).page}`);
  return p ? contentMeta(p) : {};
}

export default async function RebuildPage({ params }: { params: Promise<{ page: string }> }) {
  const p = await getPage(`rebuilds/${(await params).page}`);
  if (!p) notFound();
  return <ContentView page={p} crumbs={[{ label: "Rebuilds" }, { label: p.title }]} />;
}
