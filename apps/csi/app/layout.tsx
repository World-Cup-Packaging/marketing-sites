import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@sites/ui/styles.css";
import { JsonLd, orgJsonLd } from "@sites/ui";
import { site } from "@/site.config";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Plastics winders, bag machines and rebuilds`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={site.theme as CSSProperties}>
      <body>
        <JsonLd data={orgJsonLd(site)} />
        {children}
      </body>
    </html>
  );
}
