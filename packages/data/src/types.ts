export type Company = "worldcup" | "csi" | "wcp";

export type Spec = { label: string; value: string };

export type Product = {
  company: Company;
  slug: string;
  name: string;
  category: string;
  summary: string;
  details: string;
  specs: Spec[];
  image_url?: string | null;
  sort_order: number;
  published: boolean;
};

export type CaseStudy = {
  company: Company;
  slug: string;
  industry: string;
  title: string;
  body: string;
  result: string;
  sort_order: number;
  published: boolean;
};

export type QuoteRequest = {
  company: Company;
  name: string;
  company_name: string;
  contact: string;
  answers: Record<string, string>;
  message: string;
  page: string;
};
