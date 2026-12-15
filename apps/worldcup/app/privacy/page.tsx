import type { Metadata } from "next";
import { PrivacyView } from "@sites/ui";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy policy and disclaimer",
  description: `How ${site.name} handles the information you share through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return <PrivacyView site={site} formAsks="what you are filling, the cup or tub size and the speed you need" />;
}
