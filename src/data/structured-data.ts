import { cinemap, songspot } from "@/data/projects";
import { siteConfig } from "@/data/site";

const personId = `${siteConfig.siteUrl}/#person`;

/** Stack principale, déclarée dans `knowsAbout`. */
const knowsAbout = [
  "Python",
  "Django",
  "PHP",
  "Laravel",
  "PostgreSQL",
  "TypeScript",
  "Angular",
  "Flutter",
  "Rust",
  "Docker",
];

const sameAs = siteConfig.contactLinks
  .filter((link) => link.label !== "Email" && link.href !== null)
  .map((link) => link.href as string);

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.siteUrl,
  sameAs,
  knowsAbout,
};

const author = { "@type": "Person", "@id": personId, name: siteConfig.name, url: siteConfig.siteUrl };

export const songspotJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: songspot.name,
  description: songspot.summary,
  applicationCategory: "GameApplication",
  operatingSystem: "iOS, Android, Web",
  url: songspot.links.website,
  sameAs: [songspot.links.appStore, songspot.links.playStore].filter(Boolean),
  author,
};

export const cinemapJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: cinemap.name,
  description: cinemap.summary,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Web",
  url: cinemap.links.website,
  author,
};
