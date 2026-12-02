import { site } from "@/data/site";
import { Magnetic } from "@/components/Motion";
import { Arrow } from "@/components/Icons";

export function EmailButton({ label = "Email me" }: { label?: string }) {
  return (
    <Magnetic>
      <a href={`mailto:${site.email}`} className="btn btn-solid">
        {label} <span className="arrow"><Arrow /></span>
      </a>
    </Magnetic>
  );
}

/** Renders nothing until `site.bookingUrl` is filled in. */
export function BookButton({ label = "Book a call" }: { label?: string }) {
  if (!site.bookingUrl) return null;
  return (
    <Magnetic>
      <a href={site.bookingUrl} className="btn btn-line" target="_blank" rel="noopener noreferrer">
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Magnetic>
  );
}
