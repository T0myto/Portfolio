import type { Metadata } from "next";
import { SectionTitle } from "@/components/SectionTitle";
import { VeilleBoard } from "@/components/VeilleBoard";
import { veille } from "@/lib/veille";

export const metadata: Metadata = {
  title: "Veille informatique et cybersécurité — Tom Maudet",
  description:
    "Actualités informatiques, failles de sécurité (CVE) et avis du CERT-FR, mis à jour automatiquement.",
};

const collectedAt = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Europe/Paris",
});

export default function VeillePage() {
  const unavailable = veille.sources.filter((source) => !source.ok).map((source) => source.name);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="page-container">
        <SectionTitle
          eyebrow="Veille technologique"
          title="Ma veille"
          subtitle="L’actualité informatique et les failles de sécurité à connaître, jour par jour."
        >
          <p className="mt-4 text-sm text-neutral-700 dark:text-neutral-400">
            Mise à jour automatique à 0 h, 6 h, 12 h et 18 h. Dernière collecte : le{" "}
            <time dateTime={veille.generatedAt}>{collectedAt.format(new Date(veille.generatedAt))}</time>.
            {unavailable.length > 0 &&
              ` Données plus anciennes pour ${unavailable.join(", ")}, indisponible à la dernière collecte.`}
          </p>
        </SectionTitle>

        <VeilleBoard news={veille.news} cves={veille.cves} cert={veille.cert} />
      </div>
    </div>
  );
}
