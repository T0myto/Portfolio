import data from "@/public/veille.json";

export interface NewsItem {
  title: string;
  url: string;
  source: string;
  date: string;
  topic: string;
}

export interface CertItem {
  kind: "alerte" | "avis";
  ref: string;
  title: string;
  url: string;
  date: string;
}

export interface CveItem {
  id: string;
  product: string;
  weakness: string;
  score: number | null;
  cvss: string | null;
  /** Date d'ajout à la liste CISA KEV si la faille est exploitée, sinon date de publication. */
  date: string;
  exploited: boolean;
  ransomware: boolean;
}

export interface Veille {
  generatedAt: string;
  sources: { name: string; updatedAt: string | null; ok: boolean }[];
  news: NewsItem[];
  cert: CertItem[];
  cves: CveItem[];
}

/** Généré par `npm run veille` (scripts/veille.mjs). Ne pas modifier le JSON à la main. */
export const veille = data as Veille;
