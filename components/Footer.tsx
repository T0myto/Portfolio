import { Github, Linkedin } from "lucide-react";
import { FooterContact } from "@/components/FooterContact";

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/T0myto" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/tom-maudet-244aa7336/" }
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="page-container py-12">
        <FooterContact />

        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-900 font-mono text-[11px] font-bold text-white dark:bg-white dark:text-neutral-900">TM</span>
            <div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                Tom Maudet
                <span className="font-normal text-neutral-600 dark:text-neutral-400"> · Technicien systèmes, réseaux & infrastructure</span>
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">© {currentYear} Tom Maudet. Tous droits réservés.</p>
            </div>
          </div>
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-300 hover:text-blue-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-blue-400"
                title={social.label}
                aria-label={social.label}>
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
