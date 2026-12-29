import type { Metadata } from "next";
import { SectionTitle } from "@/components/SectionTitle";
import { UpdateCountdown } from "@/components/UpdateCountdown";
import { VeilleBoard } from "@/components/VeilleBoard";
import { veille } from "@/lib/veille";

export const metadata: Metadata = {
  title: "Veille informatique et cybersécurité — Tom Maudet",
  description:
    "Actualités informatiques, failles de sécurité (CVE) et avis du CERT-FR, mis à jour automatiquement.",
};

export default function VeillePage() {
  const unavailable = veille.sources.filter((source) => !source.ok).map((source) => source.name);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="page-container">
        <SectionTitle
          eyebrow="Veille technologique"
          title="Ma veille"
          subtitle="L’actualité informatique et les failles de sécurité à connaître."
        >
          <UpdateCountdown generatedAt={veille.generatedAt} />
          {unavailable.length > 0 && (
            <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-400">
              Données plus anciennes pour {unavailable.join(", ")}, indisponible à la dernière collecte.
            </p>
          )}
        </SectionTitle>

        <VeilleBoard news={veille.news} cves={veille.cves} cert={veille.cert} />
      </div>
    </div>
  );
}
