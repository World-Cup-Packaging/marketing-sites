import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentView } from "@/components/ContentView";
import { getPage, pages } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () =>
  pages.filter((p) => p.path.includes("/") && !p.path.startsWith("rebuilds/")).map((p) => { const [section, page] = p.path.split("/"); return { section, page }; });

export async function generateMetadata({ params }: { params: Promise<{ section: string; page: string }> }): Promise<Metadata> {
  const { section, page } = await params;
  const p = getPage(`${section}/${page}`);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/${p.path}` } } : {};
}

export default async function SubPage({ params }: { params: Promise<{ section: string; page: string }> }) {
  const { section, page } = await params;
  const p = getPage(`${section}/${page}`);
  const parent = getPage(section);
  if (!p) notFound();
  return <ContentView page={p} crumbs={[{ label: parent?.title ?? section }, { label: p.title }]} />;
}
