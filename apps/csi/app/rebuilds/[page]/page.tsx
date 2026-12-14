import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentView } from "@/components/ContentView";
import { getPage, sectionPaths } from "@sites/content/csi";

export const revalidate = 60;
export const generateStaticParams = async () => (await sectionPaths("rebuilds")).map((page) => ({ page }));

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const p = await getPage(`rebuilds/${(await params).page}`);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/${p.path}` } } : {};
}

export default async function RebuildPage({ params }: { params: Promise<{ page: string }> }) {
  const p = await getPage(`rebuilds/${(await params).page}`);
  if (!p) notFound();
  return <ContentView page={p} crumbs={[{ label: "Rebuilds" }, { label: p.title }]} />;
}
