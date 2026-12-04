# One Tech — AI & Technology News Platform · Category: Content site
> Project overview and scope; this repository contains documentation only, not implementation source code.

## Project Overview
An Arabic technical content site covering AI tools, industrial automation systems, and phone and app reviews, hosted on the anasnet.com subdomain.

## Highlights
- Original daily content (30-50 articles at least before launch) about artificial intelligence, automation, and reviews
- Fast, responsive, SSL-secured, with sources compliant with policies
- Built to meet content requirements of AdSense/Adsterra/Monetag/Zeydoo

## Role
Develop a responsive Arabic tech content site, prepare it for publication, improve visibility, and configure security settings.

## Technologies used
HTML/CSS/JS, Cloudflare Pages, SSL/HTTPS, SEO, AdSense

Details in [TECHSTACK.md](./TECHSTACK.md).

## Implementation (v1)
- Astro static site under `websites/`: home, category pages, article pages, client-side search, about, contact, privacy and terms.
- 30 evergreen Arabic explainers (AI, automation, phones, apps). Each is written from the text of a Wikipedia page, which is linked at the end of the article. A model drafts the text and an automated pass checks every number against the source; sentences with unmatched numbers are removed.
- Docker: `docker compose up --build` serves the built site on port 8080. GitHub Actions runs tests, the build and a container smoke test.
- Hosting: Vercel (root directory `websites`, framework Astro). Live: https://one-tech-website-six.vercel.app/

## Future development
- More articles and a reviews section with real hands-on testing.
- AI tools directory with verified pricing from official pages.
- Ad slots only after real ad accounts exist.
