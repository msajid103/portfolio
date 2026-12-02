import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const links = [
    { label: "Fiverr", href: site.social.fiverr },
    { label: "GitHub", href: site.social.github },
    { label: "LinkedIn", href: site.social.linkedin },
  ].filter((l) => l.href);

  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 text-sm text-mute md:flex-row md:items-center md:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. {site.location}.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link href="/about" className="link-u">About</Link></li>
          <li><Link href="/contact" className="link-u">Contact</Link></li>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="link-u" rel="noopener noreferrer" target="_blank">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
