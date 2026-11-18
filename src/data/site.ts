export type ContactLink = {
  label: "Email" | "LinkedIn" | "GitHub";
  href: string | null;
};

export const siteConfig = {
  name: "Ethan Saux",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Ethan Saux — Développeur full-stack",
  role: "Développeur full-stack",
  description:
    "Portfolio d’Ethan Saux, développeur full-stack web et mobile. Projets en production, parcours et compétences.",
  location: "Paris",
  email: "contact@ethansaux.fr",
  /** Fichier dans public/. Mettre null pour masquer tous les boutons CV. */
  cv: "/cv-ethan-saux-fr.pdf" as string | null,
  /** Version anglaise du CV, dans public/. null pour la masquer. */
  cvEn: "/cv-ethan-saux-en.pdf" as string | null,
  contactLinks: [
    { label: "Email", href: "mailto:contact@ethansaux.fr" },
    { label: "GitHub", href: "https://github.com/Eowiin" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ethan-saux" },
  ] satisfies ContactLink[],
};
