# SHS for Dummies

A free, independent reviewer for Grade 11 and 12 under the Strengthened
Senior High School curriculum (MATATAG). Built with Vite, React, TypeScript,
and Cloudflare Pages.

Guest mode is complete: lessons, questions, practice sets, and progress all
work with no account. Google sign-in is optional and adds cross-device
progress plus a shared study group board.

## What is inside

| Subject | Grade | Topics | Questions |
| --- | --- | --- | --- |
| General Mathematics | 11 | 7 | 100 |
| Statistics and Probability | 11 | 7 | 100 |
| General Science | 11–12 | 10 | 100 |
| Chemistry | 11–12 | 10 | 100 |

Each topic has lessons (key ideas, terms, a worked example, a common mistake)
plus a bank of Easy / Medium / Hard multiple-choice questions with
explanations.

## Features

- Subject → topic → lesson browsing
- Searchable, filterable question bank
- Custom practice sets by subject, topic, difficulty, length, and mode
- Practice mode with immediate explanations; timed mode with a results review
- Progress: accuracy, questions seen, subject mastery, streaks
- Optional Google sign-in: local progress merges with the account instead of
  replacing it, then follows you to another browser
- Study groups with a six-character code and a totals-only progress board
- Light and dark themes, keyboard shortcuts, responsive layout
- No ads, no tracking, and no account required; guest progress stays in the browser

## Development

Requirements: Node 20 or newer.

```bash
npm install
npm run dev          # Vite UI at http://localhost:5173
npm run typecheck    # TypeScript
npm run test:run     # Vitest
npm run build        # typecheck + production build
npm run preview      # preview the static build
```

The frontend is a static SPA. The optional API lives in `functions/api` and
runs on Cloudflare Pages Functions with a D1 database.

For full-stack local work, build first and let Wrangler serve both the app and
the Functions:

```bash
npm run dev:full     # build, then http://localhost:8788
```

`npm run dev` proxies `/api` to `http://localhost:8788`, so you can run
`npm run dev:api` in another terminal if you prefer Vite's hot reload for the
UI. Google OAuth callbacks should use port `8788`.

## Accounts and study groups (optional)

Without Google credentials the site still works normally: `/api/me` reports
that accounts are not configured, the Groups page explains guest mode, and no
progress leaves the browser.

### 1. Create a Google OAuth client

1. Open <https://console.cloud.google.com/> and create (or select) a project.
2. Go to **APIs & Services → OAuth consent screen**.
   - Choose **External**.
   - Fill in the app name, support email, and developer contact email.
   - Add the scopes `openid`, `email`, and `profile`. Nothing else is needed.
   - While the app is in **Testing**, add each Google account that will test it
     as a test user.
3. Go to **APIs & Services → Credentials → Create credentials → OAuth client
   ID** and choose **Web application**.
4. Add **Authorized JavaScript origins**:
   - `http://localhost:8788`
   - `https://<your-production-domain>`
5. Add **Authorized redirect URIs**:
   - `http://localhost:8788/api/auth/callback`
   - `https://<your-production-domain>/api/auth/callback`
6. Copy the **Client ID** and **Client secret**.

The callback URL must match exactly, including `https` and the `/api` prefix.
On a `*.pages.dev` domain, use that domain in place of
`<your-production-domain>`.

### 2. Create the D1 database

```bash
npx wrangler login
npx wrangler d1 create shs-dummies
```

Copy the printed `database_id` into `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "shs-dummies"
database_id = "<the-id-from-wrangler>"
```

Apply the migration locally and remotely:

```bash
npm run db:migrate:local
npm run db:migrate:remote
```

The migration creates `users`, `progress`, `groups`, and `group_members`.
Progress is stored as one JSON document per user plus a small summary used by
the group board.

### 3. Local secrets

Copy `.dev.vars.example` to `.dev.vars` (on Windows:
`Copy-Item .dev.vars.example .dev.vars`), then fill it in:

```dotenv
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
SESSION_SECRET=<long random string>
APP_ORIGIN=http://localhost:8788
```

Generate a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

`.dev.vars` is gitignored. Then run:

```bash
npm run dev:full
```

Open <http://localhost:8788>, go to **Groups**, and sign in with a test Google
account. Signing in merges answers already recorded in that browser; it does
not wipe them.

