import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@/ui/styles.css";
import { JsonLd } from "@/ui";
import { draftMode } from "next/headers";
import { PreviewBar } from "@/components/PreviewBar";
import { site } from "@/site.config";
import { indexable, organizationJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const listed = indexable();
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | Plastics winders, bag machines and rebuilds`, template: `%s | ${site.name}` },
    description: site.description,
    applicationName: site.name,
    openGraph: { siteName: site.name, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image" },
    // Hidden from Google until the site is live on CSI's own domain (see lib/seo.ts).
    robots: listed ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } } : { index: false, follow: false },
    // Google Search Console ownership check: set GOOGLE_SITE_VERIFICATION on Vercel when signing up.
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const preview = (await draftMode()).isEnabled;
  return (
    <html lang="en" style={site.theme as CSSProperties}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        {children}
        {preview ? <PreviewBar /> : null}
      </body>
    </html>
  );
}
