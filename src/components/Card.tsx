import type { ReactNode } from "react";

/** The white panel every home-page section sits in. */
export function Card({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative rounded-3xl border border-line bg-card px-5 py-10 shadow-card sm:px-12 sm:py-14 lg:px-16 ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <header className="mb-8 sm:mb-10">
      <h2 className="font-serif text-[2.75rem] leading-none tracking-tight text-ink sm:text-6xl">{title}</h2>
      {sub && <p className="mt-3 text-lg text-body sm:text-xl">{sub}</p>}
    </header>
  );
}
