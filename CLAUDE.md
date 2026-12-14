# Working on smartfees-website

- Stack: Next.js 16 + Payload CMS 3.96 (Postgres). Content types in `src/collections`, `src/globals`.
- Any change to collections/globals needs a committed migration (`npm run migrate:create <name>`), then `npm run generate:types` and `npm run generate:importmap`.
- Public queries use `overrideAccess: false` so consent and publishing rules always apply. Keep it that way.
- Before pushing: `npx tsc --noEmit` and `npm run build` must pass.
- Work on `feat/...` branches with pull requests into `staging`. Never push to or merge into `main` without Chim's approval. Review chain: Claude builds, Codex reviews, Chim approves.
- Hosting is the shared Contabo VPS behind Daimova's Caddy. Never change Daimova, Permit Pending or the Caddy container beyond adding the Smartfees site block. Ask before any change on the live server.
- Copy rules: no "licensed"/"RBM-approved" claims until the Reserve Bank of Malawi letter is issued; partner logos only with written approval; schools listed only with consent; no invented numbers or testimonials.
- Design: brand blues #4276F0 and #0229AA, mobile-first and light on data.
