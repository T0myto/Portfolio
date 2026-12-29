"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import type { CertItem, CveItem, NewsItem } from "@/lib/veille";

interface Entry {
  key: string;
  url: string;
  title: string;
  source: string;
  details: string[];
  date: string;
  /** Mention en rouge : faille exploitée ou alerte du CERT-FR. */
  warning?: string;
  score?: number | null;
}

const PAGE_SIZE = 25;

const sources: Record<string, { site: string; about: string }> = {
  "IT-Connect": {
    site: "https://www.it-connect.fr/",
    about: "Actualités et tutoriels pour l’administration systèmes et réseaux.",
  },
  "Le Monde Informatique": {
    site: "https://www.lemondeinformatique.fr/",
    about: "Actualité de l’informatique professionnelle.",
  },
  LeMagIT: {
    site: "https://www.lemagit.fr/",
    about: "Articles et analyses sur l’informatique d’entreprise.",
  },
  Next: { site: "https://next.ink/", about: "Actualité et enquêtes sur le numérique." },
  "CERT-FR": {
    site: "https://www.cert.cyber.gouv.fr/",
    about: "Alertes et avis officiels français sur les failles de sécurité.",
  },
  CISA: {
    site: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
    about: "Failles déjà exploitées par des attaquants, recensées par l’agence américaine de cybersécurité.",
  },
  NVD: {
    site: "https://nvd.nist.gov/",
    about: "Base américaine des failles : ici, celles notées 8 ou plus sur des produits d’infrastructure.",
  },
};

const weekdayFormat = new Intl.DateTimeFormat("fr-FR", { weekday: "long", timeZone: "Europe/Paris" });
const dayFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/Paris",
});

/** Niveaux officiels du score CVSS. */
function severity(score: number) {
  if (score >= 9) return { label: "Critique", color: "bg-red-700 text-white" };
  if (score >= 7) return { label: "Élevée", color: "bg-orange-700 text-white" };
  if (score >= 4) return { label: "Moyenne", color: "bg-amber-300 text-neutral-950" };
  return { label: "Faible", color: "bg-neutral-300 text-neutral-950" };
}

function SeverityBadge({ score }: { score: number }) {
  const { label, color } = severity(score);
  return (
    <span className={`flex w-[4.75rem] shrink-0 flex-col items-center rounded-lg py-1.5 ${color}`}>
      <span className="sr-only">Gravité : </span>
      <span className="text-xl font-bold leading-6 tabular-nums">
        {score.toLocaleString("fr-FR", { minimumFractionDigits: 1 })}
      </span>
      <span className="text-xs font-semibold">{label}</span>
    </span>
  );
}

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function groupByDay(entries: Entry[]) {
  const days = new Map<string, Entry[]>();
  for (const entry of entries) {
    const day = dayFormat.format(new Date(entry.date));
    days.set(day, [...(days.get(day) ?? []), entry]);
  }
  return [...days];
}

/** Dans une même journée, les entrées signalées en rouge puis les scores les plus hauts d'abord. */
const byUrgency = (a: Entry, b: Entry) =>
  Number(Boolean(b.warning)) - Number(Boolean(a.warning)) || (b.score ?? 0) - (a.score ?? 0);

