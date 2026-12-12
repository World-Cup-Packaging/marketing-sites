import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentView } from "@/components/ContentView";
import { getPage, pages } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () => pages.filter((p) => !p.path.includes("/")).map((p) => ({ section: p.path }));

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const p = getPage((await params).section);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/${p.path}` } } : {};
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const p = getPage((await params).section);
  if (!p) notFound();
  return <ContentView page={p} crumbs={[{ label: p.title }]} />;
}