### 4. Local-only sign-in for testing the board

If you want to test group create/join/leave without touching Google, add this
to `.dev.vars`:

```dotenv
ALLOW_DEV_LOGIN=true
```

Then, with the local server running, open <http://localhost:8788> and run this
in the browser console:

```js
await fetch("/api/dev/login", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ name: "Ana" }),
});
location.reload();
```

That sets the normal session cookie and reloads into a signed-in session.
Repeat with another name in a private window to test a second member. For an
API-only check, the same POST works with `curl` or PowerShell.

The endpoint refuses requests unless `ALLOW_DEV_LOGIN=true` **and** the
origin is `http://localhost` or `http://127.0.0.1`. Leave it unset in
production.

### 5. Deploy to Cloudflare Pages

Direct upload:

```bash
npm run db:migrate:remote
npx wrangler pages project create shs-dummies   # first time only
npx wrangler pages secret put GOOGLE_CLIENT_ID --project-name shs-dummies
npx wrangler pages secret put GOOGLE_CLIENT_SECRET --project-name shs-dummies
npx wrangler pages secret put SESSION_SECRET --project-name shs-dummies
npx wrangler pages secret put APP_ORIGIN --project-name shs-dummies
npm run deploy
```

Each `secret put` command prompts for the value. Set `APP_ORIGIN` to the
production origin, for example `https://shs-dummies.pages.dev` or your custom
domain. When `APP_ORIGIN` is omitted the Functions use the request origin, but
setting it avoids surprises behind custom domains.

If you deploy through the Cloudflare Pages Git integration instead:

- Build command: `npm run build`
- Build output directory: `dist`
- Add `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`, and
  `APP_ORIGIN` under **Settings → Variables and Secrets**, encrypting the
  first three.
- Add the D1 binding under **Settings → Bindings → D1 database**:
  binding `DB`, database `shs-dummies`.
- Do **not** set `ALLOW_DEV_LOGIN` in production.

Finally, add the production callback URL to the Google OAuth client and check
that **Authorized JavaScript origins** includes the exact production origin.

If you use a custom domain instead of `shs-dummies.pages.dev`, also update
`SITE_URL` in `src/config.ts` and the `og:url` / canonical tags in
`index.html` so link previews point at the right host.

## API surface

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/me` | GET | Current user, or `configured: false` |
| `/api/auth/google` | GET | Start the Google OAuth redirect |
| `/api/auth/callback` | GET | Exchange the code, set the signed session cookie |
| `/api/auth/logout` | POST | Clear the session cookie |
| `/api/progress` | GET / PUT | Read or save the merged progress document |
| `/api/groups` | GET / POST | List my groups, create a group |
| `/api/groups/join` | POST | Join by six-character code |
| `/api/groups/:id` | GET / DELETE | Group board, leave the group |
| `/api/dev/login` | POST | Local-only test session (guarded) |

Sessions are stateless signed cookies (`HttpOnly`, `SameSite=Lax`) using
`HMAC-SHA256` and `SESSION_SECRET`. The Google ID token is validated for
issuer, audience, expiry, and verified email after the authorization-code
exchange.

## Group board privacy

Members see each other's:

- Name and Google profile picture
- Questions seen (distinct questions)
- Answers logged, correct answers, and accuracy
- Current streak and last active time
- Per-subject coverage

Members never see another member's email address or which answer they picked.
Only people in the group can read the board. Leaving removes that member's row;
if the owner leaves, ownership passes to the earliest remaining member, and the
last member leaving deletes the group.

## Content model

- `src/data/types.ts` — shared interfaces
- `src/data/subjects/<subject>.ts` — subject metadata, topics, lessons
- `src/data/questions/<subject>.ts` — the question bank
- `src/data/curriculum.ts` — aggregates everything and exposes lookups

Question IDs are stable (`q-<topic>-<nn>`); lessons are `l-<topic>-<n>`.
Keep them unique when adding content.

## Deploy notes for the static app

`public/_redirects` handles client-side routing on Cloudflare Pages. Pages
Functions and the D1 binding live in `functions/` and `wrangler.toml`. Keep
`ALLOW_DEV_LOGIN` unset outside local development.

## Disclaimer

Unofficial study aid. Not affiliated with or endorsed by DepEd, any school,
or any publisher. Official modules and teacher's notes remain the authority.
