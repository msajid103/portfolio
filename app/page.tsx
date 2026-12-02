import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { about, availability, experience, fiverr, proof, services, site, techGroups } from "@/data/site";
import BrowserFrame from "@/components/BrowserFrame";
import { BookButton, EmailButton } from "@/components/Cta";
import { Arrow, ArrowUpRight, IconAI, IconBackend, IconData, IconFrontend } from "@/components/Icons";
import { CountUp, Magnetic, Parallax, Spot } from "@/components/Motion";
import { Reveal } from "@/components/Reveal";
import SplitWords from "@/components/SplitWords";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
};

const stats = [
  { n: 37, suffix: "", label: "five-star reviews on Fiverr" },
  { n: 2, suffix: "+", label: "years of client work" },
  { n: 15, suffix: "+", label: "months as main developer on My Build Hub" },
];

const groupIcons = [IconFrontend, IconBackend, IconData, IconAI];

export default function Home() {
  const socials = [
    { label: "LinkedIn", href: site.social.linkedin },
    { label: "GitHub", href: site.social.github },
    { label: "Fiverr", href: site.social.fiverr },
  ].filter((s) => s.href);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden" aria-labelledby="hero-h">
        <Parallax speed={0.25} className="absolute inset-0 -z-10">
          <div className="aurora"><i /><i /><i /></div>
        </Parallax>
        <div className="grid-bg -z-10" />
        <div className="wrap flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-16 pt-20 md:pb-24 md:pt-28">
          {availability && (
            <p className="rise glass mb-8 inline-flex w-fit items-center gap-3 !rounded-full px-4 py-2 text-sm" style={{ "--d": "0s" } as React.CSSProperties}>
              <span className="pulse" aria-hidden="true" />
              {availability}
            </p>
          )}
          <h1 id="hero-h" className="display h-hero max-w-[19ch]">
            <SplitWords text="Full-stack software engineer for SaaS billing, admin and AI." accentFrom={5} />
          </h1>
          <p className="rise mt-8 max-w-[44ch] text-lg text-mute md:text-xl" style={{ "--d": "0.45s" } as React.CSSProperties}>
            I&rsquo;m Sajid, based in {site.location}. I fix Stripe billing, build admin panels and ship chatbots that call real tools.
          </p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={{ "--d": "0.55s" } as React.CSSProperties}>
            <Magnetic>
              <Link href="#work" className="btn btn-solid">
                View projects <span className="arrow"><Arrow /></span>
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${site.email}`} className="btn btn-line">Contact me</a>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ABOUT: bento */}
      <section id="about" className="section" aria-labelledby="about-h">
        <div className="wrap">
          <Reveal>
            <p className="label">About</p>
            <h2 id="about-h" className="display h-lg mt-4 max-w-[18ch]">Engineer first, freelancer by trade.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Spot className="glass h-full p-7 md:p-10">
                <p className="display h-md max-w-[26ch]">{about.intro}</p>
                <p className="mt-6 max-w-[56ch] text-mute">{about.paragraphs[1]}</p>
                <Link href="/about" className="link-u mt-8 inline-flex items-center gap-2 font-medium">
                  More about me <span className="arrow"><Arrow /></span>
                </Link>
              </Spot>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.08 * (i + 1)} className={i === 2 ? "sm:col-span-2" : ""}>
                  <Spot className="glass h-full p-6 md:p-7">
                    <p className="display text-5xl md:text-6xl grad-text"><CountUp to={s.n} suffix={s.suffix} /></p>
                    <p className="mt-2 text-sm text-mute">{s.label}</p>
                  </Spot>
                </Reveal>
              ))}
              <Reveal delay={0.32} className="sm:col-span-2">
                <Spot className="glass p-6 md:p-7">
                  <p className="label">Also</p>
                  <ul className="mt-3 space-y-2 text-[0.95rem]">
                    {proof.facts.slice(1, 3).map((f) => (
                      <li key={f.k}>{f.v}</li>
                    ))}
                  </ul>
                </Spot>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="work" className="section" aria-labelledby="work-h">
        <div className="wrap">
          <Reveal className="flex items-end justify-between gap-6">
            <div>
              <p className="label">Featured projects</p>
              <h2 id="work-h" className="display h-xl mt-4">Selected work</h2>
            </div>
            {projects.length > 1 && <p className="label hidden pb-3 sm:block">01 to 0{projects.length}</p>}
          </Reveal>
          <ul className="mt-14 flex flex-col gap-8 md:mt-20 md:gap-14">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Reveal>
                  <Spot className="glass group p-4 md:p-6">
                    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.01] motion-reduce:transform-none">
                          <BrowserFrame project={p} priority={i === 0} sizes="(min-width: 1024px) 55vw, 100vw" />
                        </div>
                      </div>
                      <div className="p-2 lg:col-span-5 md:p-4">
                        <p className="label">0{i + 1} / {p.role}</p>
                        <h3 className="display h-md mt-3">
                          <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:z-10">
                            {p.title}
                          </Link>
                        </h3>
                        <p className="mt-4 text-mute">{p.kicker}</p>
                        {p.challenge && (
                          <div className="mt-5 border-l border-accent/60 pl-4 text-[0.95rem]">
                            <p className="label !text-accent-soft">Technical challenge</p>
                            <p className="mt-1 text-mute">{p.challenge}</p>
                          </div>
                        )}
                        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                          {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
                        </ul>
                        <div className="relative z-20 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem] font-medium">
                          <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-2 hover:text-accent">
                            Case study <span className="arrow"><Arrow /></span>
                          </Link>
                          {p.links?.live && (
                            <a href={p.links.live} className="link-u inline-flex items-center gap-1" target="_blank" rel="noopener noreferrer">
                              Live site <ArrowUpRight /><span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          )}
                          {p.links?.source && (
                            <a href={p.links.source} className="link-u inline-flex items-center gap-1" target="_blank" rel="noopener noreferrer">
                              Source <ArrowUpRight /><span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Spot>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="section pt-0 md:pt-0" aria-labelledby="services-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label">Services</p>
            <h2 id="services-h" className="display h-lg mt-4 lg:sticky lg:top-28">What I do</h2>
          </Reveal>
          <ol className="lg:col-span-8">
            {services.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.05}>
                  <div className="group grid gap-2 border-t border-line py-7 transition-colors hover:border-accent sm:grid-cols-[4rem_1fr_auto] sm:items-baseline md:py-9">
                    <span className="label">0{i + 1}</span>
                    <div>
                      <h3 className="display h-md transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transform-none">{s.title}</h3>
                      <p className="mt-3 max-w-[50ch] text-mute">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section bg-paper-2" aria-labelledby="tech-h">
        <div className="wrap">
          <Reveal>
            <p className="label">Skills and technologies</p>
            <h2 id="tech-h" className="display h-lg mt-4 max-w-[16ch]">The tools I reach for.</h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
            {techGroups.map((g, i) => {
              const Icon = groupIcons[i % groupIcons.length];
              return (
                <li key={g.label}>
                  <Reveal delay={0.06 * i} className="h-full">
                    <Spot className="glass h-full p-7 md:p-8">
                      <div className="flex items-center gap-4 text-accent">
                        <Icon />
                        <h3 className="display text-3xl text-ink">{g.label}</h3>
                      </div>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {g.items.map((t) => <li key={t} className="chip">{t}</li>)}
                      </ul>
                    </Spot>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* CLIENT REVIEWS: appears once real reviews are added to data/site.ts */}
      {fiverr.reviews.length > 0 && (
        <section className="section pt-0 md:pt-0" aria-labelledby="reviews-h">
          <div className="wrap">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="label">Client reviews</p>
                <h2 id="reviews-h" className="display h-lg mt-4">What clients say.</h2>
              </div>
              <p className="text-mute">
                {[fiverr.rating && `${fiverr.rating} rating`, `${fiverr.reviewCount} reviews on Fiverr`, fiverr.level].filter(Boolean).join(" / ")}
              </p>
            </Reveal>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {fiverr.reviews.map((r, i) => (
                <li key={r.quote}>
                  <Reveal delay={0.06 * i} className="h-full">
                    <Spot className="glass h-full p-7 md:p-8">
                      <blockquote>
                        <p className="display text-2xl leading-snug md:text-3xl">&ldquo;{r.quote}&rdquo;</p>
                        <footer className="mt-6 text-sm text-mute">
                          {r.name}{r.country ? `, ${r.country}` : ""}{r.gig ? ` (${r.gig} gig)` : ""}
                        </footer>
                      </blockquote>
                    </Spot>
                  </Reveal>
                </li>
              ))}
            </ul>
            {site.social.fiverr && (
              <a href={site.social.fiverr} className="link-u mt-8 inline-block" target="_blank" rel="noopener noreferrer">
                Read all reviews on Fiverr<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </section>
      )}

      {/* EXPERIENCE */}
      <section className="section" aria-labelledby="exp-h">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label">Experience</p>
            <h2 id="exp-h" className="display h-lg mt-4 lg:sticky lg:top-28">Where I&rsquo;ve worked.</h2>
          </Reveal>
          <ol className="relative lg:col-span-8">
            <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-accent via-line to-transparent" />
            {experience.map((e, i) => (
              <li key={e.org}>
                <Reveal delay={i * 0.05} className="relative pb-12 pl-9 last:pb-0">
                  <span aria-hidden="true" className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-accent bg-paper" />
                  {e.period && <p className="label">{e.period}</p>}
                  <h3 className="display h-md mt-2">{e.role}</h3>
                  <p className="mt-1 text-accent-soft">{e.org}</p>
                  {e.points.length > 0 && (
                    <ul className="mt-4 space-y-2 text-mute">
                      {e.points.map((pt) => (
                        <li key={pt} className="max-w-[56ch]">{pt}</li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section relative isolate overflow-hidden" aria-labelledby="contact-h">
        <div className="aurora -z-10 opacity-70"><i /><i /><i /></div>
        <div className="wrap">
          <Reveal>
            <p className="label">Contact</p>
            <h2 id="contact-h" className="display h-xl mt-5 max-w-[13ch]">
              Let&rsquo;s fix what is <span className="grad-text italic">broken.</span>
            </h2>
            <p className="mt-8 max-w-[42ch] text-lg text-mute md:text-xl">
              Send two or three lines about the problem. I&rsquo;ll reply with whether I can help and what I&rsquo;d do first.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <EmailButton />
              <BookButton />
            </div>
            <p className="mt-6">
              <a href={`mailto:${site.email}`} className="link-u break-all">{site.email}</a>
            </p>
            {socials.length > 0 && (
              <ul className="mt-10 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="btn btn-line !min-h-0 !py-2.5 text-[0.95rem]" target="_blank" rel="noopener noreferrer">
                      {s.label} <ArrowUpRight /><span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
