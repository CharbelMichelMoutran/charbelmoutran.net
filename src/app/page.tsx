import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Card, SectionHeading } from "@/components/Card";
import { ContactChips, EmailChip } from "@/components/Contact";
import { LinkedInIcon } from "@/components/Icons";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/content/projects";
import { highlights, research, site } from "@/content/site";

function Intro() {
  return (
    <Card className="pt-[7.5rem] sm:pt-16">
      <div className="sm:pr-72">
        <h2 className="font-serif text-[2.75rem] leading-none tracking-tight text-ink sm:text-[3.4rem]">
          Hey there!
        </h2>
        <p className="mt-5 text-xl leading-relaxed text-body">
          I&apos;m <span className="font-serif text-[1.45rem] text-ink">Charbel</span>, a builder and{" "}
          <span className="font-medium text-cardinal">Stanford</span> student from{" "}
          <span className="whitespace-nowrap font-medium text-accent">
            <span aria-hidden="true">🇱🇧 </span>Zahlé, Lebanon
          </span>
          .
        </p>
      </div>

      <div className="mt-7 flex items-start gap-3 border-l-2 border-line pl-4">
        <span className="animate-pulse-dot mt-[0.42rem] size-2.5 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-green-700 uppercase dark:text-green-400">Now</p>
          <p className="mt-1 text-lg text-ink">CS @ Stanford · Researcher @ SAIL (NeuroAI Lab)</p>
        </div>
      </div>

      <p className="mt-9 text-xl text-ink">Here are the coolest things I&apos;ve done:</p>
      <ul className="mt-4 space-y-3">
        {highlights.map((h) => {
          const strong = h.href ? (
            <Link href={h.href} className="font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent">
              {h.strong}
            </Link>
          ) : (
            <strong className="font-medium text-ink">{h.strong}</strong>
          );
          return (
            <li key={h.strong} className="flex gap-3.5 text-lg leading-relaxed">
              <span aria-hidden="true" className="w-6 shrink-0 text-center">
                {h.emoji}
              </span>
              <span>
                {h.text} {strong} {h.after}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-10">
        <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">Writing published in:</p>
        <p className="mt-2.5 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-ink">
          <span className="font-serif text-2xl">
            An-Nahar <span lang="ar" dir="rtl" className="font-sans text-lg text-muted">النهار</span>
          </span>
          <span className="font-serif text-2xl italic">L&apos;Orient-Le Jour</span>
        </p>
      </div>

      <div className="mt-8">
        <ContactChips />
      </div>
    </Card>
  );
}

function Research() {
  return (
    <Card id="research">
      <SectionHeading title="Research" sub="Models, data and the hardware they run on." />
      <ol className="divide-y divide-line border-y border-line">
        {research.map((r) => (
          <li key={r.org} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-x-10">
            <div>
              <h3 className="font-serif text-[1.65rem] leading-tight text-ink">
                {r.org}
                {r.unit && <span className="text-muted"> · {r.unit}</span>}
              </h3>
              <p className="mt-0.5 text-[0.95rem] text-muted">{r.role}</p>
            </div>
            <p className="font-mono text-sm text-muted sm:order-none sm:pt-2 sm:text-right">{r.dates}</p>
            <p className="max-w-3xl text-[1.05rem] leading-relaxed text-body sm:col-span-2">{r.description}</p>
          </li>
        ))}
      </ol>
    </Card>
  );
}

function Projects() {
  return (
    <Card id="projects">
      <SectionHeading title="Projects" sub="Things I've built for problems I've seen up close." />
      <ProjectGrid projects={projects} />
    </Card>
  );
}

function About() {
  return (
    <Card id="about">
      <div className="grid gap-6 sm:grid-cols-[12rem_1fr] sm:gap-12">
        <h2 className="font-serif text-[2.75rem] leading-none text-ink sm:text-6xl">About</h2>
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-body">
          <p>
            <span className="font-medium text-ink">CS (AI/Human-Computer Interaction) at Stanford.</span> I work on AI
            design and systems engineering, and I&apos;m interested in entrepreneurship. On the side, I love talking to
            people about their work and building projects around their overlooked problems.
          </p>
          <p>
            Right now I&apos;m in the Stanford NeuroAI Lab, studying how a large multimodal mixture-of-experts model
            handles vision, audio, robotics and language. Before that, I built computer vision models for road and runway
            inspection at Oreyeon, and studied why GPU kernels run at different speeds with Prof. Izzat El Hajj at AUB.
          </p>
          <p>
            I grew up in Zahlé and speak Arabic, French and English. Away from the keyboard I&apos;m usually out for a run{" "}
            <span aria-hidden="true">🏃</span>, playing Catan <span aria-hidden="true">🎲</span> or adding to my mineral
            collection <span aria-hidden="true">💎</span>.
          </p>
        </div>
      </div>
    </Card>
  );
}

/** Closing call to action: the one thing every visitor should leave with. */
function Chat() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden rounded-3xl bg-[#0c1512] px-5 py-12 text-white shadow-card sm:px-16 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url(/images/banner.webp)] bg-cover bg-[position:70%_50%] opacity-35"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0c1512] via-[#0c1512]/85 to-[#0c1512]/40" />
      <div className="relative max-w-2xl">
        <p className="font-mono text-xs tracking-[0.12em] text-[#6cc7a0] uppercase">My door is open</p>
        <h2 className="mt-3 font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">Always happy to chat.</h2>
        <p className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl">
          If you&apos;re building something, stuck on a problem, or just want to talk about your work, I&apos;d love to
          hear about it. I&apos;m always glad to pitch in on a project, think through an idea with you or help out where I
          can, whether you&apos;re a professor, a founder or a student just getting started. Some of my favorite projects
          began with someone telling me about a problem nobody else was looking at.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <EmailChip className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[0.95rem] font-medium text-[#0c1512] transition-opacity hover:opacity-90" />
          <a
            href={site.socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-[0.95rem] font-medium text-white transition-colors hover:bg-white/10"
          >
            <LinkedInIcon /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 pt-4 pb-6 sm:space-y-6 sm:px-6 sm:pt-8">
      <Hero />
      <Intro />
      <About />
      <Research />
      <Projects />
      <Chat />
    </div>
  );
}
