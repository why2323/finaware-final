## FinAware – Educational Finance

Mobile-first PWA delivering weekly market + AI explainers, Myth vs Fact, a risky vs safe investing checklist, and a client-side risk profiling quiz. Built for deployment on Vercel, backed by Supabase (Postgres + Auth), and ready to be wrapped with Bubblewrap for the Play Store. Push notifications use OneSignal (web + Android PWA).

### Stack

- **Web**: Next.js 14 App Router, React 18, TypeScript, Tailwind CSS, Framer Motion-style transitions
- **Data/Auth**: Supabase (Postgres + Auth helpers). CRUD handled through secure Next.js route handlers that use the Supabase service role key.
- **Notifications**: OneSignal Web Push (REST trigger from admin)
- **PWA**: Custom manifest, service worker caching static assets + last-viewed content, TWA-ready assets in `public/icons`

---

## 1. Local Setup

```bash
npm install                    # install deps
cp env.sample .env.local       # fill in all environment variables
npm run dev                    # http://localhost:3000
```

### Required environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_ONESIGNAL_APP_ID=
ONESIGNAL_REST_API_KEY=
NEXT_PUBLIC_SITE_URL=https://finaware-yourdomain.vercel.app
NEXT_PUBLIC_CONTACT_EMAIL=hello@finaware.app
NEXT_PUBLIC_PRIVACY_URL=https://notion.so/finaware-privacy
```

- The **service role key** is used only inside route handlers (never shipped to client).
- `NEXT_PUBLIC_SITE_URL` is used for metadata, web push deep-links, and Bubblewrap configuration.

---

## 2. Supabase schema

Run the SQL once inside Supabase SQL Editor:

```sql
create extension if not exists "uuid-ossp";

create table if not exists market_updates (
  id uuid primary key default uuid_generate_v4(),
  week_start_date date not null,
  week_end_date date not null,
  title text not null,
  summary text,
  macro_global text,
  forex text,
  crypto text,
  major_us_news text,
  liquidity_rates text,
  actionable_insights text,
  created_at timestamptz default now()
);

create table if not exists ai_updates (
  id uuid primary key default uuid_generate_v4(),
  week_start_date date not null,
  week_end_date date not null,
  title text not null,
  summary text,
  sector_impacts text,
  notable_launches text,
  long_term_take text,
  risks_or_failures text,
  created_at timestamptz default now()
);

create table if not exists myths (
  id uuid primary key default uuid_generate_v4(),
  myth_title text not null,
  myth text,
  fact text,
  why_it_matters text,
  created_at timestamptz default now()
);

create table if not exists risk_guides (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  risky_take text,
  safe_take text,
  context text,
  created_at timestamptz default now()
);
```

Enable **Row Level Security** and create policies such as:

```sql
alter table market_updates enable row level security;
create policy "read_market_updates" on market_updates
  for select using (true);
```

Replicate the same `select` policy for every table so public readers can load content anonymously. Route handlers use the service role key for insert/update/delete, so no extra policies are required for admin writes.

### Auth

- Create admin users directly from Supabase Auth dashboard.
- Only authenticated users can access `/admin/*` routes. Sessions are managed through `@supabase/auth-helpers-nextjs`.

---

## 3. Admin panel

- `/admin/login`: email/password login via Supabase Auth.
- `/admin`: dashboard + OneSignal broadcast trigger.
- `/admin/markets`, `/admin/ai`, `/admin/myths`, `/admin/risk`: CRUD views with Markdown-friendly textareas. All forms post to secure API routes (`app/api/...`).
- The admin layout guards every route server-side; unauthenticated users get redirected to `/admin/login`.

---

## 4. Notifications (OneSignal)

1. Create a OneSignal app (web push).
2. Add the SDK script domain (your Vercel + localhost) and copy the **App ID** + **REST API key** into env vars.
3. Optional: configure additional segments in OneSignal dashboard.
4. From `/admin`, use the “Send push notification” button to trigger the broadcast manually.

---

## 5. PWA + Bubblewrap

- `public/manifest.webmanifest` + 192px/512px icons + share image `og-card.png`.
- `public/sw.js` caches shell + last-fetched responses, with offline fallback page.
- `ServiceWorkerRegister` + `OneSignalInitializer` mount automatically in `app/layout.tsx`.
- Bubblewrap:

```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest=https://your-site.com/manifest.webmanifest
bubblewrap build
```

Upload the generated `.aab` from `build/app-release-bundle.aab` to Google Play Console.

---

## 6. Deployment checklist

1. Push to GitHub.
2. Connect repo to Vercel:
   - Set all env vars on the Vercel project (same names as `.env.local`).
   - Add `SUPABASE_SERVICE_ROLE_KEY` and `ONESIGNAL_REST_API_KEY` as **encrypted** environment variables (not exposed to client).
3. Supabase:
   - Create tables/policies as above.
   - Invite the admin email you’ll use for CMS access.
4. Test:
   - `npm run lint`
   - `npm run build`
   - `npm run dev` locally to verify pages, admin auth, quiz storage, and service worker registration (use Chrome Application tab).
5. Bubblewrap to create Android package once Vercel deployment is live.

---

## 7. Available scripts

| Command          | Description                                      |
| ---------------- | ------------------------------------------------ |
| `npm run dev`    | Local dev server                                 |
| `npm run build`  | Production build (should pass before deploy)     |
| `npm run start`  | Preview production build                         |
| `npm run lint`   | Next.js ESLint rules                             |
| `py -3 scripts/generate_icons.py` | Regenerate PWA icons + OG image |

---

## 8. Notes

- All quiz data stays in `localStorage`. Users can retake the quiz anytime.
- `Risky vs Safe` section pulls from the `risk_guides` table and is highlighted on the home page + `/risk`.
- If you ever rotate Supabase keys, update both the client anon key and service role key in Vercel.
- Don’t expose the service role key to browsers; only server components / route handlers import it via `getSupabaseAdminClient`.
