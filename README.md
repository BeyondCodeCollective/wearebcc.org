<div align="center">

# Beyond Code Collective

**Close the AI literacy gap. Unlock digital dignity.**

[wearebcc.org](https://wearebcc.org)

---

English & Spanish | Ages 7 to 107 | United States & Puerto Rico

</div>

## What is BCC?

Beyond Code Collective is closing the AI literacy gap for communities long excluded from the future of work. We serve an intergenerational audience — students, career changers, parents, educators, and seniors — across the United States and Puerto Rico.

This repository is the complete website and AI-powered career quiz at [wearebcc.org](https://wearebcc.org).

## What's Inside

**Landing Page** — A single-scroll experience showcasing BCC's mission, initiatives, community stories, and calls to action. Designed by [BASIC/DEPT](https://www.basic.agency/) and built to the brand spec.

**Career Quiz** — A 7-question personality assessment that matches users to one of 12 tech career paths. Results include salary ranges, recommended BCC courses, and an AI career guide chat powered by Claude. The quiz splits into two age-appropriate tracks:

- **Youth (7-17)** — Age-appropriate language, parental guidance notices, courses like Scratch Workshops and Cybersafety
- **Adult (18+)** — Professional framing, real salary data, courses like Data Science 101 and Salesforce Administration

**Bilingual** — Every screen, disclaimer, quiz question, results email, and AI chat response exists in both English and Spanish. This isn't a translation layer — it's built into the architecture.

**Results Email** — Users receive a branded email with their full career match: personality type, ideal role, salary range, and recommended courses.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js](https://nextjs.org) 16 (App Router) + TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Phosphor Icons](https://phosphoricons.com) |
| Internationalization | [next-intl](https://next-intl-docs.vercel.app/) (EN / ES) |
| AI Chat | [Anthropic Claude](https://www.anthropic.com) SDK |
| Email | [Resend](https://resend.com) |
| Hosting | [Vercel](https://vercel.com) |

## Getting Started

```bash
# Install dependencies
npm install

# Set environment variables (see below)
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Environment Variables

| Variable | Purpose |
|----------|---------|
| `ANTHROPIC_API_KEY` | Powers the AI career guide chat |
| `RESEND_API_KEY` | Quiz results email. Key from the BCC Resend account (mail.bccacademy.io verified) |
| `RESEND_FROM_EMAIL` | From address for results emails, on mail.bccacademy.io (e.g. `BCC Career Quiz <quiz@mail.bccacademy.io>`) |
| `CONTACT_NOTIFY_RESEND_KEY` | Key for contact and partner alerts, same BCC Resend account (falls back to `RESEND_API_KEY`) |
| `CONTACT_NOTIFY_FROM` | Sender for alerts, on mail.bccacademy.io (e.g. `BCC Site <noreply@mail.bccacademy.io>`) |
| `CONTACT_NOTIFY_TO` | Comma-separated alert recipients |

### Seeding the CMS on a preview

Each Vercel preview has its own Neon database and Blob store for Payload (`PAYLOAD_DATABASE_URL`, `PAYLOAD_READ_WRITE_TOKEN`). Migrations run on every preview build through `scripts/build.sh`, so seed only after the branch has deployed. The seed upserts the header, footer, events and Home and never deletes anything, but it writes to a shared database, so check with the team first.

```bash
# Pull the preview env vars for your branch into a temp file (outside the repo)
vercel env pull /tmp/preview.env --environment=preview --git-branch=<branch> --yes

# Check migrations, then seed
set -a; . /tmp/preview.env; set +a; unset PAYLOAD_SECRET
npx payload migrate:status
npx payload run src/payload/seed.ts
rm /tmp/preview.env
```

`PAYLOAD_SECRET` is a sensitive variable that Vercel won't pull, so the seed uses the one in `.env.local`. To confirm the seed worked, check that the preview's `/en` HTML contains `/api/cms/media/file` URLs.

### Resetting the local CMS database

When the local Payload database drifts from the files (migrations that exist only in the database, a page that is only in code), rebuild it from scratch. The script drops the database, recreates it, runs every migration in `src/payload/migrations` and runs the seed, which covers all 13 pages (home, events, about, beyond-code-centers, beyond-the-game, beyond-the-music, code-along, donate, field-ready, impact-report, partners, sign-up, volunteer).

```bash
sh scripts/reset-local-cms.sh                      # postgres://localhost:5432/wearebcc_payload
sh scripts/reset-local-cms.sh postgres://localhost:5432/some_other_db
```

The script reads the host from the URL before it runs anything and exits unless it is `localhost` or `127.0.0.1`. It ignores `PAYLOAD_DATABASE_URL` and `PAYLOAD_READ_WRITE_TOKEN` (uploads go to `media/` on local disk). It never touches a preview or production database. Anything that changes those, such as running migrations or seeding, is done by Fonz.

### Importing a GFX comp as a draft

`src/payload/import-comp.ts` turns a GFX1000 home spec into a draft of a Pages document, so the published page is untouched until someone publishes it in the admin. It maps all 12 GFX block types onto their Payload blocks (cta becomes closingCta, cards cardGrid, and so on) and skips what has no place yet, listing it. Photos and logos are uploaded once each to the Media collection and swapped for media IDs. Image paths resolve against the spec's folder, then `web/comps`, as `build_web.py` does. A file already in Media (matched by its `gfx:<path>` source tag, then by filename on the same brand) is reused, so re-runs do not upload again. A missing file is warned about and that field is left empty. With `PAYLOAD_READ_WRITE_TOKEN` set the files go to Vercel Blob; without it they land on local disk in `media/` (gitignored), so a production import needs the token. English only.

```bash
# Print the mapped blocks and the skipped fields, write nothing
npx payload run src/payload/import-comp.ts -- --dry-run

# Save as a draft; args after -- are the spec path, --site (default bcc) and --slug (default home)
npx payload run src/payload/import-comp.ts -- /path/to/spec_B.json --slug home
```

The default spec is `spec_A.json` in the GFX1000 repo. The write goes to whatever `DATABASE_URI` points at, so try it on a scratch database first. Re-running updates the same draft.

### Which site a host serves

The middleware picks the site from the host (`src/lib/site-host.ts`). `wearebgc.org` and `www.wearebgc.org` serve bgc; `wearebcc.org` and `www.wearebcc.org` serve bcc, and neither can be overridden. bgc pages are English only, with no `/en` prefix: `/` is the bgc page with slug `home`, `/about-us` the one with slug `about-us`. They are rewritten to the route tree under `src/app/(bgc)/bgc`, which has its own document, so nothing of the bcc site (its GTM container, banner, Spanish) loads there. A bcc-only path such as `/en/volunteer` on a bgc host is looked up as a bgc page and returns 404, and `/bgc/...` on a bcc host returns 404.

To try bgc without DNS:

- Locally, open `http://bgc.localhost:3000` (any host starting `bgc.` serves bgc).
- On a localhost or Vercel preview host, add `?site=bgc` to any URL once. It sets a `bcc-site` cookie for that browser; `?site=bcc` clears it. The CMS admin's live preview uses the same cookie, so open the page once with `?site=bgc` before previewing a bgc page.

### Trying the per-site editor scope locally

Both sites share one CMS. An editor account lists its sites (bcc, bgc or both) and works only on documents with one of those sites: it can't read, edit, delete or create the other site's pages, events, programs or news, see their version history, or move a document to a site it doesn't have. Admins see everything. A new document goes on the editor's first site. To try it against a local database:

```bash
npx payload migrate
# One bgc editor (bgc-editor@example.com) and a bgc home draft; prints the password.
# On an empty database it first makes local-admin@example.com, since the first account is always an admin
npx payload run src/payload/seed-bgc.ts
# 14 checks through the Local API with access rules on; exits 1 on a failure
npx payload run src/payload/check-site-scope.ts
```

`src/payload/check-site-reads.ts` checks that page reads and cache rebuilds are per site (7 rebuild rules, 3 reads; it makes and removes one throwaway bgc page, localhost only):

```bash
npx payload run src/payload/check-site-reads.ts
```

Then sign in at /cms as the bgc editor: Pages lists only the bgc home. `seed-bgc.ts` refuses any database that isn't on localhost.

## Project Documentation

For a comprehensive guide to the brand system, voice rules, quiz logic, course mappings, safety measures, and infrastructure — see **[BCC.md](./BCC.md)**.

This is the project bible. If you're new to the codebase — human or AI — start there.

## Safety

This project serves minors. Safety measures include:

- AI chat restricted to BCC career topics only (system prompt hardened)
- Rate limiting on all API endpoints
- Disclaimers at 4 touchpoints in both languages
- No chat logs stored (COPPA-compliant data minimization)
- Age-appropriate content for youth track

## Brand

| | |
|---|---|
| **Colors** | Cobalt Blue `#1D59FF` / Electric Green `#E5F701` / True Black `#000` / Off White `#FFFDF7` |
| **Headlines** | Special Gothic Condensed One (ALL CAPS, tight tracking) |
| **Body** | GT America Standard Regular |
| **Captions** | Space Mono |
| **Designed by** | [BASIC/DEPT](https://www.basic.agency/) (2026) |

## Team

| Name | Role |
|------|------|
| **Cristina Mancini** | Founder & CEO |
| **Fonz Morris** | Lead Developer, Product Architect |
| **Kennedy Sermon** | Team Coordinator |
| **Shannan McMillan-Gibbs** | Legal |

## License

Private repository. All rights reserved by Beyond Code Collective.

---

<div align="center">

**Beyond Code Collective** | [wearebcc.org](https://wearebcc.org) | [Donate](https://donorbox.org/support-beyond-code-collective)

*The future is all of ours.*

</div>