function EntryRow({ entry }: { entry: Entry }) {
  return (
    <li>
      <a
        href={entry.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-5 py-4 sm:gap-6"
      >
        <span className="min-w-0">
          <span className="block font-medium leading-snug text-neutral-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
            {entry.title}
            <span className="sr-only"> (nouvel onglet)</span>
          </span>
          <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-neutral-700 dark:text-neutral-400">
            <span className="tag">{entry.source}</span>
            {entry.warning && (
              <span className="font-medium text-red-700 dark:text-red-300">{entry.warning}</span>
            )}
            {entry.details.filter(Boolean).map((detail) => (
              <span key={detail}>{detail}</span>
            ))}
          </span>
        </span>
        {entry.score != null && <SeverityBadge score={entry.score} />}
      </a>
    </li>
  );
}

export function VeilleBoard({ news, cves, cert }: { news: NewsItem[]; cves: CveItem[]; cert: CertItem[] }) {
  const tabs: { label: string; about: string; sources: string[]; entries: Entry[] }[] = [
    {
      label: "Actualités",
      about: "Les articles des 14 derniers jours, dans quatre médias informatiques français.",
      sources: ["IT-Connect", "Le Monde Informatique", "LeMagIT", "Next"],
      entries: news.map((item) => ({
        key: item.url,
        url: item.url,
        title: item.title,
        source: item.source,
        details: [item.topic === "Autres" ? "" : item.topic],
        date: item.date,
      })),
    },
    {
      label: "Failles de sécurité",
      about: "Les failles déjà exploitées ou graves, et les avis officiels français.",
      sources: ["CERT-FR", "CISA", "NVD"],
      entries: [
        ...cves.map((item) => ({
          key: item.id,
          url: item.exploited
            ? `https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=${item.id}`
            : `https://nvd.nist.gov/vuln/detail/${item.id}`,
          title: item.product || item.id,
          source: item.exploited ? "CISA" : "NVD",
          details: [item.weakness, item.id],
          date: item.date,
          warning: item.ransomware
            ? "Exploitée par des rançongiciels"
            : item.exploited
              ? "Déjà exploitée"
              : undefined,
          score: item.score,
        })),
        ...cert.map((item) => ({
          key: item.url,
          url: item.url,
          title: item.title,
          source: "CERT-FR",
          details: [item.kind === "avis" ? "Avis" : "", item.ref],
          date: item.date,
          warning: item.kind === "alerte" ? "Alerte" : undefined,
        })),
      ].sort((a, b) => b.date.localeCompare(a.date)),
    },
  ];

  const [selected, setSelected] = useState(0);
  const [source, setSource] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const tab = tabs[selected];
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matching = tab.entries.filter((entry) => {
    const text = normalize([entry.title, entry.source, entry.warning, ...entry.details].join(" "));
    return words.every((word) => text.includes(word));
  });
  const found = matching.filter((entry) => source === null || entry.source === source);
  const ordered = groupByDay(found).flatMap(([, entries]) => entries.sort(byUrgency));

  const choices = [
    { label: "Toutes les sources", value: null, count: matching.length },
    ...tab.sources.map((name) => ({
      label: name,
      value: name,
      count: matching.filter((entry) => entry.source === name).length,
    })),
  ];

  return (
    <section aria-label="Veille">
      <div
        className="flex gap-6 border-b border-neutral-300 dark:border-neutral-700 sm:gap-10"
        role="group"
        aria-label="Type d’information"
      >
        {tabs.map(({ label }, index) => (
          <button
            key={label}
            onClick={() => {
              setSelected(index);
              setSource(null);
              setLimit(PAGE_SIZE);
            }}
            aria-pressed={selected === index}
            className={`border-b-[3px] pb-3 text-lg font-semibold transition-colors sm:text-xl ${
              selected === index
                ? "border-neutral-900 text-neutral-900 dark:border-white dark:text-white"
                : "border-transparent text-neutral-700 hover:text-neutral-900 dark:border-transparent dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir une source">
          {choices.map(({ label, value, count }) => (
            <button
              key={label}
              onClick={() => {
                setSource(value);
                setLimit(PAGE_SIZE);
              }}
              aria-pressed={source === value}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                source === value
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                  : "border-neutral-300 bg-white text-neutral-800 hover:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-500"
              }`}
            >
              {label} <span className="ml-0.5 font-normal tabular-nums">{count}</span>
            </button>
          ))}
        </div>
        <label className="relative block shrink-0 lg:w-56">
          <span className="sr-only">Rechercher dans la veille</span>
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-700 dark:text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(PAGE_SIZE);
            }}
            placeholder="Rechercher"
            className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-base text-neutral-900 placeholder:text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-400 sm:text-sm"
          />
        </label>
      </div>

      <p className="mt-4 text-sm leading-6 text-neutral-700 dark:text-neutral-400">
        {source ? sources[source].about : tab.about}{" "}
        {source && (
          <a
            href={sources[source].site}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap font-medium text-blue-700 hover:underline dark:text-blue-400"
          >
            Voir le site
            <ArrowUpRight size={14} className="ml-0.5 inline" aria-hidden="true" />
            <span className="sr-only"> de {source} (nouvel onglet)</span>
          </a>
        )}
      </p>

      <p className="sr-only" role="status">
        {found.length} résultats
      </p>
      {found.length === 0 && (
        <p className="py-12 text-neutral-700 dark:text-neutral-400">
          {query ? `Aucun résultat pour « ${query} ».` : "Rien à signaler pour cette source."}
        </p>
      )}

      {groupByDay(ordered.slice(0, limit)).map(([day, entries]) => (
        <section
          key={day}
          className="grid border-b border-neutral-200 pb-4 pt-8 dark:border-neutral-800 md:grid-cols-[13rem_1fr] md:gap-8 md:py-6"
        >
          <h2 className="flex items-baseline gap-2 text-neutral-900 dark:text-white md:sticky md:top-20 md:flex-col md:gap-0 md:self-start md:pt-3">
            <span className="text-2xl font-semibold tracking-tight">{day}</span>
            <span className="text-base text-neutral-700 dark:text-neutral-400">
              {weekdayFormat.format(new Date(entries[0].date))}
            </span>
          </h2>
          <ul>
            {entries.map((entry) => (
              <EntryRow key={entry.key} entry={entry} />
            ))}
          </ul>
        </section>
      ))}

      {found.length > limit && (
        <button onClick={() => setLimit(limit + PAGE_SIZE)} className="btn-secondary mt-8">
          Afficher plus
        </button>
      )}
    </section>
  );
}
