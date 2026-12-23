import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pt-6 pb-10 sm:px-6">
      <div className="flex flex-col gap-2 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>Built between Catan turns. Will trade wood for sheep.</p>
      </div>
    </footer>
  );
}
