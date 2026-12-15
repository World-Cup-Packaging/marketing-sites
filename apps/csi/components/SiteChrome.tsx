import Link from "next/link";
import { Fragment, type ComponentProps } from "react";
import { Footer, Header } from "@sites/ui";
import { getMenu } from "@sites/content/csi";
import { site } from "@/site.config";

/** The site header, with the menu from the editor (or the menu in code). */
export async function SiteHeader(props: Omit<ComponentProps<typeof Header>, "site">) {
  return <Header site={{ ...site, nav: await getMenu() }} {...props} />;
}

/** The site footer, with the menu from the editor (or the menu in code). */
export async function SiteFooter() {
  return <Footer site={{ ...site, nav: await getMenu() }} />;
}

/** Text with links written as [link text](/web-address). */
export function TextWithLinks({ text }: { text: string }) {
  const parts = text.split(/\[([^\]]+)\]\(([^)\s]+)\)/);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
        if (i % 3 === 2) return null;
        const href = parts[i + 1];
        return /^https?:\/\//.test(href)
          ? <a key={i} href={href} target="_blank" rel="noopener">{part}</a>
          : <Link key={i} href={href}>{part}</Link>;
      })}
    </>
  );
}
