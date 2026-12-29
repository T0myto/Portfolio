"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

/** Invitation à prendre contact, masquée sur la page Contact où elle ferait doublon. */
export function FooterContact() {
  if (usePathname().startsWith("/contact")) return null;

  return (
    <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b border-neutral-200 pb-10 dark:border-neutral-800 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Vous avez un projet en tête ?</h2>
        <p className="mt-1.5 text-neutral-600 dark:text-neutral-400">Parlons-en !</p>
      </div>
      <Link href="/contact" className="btn-primary">
        Me contacter <ArrowRight size={16} />
      </Link>
    </div>
  );
}
