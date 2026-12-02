import Link from "next/link";
import { nav, site } from "@/data/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-paper/70 backdrop-blur-xl">
      <div className="wrap flex items-center justify-between gap-4 py-3.5">
        <Link href="/" className="display text-2xl leading-none md:text-3xl" aria-label={`${site.name}, home`}>
          {site.shortName}<span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-5 text-[0.95rem] md:gap-9">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="nav-link">{n.label}</Link>
              </li>
            ))}
            <li className="hidden sm:block">
              <a href={`mailto:${site.email}`} className="btn btn-line !min-h-0 !px-4 !py-2 text-sm">Say hello</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
