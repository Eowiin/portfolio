import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p>© {new Date().getFullYear()} Ethan Saux</p>
        <p className="site-footer__built">Next.js, auto-hébergé sur un VPS</p>
        <Link href="#top">Haut de page ↑</Link>
      </div>
    </footer>
  );
}
