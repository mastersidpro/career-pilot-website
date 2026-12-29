# CareerPilot website

CareerPilot is an offline Android app for Filipino job seekers. This repository contains its public website, where visitors can explore the resume builder, application tracker, and interview practice tools, download the APK, and read the privacy policy and terms of use.

The site uses the Next.js App Router, React, TypeScript, and Tailwind CSS.

## Run locally

Use Node.js 24 and npm. From the repository root, run these commands.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You can preview the site without an environment file. To test the download link or analytics, configure the variables below and restart the development server.

## Environment variables

Create `.env.local` in the repository root for local overrides. Git ignores this file. All three values are public, so keep secrets out of them.

| Variable | Purpose | When omitted |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, social previews, structured data, and the sitemap. Bare hostnames default to HTTPS. Explicit HTTP and HTTPS URLs keep their scheme. | Uses `https://career-pilot-website.vercel.app`. |
| `NEXT_PUBLIC_APK_URL` | Public URL of the Android release linked from **Download APK** in the header. | The link remains visible but has no download destination. |
| `NEXT_PUBLIC_GA_ID` | Accepts a GA4 measurement ID (`G-…`) or a Google Tag Manager container ID (`GTM-…`). | Analytics stays off. |

A GA4 measurement ID loads Google Analytics directly. A Tag Manager ID loads the container only. For GA4 tracking through Tag Manager, configure and publish a Google tag for the GA4 property inside that container.

## Build and deploy

Run the checks and preview the production build locally.

```sh
npm run lint
npm run build
npm start
```

On Vercel, set the environment variables for each deployment environment before building. Next.js embeds public values at build time, so redeploy after changing them. Leave `NEXT_PUBLIC_GA_ID` unset in Preview to keep test visits out of production analytics. Vercel previews request that search engines skip indexing and following links.

After deployment, check that **Download APK** opens the intended release and that [the sitemap](https://career-pilot-website.vercel.app/sitemap.xml) lists the production domain.

## Where to make changes

| File | What it controls |
| --- | --- |
| [app/page.tsx](app/page.tsx) | Homepage sections and their order |
| [app/tools.ts](app/tools.ts) | Feature explorer content |
| [app/components/header.tsx](app/components/header.tsx) | Navigation and APK download link |
| [app/layout.tsx](app/layout.tsx) | Shared layout, analytics, and indexing settings |
| [app/seo.ts](app/seo.ts) | Site URL, page metadata, and routes included in the sitemap |
| [app/privacy-policy/page.tsx](app/privacy-policy/page.tsx) and [app/terms-of-use/page.tsx](app/terms-of-use/page.tsx) | Legal pages |
