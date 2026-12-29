# stvcloud.com

Steven Yepes's public resume and portfolio. Astro, Spanish at `/`, English at `/en/`,
deployed to Cloudflare. Content lives in `src/data/`, UI strings in `src/i18n/ui.ts`.

- Build: `npm run build`. Deploy: `npm run deploy`. Dev: `npx astro dev --background`.
- Every user-facing string exists in both `es` and `en`.
- Design follows Greek painted pottery, with tokens in `src/styles/global.css`: black glaze,
  one clay accent, clay as a full field only in the hero, the way out of the cave and the closing. GFS Didot for
  titles, GFS Neohellenic for text. Project drawings use the same clay ink, no colour per project. No new hex values outside that file.
- Demeteo's page keeps the product's own indigo tokens, under `[data-theme='demeteo']`.
- Orfeo's page is the white-ground pottery: black line on white, Egyptian blue as the one
  accent and as a full field for privacy, under `[data-theme='orfeo']`. Its privacy claims
  were checked in Orfeo's code; check there again before changing one.
- No resume download, PDF or print layout: removed on purpose, don't add them back.

## Publishing is public

The repo is public and `src/` is served on stvcloud.com, so a push or deploy publishes.
Before one that adds personal contact details, employer or client information beyond
the public LinkedIn profile, anything about private GitLab projects, or something
previously removed from the site: stop, quote each item, say where it will appear, and
wait for an explicit yes to that question.

## Deploy gotchas

- DNS is on Cloudflare; `wrangler.jsonc` claims `stvcloud.com` and `www` as custom
  domains, which fails if those hostnames already have DNS records. `wrangler login`'s
  token can't edit DNS: ask the owner to delete them in the dashboard.
- CI needs repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
