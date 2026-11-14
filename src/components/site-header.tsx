import Link from "next/link";
import { siteConfig } from "@/data/site";

const navigation = [
  { label: "Projets", href: "/#projets" },
  { label: "Parcours", href: "/#parcours" },
  { label: "Compétences", href: "/#competences" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="wordmark" href="/" aria-label="Ethan Saux — Accueil">
          Ethan Saux
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="site-nav">
            {navigation.map((item) => (
              <li key={item.href} className="site-nav__section">
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            {siteConfig.cv && (
              <li>
                <a className="site-nav__cv" href={siteConfig.cv} target="_blank" rel="noreferrer">
                  CV ↓
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
