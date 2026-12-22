import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentView } from "@/components/ContentView";
import { contentMeta } from "@/lib/seo";
import { getPage, getPages } from "@/content";

export const revalidate = 3600; // a publish refreshes it at once (hooks/revalidate.ts)
export const generateStaticParams = async () => (await getPages()).filter((p) => !p.path.includes("/")).map((p) => ({ section: p.path }));

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const p = await getPage((await params).section);
  return p ? contentMeta(p) : {};
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const p = await getPage((await params).section);
  if (!p) notFound();
  return <ContentView page={p} crumbs={[{ label: p.title }]} />;
}
