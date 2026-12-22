# stvcloud.com

Steven Yepes's public resume and portfolio. Astro, Spanish at `/`, English at `/en/`,
deployed to Cloudflare. Content lives in `src/data/`, UI strings in `src/i18n/ui.ts`.

- Build: `npm run build`. Deploy: `npm run deploy`. Dev: `npx astro dev --background`.
- Every user-facing string exists in both `es` and `en`.
- Design follows Demeteo's tokens in `src/styles/global.css`: one indigo accent, status
  colours only for meaning, no new hex values outside that file.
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
