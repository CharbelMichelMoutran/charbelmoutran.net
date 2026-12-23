import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, type Figure, type Section } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectGrid";
import { ArrowLeft, ArrowUpRight } from "@/components/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · Charbel Moutran`,
      description: project.dek,
      url: `/projects/${project.slug}`,
      images: [{ url: project.cover, alt: project.coverAlt }],
    },
    twitter: { card: "summary_large_image", images: [project.cover] },
  };
}

function Figures({ figures }: { figures: Figure[] }) {
  const phones = figures.filter((f) => f.kind === "phone" || f.kind === "panel");
  const wides = figures.filter((f) => !f.kind || f.kind === "wide");
  return (
    <>
      {wides.length > 0 && (
        <div className={`mt-8 grid gap-5 ${wides.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {wides.map((f) => (
            <figure key={f.src}>
              <div className="overflow-hidden rounded-2xl border border-line bg-chip">
                <Image src={f.src} alt={f.alt} width={1800} height={1000} sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full" />
              </div>
              {f.caption && <figcaption className="mt-2.5 text-sm text-muted">{f.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
      {phones.length > 0 && (
        <div className="mt-8 flex flex-wrap justify-center gap-6 sm:gap-8">
          {phones.map((f) => (
            <figure key={f.src} className={f.kind === "panel" ? "w-full max-w-[22rem]" : "w-[44%] max-w-[15rem] min-w-[9rem] sm:w-[30%]"}>
              {f.kind === "panel" ? (
                <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-card">
                  <Image src={f.src} alt={f.alt} width={800} height={1152} sizes="352px" className="h-auto w-full" />
                </div>
              ) : (
                <div className="overflow-hidden rounded-[1.75rem] border-[6px] border-[#161616] bg-[#161616] shadow-card dark:border-[#2a2d2c]">
                  <Image src={f.src} alt={f.alt} width={800} height={1600} sizes="240px" className="h-auto w-full rounded-[1.3rem]" />
                </div>
              )}
              {f.caption && <figcaption className="mt-3 text-center text-sm text-muted">{f.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </>
  );
}

function SectionBlock({ section }: { section: Section }) {
  const List = section.numbered ? "ol" : "ul";
  return (
    <section className="border-t border-line pt-10">
      <h2 className="font-serif text-[2.2rem] leading-tight text-ink sm:text-[2.6rem]">{section.heading}</h2>
      {section.body?.map((p) => (
        <p key={p} className="mt-4 text-lg leading-relaxed text-body">
          {p}
        </p>
      ))}
      {section.bullets && (
        <List className={`mt-5 space-y-3 text-lg leading-relaxed text-body ${section.numbered ? "list-none [counter-reset:step]" : ""}`}>
          {section.bullets.map((b) => {
            const [lead, ...rest] = b.split(": ");
            const hasLead = rest.length > 0 && lead.length < 28;
            return (
              <li
                key={b}
                className={`relative pl-8 ${section.numbered ? "[counter-increment:step] before:absolute before:top-[0.2rem] before:left-0 before:font-mono before:text-sm before:text-accent before:content-[counter(step,decimal-leading-zero)]" : "before:absolute before:top-[0.72rem] before:left-2 before:size-1.5 before:rounded-full before:bg-accent"}`}
              >
                {hasLead ? (
                  <>
                    <strong className="font-medium text-ink">{lead}:</strong> {rest.join(": ")}
                  </>
                ) : (
                  b
                )}
              </li>
            );
          })}
        </List>
      )}
      {section.after?.map((p) => (
          <p key={p} className="mt-5 text-lg leading-relaxed text-body">
            {p}
          </p>
        ))}
      {section.figures && <Figures figures={section.figures} />}
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <article className="mx-auto max-w-6xl px-4 pt-4 pb-6 sm:px-6 sm:pt-8">
      <div className="rounded-3xl border border-line bg-card px-5 py-8 shadow-card sm:px-12 sm:py-12 lg:px-16">
        <Link href="/#projects" className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-ink">
          <ArrowLeft /> all projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">Project · {project.date}</p>
          <h1 className="mt-3 font-serif text-6xl leading-[0.95] tracking-tight text-ink sm:text-7xl">{project.title}</h1>
          <p className="mt-4 text-xl leading-snug text-body sm:text-2xl">{project.dek}</p>
        </header>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 lg:grid-cols-4">
          <div>
            <dt className="font-mono text-xs tracking-[0.1em] text-muted uppercase">Role</dt>
            <dd className="mt-1.5 text-[0.95rem] text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs tracking-[0.1em] text-muted uppercase">Status</dt>
            <dd className="mt-1.5 text-[0.95rem] text-ink">{project.status}</dd>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <dt className="font-mono text-xs tracking-[0.1em] text-muted uppercase">Built with</dt>
            <dd className="mt-1.5 text-[0.95rem] text-ink">{project.stack.join(" · ")}</dd>
          </div>
          {project.url && (
            <div className="col-span-2 lg:col-span-1">
              <dt className="font-mono text-xs tracking-[0.1em] text-muted uppercase">Live</dt>
              <dd className="mt-1.5 text-[0.95rem]">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                  {project.urlLabel} <ArrowUpRight />
                </a>
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-chip">
          <Image src={project.cover} alt={project.coverAlt} width={1800} height={1100} preload sizes="(min-width: 1152px) 1024px, 100vw" className="h-auto max-h-[36rem] w-full object-cover" />
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="text-xl leading-relaxed text-ink sm:text-[1.35rem]">{project.summary}</p>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {project.stats.map((s) => (
              <div key={s.label} className="bg-card p-4 sm:p-5">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-serif text-[2.1rem] leading-none whitespace-nowrap text-ink">{s.value}</span>
                  <span className="mt-2 block text-sm leading-snug text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 space-y-12">
            {project.sections.map((s) => (
              <SectionBlock key={s.heading} section={s} />
            ))}
          </div>

          {project.url && (
            <div className="mt-14 flex flex-col items-start gap-4 rounded-2xl bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <p className="font-serif text-3xl leading-tight text-ink">See it live.</p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.95rem] font-medium text-card transition-opacity hover:opacity-85"
              >
                Open {project.urlLabel} <ArrowUpRight />
              </a>
            </div>
          )}
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-6 rounded-3xl border border-line bg-card px-5 py-10 shadow-card sm:px-12 lg:px-16">
          <h2 className="font-serif text-4xl text-ink">More projects</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
