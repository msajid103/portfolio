import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import BrowserFrame from "@/components/BrowserFrame";
import Image from "next/image";
import { BookButton, EmailButton } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const description = `${p.kicker} Case study by ${site.name}.`;
  return {
    title: `${p.title}: case study`,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title}: case study`, description, url: `/work/${p.slug}`, type: "article" },
    twitter: { title: `${p.title}: case study`, description },
  };
}

function Block({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Reveal className="grid gap-4 border-t border-line py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
      <h2 className="display h-md lg:col-span-3">{label}</h2>
      <div className="space-y-5 text-lg lg:col-span-7 lg:col-start-5">
        {items.map((t) => (
          <p key={t} className="max-w-[56ch]">{t}</p>
        ))}
      </div>
    </Reveal>
  );
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === slug);
  const next = projects[(i + 1) % projects.length];

  const meta = [
    { k: "Client", v: p.client },
    { k: "Role", v: p.role },
    { k: "Year", v: p.year },
    { k: "Duration", v: p.duration },
  ].filter((m) => m.v);

  return (
    <article>
      <header className="wrap pb-12 pt-12 md:pb-20 md:pt-20">
        <Link href="/#work" className="label link-u inline-block py-2">&larr; All work</Link>
        <h1 className="display h-xl mt-6 max-w-[14ch]">{p.title}</h1>
        <p className="mt-6 max-w-[42ch] text-xl text-mute md:text-2xl md:leading-snug">{p.kicker}</p>
        <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="label">{m.k}</dt>
              <dd className="mt-1">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="wrap">
        <BrowserFrame project={p} priority sizes="(min-width: 1280px) 1280px, 100vw" />
      </div>

      {p.gallery && p.gallery.length > 0 && (
        <section className="wrap mt-16 md:mt-28" aria-labelledby="screens-h">
          <h2 id="screens-h" className="display h-md">More screens</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {p.gallery.map((g) => {
              const portrait = g.height > g.width;
              return (
                <li key={g.src} className={portrait ? "md:col-span-1" : ""}>
                  <Reveal>
                    <figure>
                      <div className={`overflow-hidden rounded-xl border border-white/10 bg-paper-2 ${portrait ? "mx-auto max-w-[19rem]" : ""}`}>
                        <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 768px) 45vw, 100vw" className="block h-auto w-full" />
                      </div>
                      <figcaption className="mt-3 text-sm text-mute">{g.caption}</figcaption>
                    </figure>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-sm text-mute">Screens show demo data. Project names, people and companies are fictional. Site photos from Unsplash.</p>
        </section>
      )}

      <div className="wrap mt-16 md:mt-28">
        <Block label="The problem" items={p.problem} />
        <Block label="What I built" items={p.built} />
        <Reveal className="grid gap-4 border-t border-line py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
          <h2 className="display h-md lg:col-span-3">Stack</h2>
          <ul className="flex flex-wrap gap-2 lg:col-span-7 lg:col-start-5">
            {p.stack.map((s) => (
              <li key={s} className="border border-line px-3 py-1.5 text-[0.95rem]">{s}</li>
            ))}
          </ul>
        </Reveal>
        <Block label="Result" items={p.result} />
      </div>

      <section className="mt-16 bg-paper-2 md:mt-28" aria-labelledby="next-h">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="next-h" className="display h-lg">Have a similar problem?</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <EmailButton />
              <BookButton />
            </div>
          </div>
          {projects.length > 1 && (
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="label">Next case study</p>
              <Link href={`/work/${next.slug}`} className="group mt-3 block">
                <span className="display h-md block group-hover:text-accent">{next.title}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-[0.95rem]">
                  Read it <span className="arrow" aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
