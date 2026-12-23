import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

/**
 * With an odd count, the first project is featured full width. The rest pair
 * up in alternating wide/narrow rows (7/5, then 5/7, ...), so any number of
 * projects lays out cleanly.
 */
function spanFor(index: number, total: number) {
  const featured = total % 2 === 1;
  if (featured && index === 0) return "md:col-span-12";
  const i = featured ? index - 1 : index;
  const first = i % 2 === 0;
  const wideFirst = Math.floor(i / 2) % 2 === 0;
  return first === wideFirst ? "md:col-span-7" : "md:col-span-5";
}

export function ProjectCard({
  project,
  featured = false,
  className = "",
}: {
  project: Project;
  featured?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative block h-80 overflow-hidden rounded-2xl border border-line bg-chip shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:h-80 ${featured ? "md:h-[25rem]" : ""} ${className}`}
    >
      <Image
        src={featured ? (project.coverWide ?? project.cover) : project.cover}
        alt={project.coverAlt}
        fill
        sizes="(min-width: 768px) 700px, 100vw"
        className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
      />
      <span className="absolute top-3 left-3 rounded-md border border-line bg-card/95 px-2 py-0.5 font-mono text-xs text-ink">
        {project.year}
      </span>
      <div className="absolute right-3 bottom-3 left-3 sm:right-auto sm:max-w-[85%]">
        <div className="rounded-xl border border-line bg-card/95 px-3.5 py-2.5 backdrop-blur-sm">
          <h3 className="font-serif text-[1.75rem] leading-tight text-ink">
            {project.title}
            <span aria-hidden="true" className="ml-2 inline-block translate-y-[-2px] text-base text-muted transition group-hover:translate-x-0.5 group-hover:text-accent">
              →
            </span>
          </h3>
          <p className="text-[0.95rem] leading-snug text-body">{project.dek}</p>
        </div>
      </div>
    </Link>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
      {projects.map((p, i) => (
        <ProjectCard
          key={p.slug}
          project={p}
          featured={projects.length % 2 === 1 && i === 0}
          className={spanFor(i, projects.length)}
        />
      ))}
    </div>
  );
}
