import type { Metadata } from "next";
import { site } from "@/data/site";
import ContactForm from "@/components/ContactForm";
import { BookButton } from "@/components/Cta";

const description =
  "Email Muhammad Sajid or send a short message about your Stripe billing, admin panel or AI chatbot project.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact", description, url: "/contact" },
  twitter: { title: "Contact", description },
};

export default function Contact() {
  return (
    <section className="wrap pb-24 pt-12 md:pb-40 md:pt-24">
      <p className="label rise">Contact</p>
      <h1 className="display h-xl rise mt-5 max-w-[12ch]" style={{ animationDelay: ".08s" }}>
        Tell me what is broken.
      </h1>

      <div className="mt-16 grid gap-16 border-t border-line pt-10 lg:grid-cols-12 md:mt-24">
        <div className="lg:col-span-5">
          <p className="label">Email</p>
          <a href={`mailto:${site.email}`} className="display link-u mt-2 block break-all text-3xl md:text-4xl">
            {site.email}
          </a>
          {site.bookingUrl && (
            <div className="mt-8">
              <p className="label mb-3">Or talk it through</p>
              <BookButton />
            </div>
          )}
          <p className="mt-10 max-w-[36ch] text-mute">
            Based in {site.location} ({site.timezone}). Two or three lines about the problem is enough to start.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm email={site.email} endpoint={process.env.NEXT_PUBLIC_FORM_ENDPOINT || undefined} />
        </div>
      </div>
    </section>
  );
}
