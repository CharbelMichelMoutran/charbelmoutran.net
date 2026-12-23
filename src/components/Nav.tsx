import Link from "next/link";
import { site } from "@/content/site";
import { XIcon } from "./Icons";

const links = [
  { href: "/#research", label: "research" },
  { href: "/#projects", label: "projects" },
  { href: "/#contact", label: "contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6"
      >
        <Link href="/" className="font-serif text-[1.35rem] leading-none text-ink">
          charbelmoutran<span className="text-muted">.net</span>
        </Link>
        <ul className="flex items-center gap-1 font-mono text-[0.8rem] sm:gap-2 sm:text-sm">
          {links.map((l) => (
            <li key={l.href} className={l.label === "research" ? "hidden sm:block" : undefined}>
              <Link
                href={l.href}
                className="rounded-md px-2 py-1.5 text-body transition-colors hover:bg-chip hover:text-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={site.socials.x.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="ml-1 grid size-8 place-items-center rounded-md text-ink transition-colors hover:bg-chip"
            >
              <XIcon />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
