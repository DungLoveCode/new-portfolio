# Luong Tuan Dung

[View the live portfolio](https://luongtuandung.id.vn)

Personal portfolio built with Next.js, TypeScript, Tailwind CSS and shadcn/ui. The Paper Plane homepage introduces my work, studies and interests. The interactive [plane model](public/models/signature.glb) loads for larger screens with a fine pointer. A [static render](public/branding/plane.webp) covers phones, reduced motion and WebGL failures.

## Local development

Use Bun 1.4.4. Run `bun install --frozen-lockfile` and `bun run dev`. Open http://localhost:3000. Check changes with `bun run lint`, `bunx tsc --noEmit` and `bun run build`. The build fetches Geist, Geist Mono and Newsreader for self-hosting.

## Components

The existing Tailwind CSS v4 Turbopack loader processes src/app/globals.css. Edit theme tokens there. next-themes applies the dark class and defaults to the system preference. Use components.json for the Radix shadcn preset and aliases. Button, Dropdown Menu, Dialog and the required form primitives are installed. Check src/components/ui before adding a component. When needed run `bunx --bun shadcn@latest add <component>`, review the diff and use cn from @/lib/utils.

## Structure

Use src/config/site.ts for identity, links and anchor IDs. Keep the root layout responsible for fonts, default metadata and global navigation. New homepage sections should use the matching ID and tabIndex={-1} for keyboard navigation. Use src/components/layout for the shell, src/components/ui for primitives, src/components/sections for homepage sections and src/components/features for the contact form. Edit src/data/profile.ts for activities, education and skills. The project list in src/data/projects.ts supplies case studies, links, metadata and the pre-stream 404 check in src/proxy.ts.

## Search and sharing

The homepage and three case studies use [branded previews](public/og), canonical URLs and server-rendered JSON-LD.See the live [sitemap](https://luongtuandung.id.vn/sitemap.xml) and [robots.txt](https://luongtuandung.id.vn/robots.txt).

## Hosting

Use the Next.js preset with the project root, Bun lockfile and default output directory. The [contact endpoint](src/app/api/contact/route.ts) needs a server runtime. Configure `RESEND_API_KEY` and `CONTACT_EMAIL` as private server variables using [.env.example](.env.example) as the template. For local development keep values in `.env.local`. The Google Search Console token is optional.
