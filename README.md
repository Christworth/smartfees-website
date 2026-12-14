# Smartfees website

Public website and content admin for **smartfees.mw**, the school-fee payment platform by Smart Technologies Ltd.

- **Website:** Next.js 16, server-rendered, mobile-first.
- **Admin panel:** Payload CMS 3 at `/admin`, in the same app.
- **Database:** PostgreSQL 16.
- **Hosting:** Docker on the shared Contabo VPS, behind the existing Caddy proxy.

## What staff can manage at /admin

| Section | What it holds | Shown publicly when |
| --- | --- | --- |
| Stories | News, school stories, product updates (drafts, preview, version history) | Published by an editor or admin |
| Schools | Onboarded schools: logo, district, region, Live / Onboarding | "The school has agreed to be listed" is ticked |
| Partners | Airtel Money, TNM Mpamba, OneKhusa and others, with logos | Active **and** "approved logo use in writing" is ticked |
| Media | Images, logos, PDFs, APK; auto-resized to WebP | When used on a page |
| App download | Google Play / App Store links, APK, QR code, install steps | Always |
| Site settings | Home-page text, "How it works", stats, contact details, social links, FAQs | Always |
| Enquiries | Demo requests and contact messages from the site forms | Never (staff only) |
| Users | Staff accounts and roles | Never |

Roles: **Admin** (everything), **Editor** (publish content), **Contributor** (drafts and uploads; cannot publish). The first account created becomes an admin.

## Local development

Requires Node 22 and a local PostgreSQL.

```bash
cp .env.example .env          # set DATABASE_URL and PAYLOAD_SECRET
npm install
npm run migrate               # create the tables
npm run seed                  # starter partners, "How it works" steps, a PIN-safety FAQ
npm run dev                   # http://localhost:3000 and http://localhost:3000/admin
```

### Changing the content model

1. Edit files in `src/collections` or `src/globals`.
2. `npm run migrate:create <short-name>` and commit the new file in `src/migrations`.
3. `npm run generate:types` and `npm run generate:importmap`.

Production applies pending migrations automatically on start.

## Branches and review

- `main` = live site. Every push deploys to Contabo (`.github/workflows/deploy.yml`).
- `staging` = integration branch for review.
- Feature branches (`feat/...`) open pull requests into `staging`; CI type-checks and builds.
- Review chain: Claude builds a branch, Codex reviews, Chim approves. Nothing merges to `main` without Chim's approval.

## First deployment on the Contabo VPS

The VPS already runs Daimova (whose Caddy container holds ports 80/443) and Permit Pending. **Do not replace or restart that Caddy, and do not touch the other apps.**

1. **Check capacity:** `free -h`, `df -h`, `docker stats --no-stream`.
2. **Read-only deploy key:** on the VPS, create an SSH key for this repo, add its public half in GitHub under *Settings → Deploy keys* (read-only), then
   `git clone git@github.com:Christworth/smartfees-website.git ~/apps/smartfees`.
3. **Settings:** `cd ~/apps/smartfees && cp .env.example .env`, fill in `PAYLOAD_SECRET`, `POSTGRES_PASSWORD`, `NEXT_PUBLIC_SERVER_URL=https://smartfees.mw`, and `APP_PORT` (a free local port: 3100 for live, 3101 for test; Daimova's Caddy uses host networking and forwards to localhost). Then `chmod 600 .env`.
4. **Start:** `docker compose up -d --build`.
5. **Caddy:** back up the current Caddyfile, append the blocks in `deploy/Caddyfile.smartfees`, then validate and **reload** (commands are in that file). Check Daimova and Permit Pending still load.
6. **DNS at Africa Registry:** A records for `smartfees.mw` and `www.smartfees.mw` to the VPS IP. Caddy issues HTTPS certificates automatically.
7. **First admin:** open `https://smartfees.mw/admin` and create the first account.
8. **Backups:** add `deploy/backup.sh` to cron and copy the backup folder off-site.

## Automatic deploys

Add these repository secrets in GitHub (*Settings → Secrets and variables → Actions*), using a dedicated deploy user and key, not a personal key:

- `CONTABO_HOST`: the VPS IP
- `CONTABO_USER`: the deploy user on the VPS (needs Docker access and owns `~/apps/smartfees`)
- `CONTABO_DEPLOY_KEY`: the private SSH key for that user

Rollback: each deploy tags the previous image with its commit hash. Retag it as `latest` and run `docker compose up -d sfweb`.

## Content rules

- Never describe Smartfees as "licensed" or "RBM-approved" until the Reserve Bank of Malawi's Letter of No Objection is issued.
- Show partner logos only with written approval, and list schools only with their consent.
- Never invent figures, testimonials or quotes.
- Photos of children need signed consent (tick the box on the media item).
