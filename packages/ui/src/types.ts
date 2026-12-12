import type { ReactNode } from "react";
import type { Company } from "@sites/data";

export type NavItem = { label: string; href: string; children?: NavItem[] };

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  full?: boolean;
};

export type SiteConfig = {
  company: Company;
  name: string;
  legalName: string;
  url: string;
  description: string;
  logo: ReactNode;
  nav: NavItem[];
  phone: string;
  phoneHref: string;
  email?: string;
  address: { street: string; city: string; region: string; zip: string };
  /** CSS color variables for this site. */
  theme: Record<string, string>;
  /** Optional link to a sister company in the footer. */
  sister?: { title: string; text: string; label: string; href: string };
  quoteFields: FormField[];
};

export type QuoteState = { status: "idle" | "sent" | "error"; message?: string };
