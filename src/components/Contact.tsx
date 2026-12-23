"use client";

import { useState, type ReactNode } from "react";
import { site } from "@/content/site";
import { CheckIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "./Icons";

const chip =
  "inline-flex h-10 items-center gap-2 rounded-lg bg-chip px-3.5 text-[0.95rem] font-medium text-ink transition-colors hover:bg-line";

function ExternalChip({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={chip}>
      {children}
    </a>
  );
}

/** Email chip: clicking copies the address; the mail link is still there for keyboard and screen readers. */
export function EmailChip({ className = chip }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy(e: React.MouseEvent) {
    // Fall back to the mailto link if the clipboard is unavailable.
    if (!navigator.clipboard) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <a href={`mailto:${site.email}`} onClick={copy} className={className} title="Click to copy">
      {copied ? <CheckIcon className="size-4" /> : <MailIcon />}
      <span>{copied ? "Copied!" : site.email}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </a>
  );
}

export function ContactChips() {
  const { x, github, linkedin } = site.socials;
  return (
    <div className="flex flex-wrap gap-2.5">
      <EmailChip />
      <ExternalChip href={x.url} label={`X: @${x.handle}`}>
        <XIcon /> {x.handle}
      </ExternalChip>
      <ExternalChip href={github.url} label={`GitHub: ${github.handle}`}>
        <GitHubIcon /> {github.handle}
      </ExternalChip>
      <ExternalChip href={linkedin.url} label={`LinkedIn: ${linkedin.handle}`}>
        <LinkedInIcon /> {linkedin.handle}
      </ExternalChip>
      <a href={site.resume} target="_blank" rel="noopener" className={chip}>
        <FileIcon /> resume
      </a>
    </div>
  );
}
