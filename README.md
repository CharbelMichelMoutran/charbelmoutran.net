# charbelmoutran.net

Personal site of Charbel Moutran. Next.js (static export) + Tailwind, hosted on Vercel.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Adding a project

1. Put its images in `public/images/projects/<slug>/` (a `cover.webp` around 1600×1000 works best).
2. Add an entry to `src/content/projects.ts`.

The home-page grid and the `/projects/<slug>` case-study page are generated from that entry. The grid lays itself out for any number of projects: with an odd count the first project is featured full width (it uses `coverWide` if you provide one).

## Editing other content

- Highlights, research entries, links: `src/content/site.ts`
- Home page sections: `src/app/page.tsx`
- Resume PDF: `public/charbel-moutran-resume.pdf` (built from `../resume/resume.tex`, web version without phone number)
