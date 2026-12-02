import type { Metadata } from "next";
import { about, proof, site } from "@/data/site";
import { BookButton, EmailButton } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";

const description =
  "About Muhammad Sajid, a freelance full-stack developer in Islamabad with 2+ years of client work, 37 five-star Fiverr reviews and 15+ months on one SaaS product.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About", description, url: "/about" },
  twitter: { title: "About", description },
};

export default function About() {
  return (
    <>
      <section className="wrap pb-16 pt-12 md:pb-28 md:pt-24">
        <p className="label rise">About</p>
        <h1 className="display h-xl rise mt-5 max-w-[15ch]" style={{ animationDelay: ".08s" }}>
          Hi, I&rsquo;m Sajid.
        </h1>
      </section>

      <section className="wrap grid gap-12 border-t border-line pb-20 pt-12 md:pb-32 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="display h-md max-w-[28ch]">{about.intro}</p>
          <div className="mt-10 space-y-6 text-lg">
            {about.paragraphs.map((t) => (
              <p key={t} className="max-w-[58ch]">
                {t}
              </p>
            ))}
          </div>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Quick facts">
          <dl className="space-y-6 border-t border-line pt-6">
            {proof.facts.map((f) => (
              <div key={f.k}>
                <dt className="label">{f.k}</dt>
                <dd className="mt-1">{f.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="bg-paper-2" aria-labelledby="working-h">
        <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12">
          <h2 id="working-h" className="display h-lg lg:col-span-5">How I work</h2>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-line border-y border-line">
              {about.working.map((t) => (
                <li key={t} className="py-5 text-lg">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="about-cta">
        <div className="wrap">
          <h2 id="about-cta" className="display h-lg max-w-[16ch]">Want to talk about your project?</h2>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <EmailButton />
            <BookButton />
            <a href={`mailto:${site.email}`} className="link-u ml-2 break-all">{site.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
