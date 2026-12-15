# Redwood Book a Call setup

The existing Next.js site submits all call requests to `POST /api/admissions`. The route returns success after Supabase commits the enquiry and related records. It records a requested consultation. The optional appointment link lets a student choose a separate booking time.

## Current state

On 15 December 2026, both migrations were applied together in the SQL Editor on `redwood-school-production`. **Skip step 2 on that project.** There was no Supabase CLI migration history table. If adopting CLI migrations later, reconcile these two versions before pushing any new migrations.

Checks confirmed seven protected admissions tables, three internal tables, thirteen private views and four server-only functions. The local website client reached the rate-limit function with the server key. The visitor key was denied. No test enquiry was created.

Before releasing the website, confirm `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in the existing production environment. The owner controls the release. The old SQLite file, if present, stays in its existing location. Historical SQLite records require a separate, reviewed import. The new route relies on Supabase and returns a retryable error if storage is unavailable.

## 1. Check the project

Open the [Supabase dashboard](https://supabase.com/dashboard). Choose the existing organization and project. Compare the reference in the dashboard URL with the project URL in **Connect**. Use an isolated test project or local Supabase for test submissions.

In **SQL Editor → New query**, run this read-only check before applying the files.

```sql
select current_database(), current_user, version();
select n.nspname, c.relname
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname in
  ('leads','enquiries','lead_attribution','lead_activities','consultations','enrollments','notification_logs');
select to_regnamespace('redwood_private');
select proname from pg_proc where pronamespace='public'::regnamespace and proname like 'redwood_%';
```

If a name already exists, first check the migration history and compare its definition. Preserve the existing records and reconcile any conflicts before applying a migration. Both files use transactions. They expect standard Supabase roles, `auth.users` and PostgreSQL 15 or later.

## 2. Install the database objects once

Use the project's existing Supabase migration process if it has one. For a dashboard setup, open a new SQL Editor query for each file. Copy the complete SQL, select **Run** and confirm success in order.

1. [202612150001_admissions.sql](supabase/migrations/202612150001_admissions.sql) creates the records, permissions and transaction functions.
2. [202612150002_reports.sql](supabase/migrations/202612150002_reports.sql) creates private reporting views.

Keep `redwood_private` outside the Data API exposed schemas. The standard public schema must be available to the Data API for the four server RPCs. Leave row-level security enabled. Check the result in the SQL Editor.

```sql
select relname, relrowsecurity as rls,
       has_table_privilege('anon',oid,'SELECT,INSERT,UPDATE,DELETE') as visitor_access,
       has_table_privilege('authenticated',oid,'SELECT,INSERT,UPDATE,DELETE') as user_access
from pg_class
where relnamespace='public'::regnamespace and relname in
 ('leads','enquiries','lead_attribution','lead_activities','consultations','enrollments','notification_logs');
select proname,
       has_function_privilege('anon',oid,'EXECUTE') as visitor_access,
       has_function_privilege('authenticated',oid,'EXECUTE') as user_access,
       has_function_privilege('service_role',oid,'EXECUTE') as backend_access
from pg_proc where pronamespace='public'::regnamespace and proname like 'redwood_%';
```

Expect seven tables with RLS true, both access columns false, and four functions with backend access true.

## 3. Set environment variables privately

For local use, copy [.env.example](.env.example) to `.env.local` in the project root if that file is absent. If it exists, add only missing values. For production, open the existing Vercel project, then **Settings → Environment Variables → Production**. Keep the same names in both places. Keep secrets in the environment manager and out of chat, logs and Git. Use separate test credentials locally.

| Variable | Where to get it | Use |
| --- | --- | --- |
| `SUPABASE_URL` | Supabase **Connect** or **Settings → Data API**, Project URL | Required. Use the HTTPS project URL ending in `.supabase.co`. |
| `SUPABASE_SECRET_KEY` | Same project, **Settings → API Keys → Secret keys** | Required server key. Use the secret beginning with `sb_secret_`. A legacy service role key also works. |
| `SITE_URL` | Existing site | Set to `https://theredwoodschool.com`. The production route accepts its www host too. Loopback works locally. |
| `RESEND_API_KEY` | Resend **API Keys** | Optional server key with sending permission. |
| `EMAIL_FROM` | Resend **Domains** | Sender address on an already verified sending domain. |
| `ADMISSIONS_EMAIL` | School's monitored admissions mailbox | Internal recipient. Supply all three email values together. |
| `ADMISSIONS_RETRY_SECRET` | Generate a random secret in a password manager | Optional, at least 32 characters. Enables private manual queue processing. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare **Turnstile** widget | Optional public site key. Include both active Redwood hostnames in the widget. |
| `TURNSTILE_SECRET_KEY` | Same Turnstile widget | Private verification key. Set both Turnstile keys together. A partial pair blocks submissions. |
| `REDWOOD_BOOKING_URL` | Existing booking provider | Optional HTTPS appointment link after a successful request. |

No publishable Supabase key is needed in the browser. Consent records use the existing legal revision date, then the effective date, then the internal identifier `redwood-privacy-v1`. Maintain the site's existing `REDWOOD_LEGAL_REVISION_DATE` when publishing revisions. Preserve the applicable policy text for each version.

## 4. Verify before the owner releases

1. Run `npm ci` and `npm run dev` in the project folder. Restart after editing environment variables. Use a test database and leave email credentials empty for storage tests. The two pending email records stay queued. Keep the test database isolated from production email credentials.
2. Open [the form locally](http://localhost:3000/#admissions). Complete the three steps. Check the program pages, payment-topic links and syllabus opt-in. Try Back, a different calling country and a corrected invalid number. The final screen appears only after the database returns success.
3. In **Table Editor → public → enquiries**, sort by `created_at` descending. Copy the row's UUID and its `lead_id`. In **leads**, filter `id` by that lead UUID. The human reference is in `leads.lead_id`. Look up the enquiry UUID in **consultations**, **lead_attribution**, **lead_activities** and **notification_logs**. Expect a Requested consultation, attribution, an Enquiry Received activity and two email jobs.
4. Submit a fresh request using the same contact pair. Confirm one additional enquiry, the same lead, unchanged sales notes and an incremented count. Test a partial match and check `needs_review`. Check that denying analytics leaves the source Unknown. In Cookie Settings enable analytics to test campaign tags. Ad IDs require the additional permission.
5. For an isolated PostgreSQL regression run, apply both migrations locally. In a local SQL session run `set redwood.local_test='on';` followed by [the rollback checks](scripts/check-admissions.sql) on that same connection. Use a disposable database because sequences can advance.
6. Run `npm run build`, `npx tsc --noEmit --incremental false` and `npm run seo:check`. Release through the existing process only after the target project and environment are ready. Verify real incoming enquiries in Table Editor after release.

## 5. Daily sales operations

- In **leads** filter by `lead_status`, `lead_priority`, `assigned_to` and `next_follow_up_at`. Edit status or follow-up time and save. The database records both changes. Use **lead_activities** to record calls, messages and internal notes. Set the latest contact time and attempt count on the lead.
- Review the enquiry snapshot before calling. Interpret preferred time in the enquiry's IANA time zone. Enter an agreed time including its UTC offset in `consultations.scheduled_at`, then set the status to Scheduled. Clear completed follow-up dates on the lead.
- For enrollment, add the agreed program and actual amounts to **enrollments**. Set the lead to Enrolled to record conversion. Review flagged matches manually. Marketing is optional and recorded per enquiry. Check withdrawals before any promotional use.
- Use **SQL Editor** to run `select * from redwood_private.upcoming_follow_ups order by next_follow_up_at;`. Use **Export → CSV** on an authorized, filtered result. Limit exports to the necessary columns, keep them in approved storage and remove temporary copies after use. See [schema and record management](DATABASE_SCHEMA.md).

## 6. Email delivery and retries

Resend runs after the database transaction. Jobs stay pending without the email variables. When enabling email, review pending recipients first. A successful submission triggers processing of up to six due jobs. Each job has a stable provider idempotency key and a five-minute lease. Network failures, HTTP 429 and server errors retry after 5, 10, 20 and 40 minutes as subsequent workers run. After four retries or 23 hours from the first attempt, uncertain deliveries require manual review. A permanent rejection goes to review immediately.

For quiet periods, an authorized operator can process due jobs through the private endpoint. From PowerShell with the secret already in the process environment, run:

```powershell
Invoke-WebRequest -Method Post -Uri 'https://www.theredwoodschool.com/api/admissions/notifications' -Headers @{ Authorization = "Bearer $env:ADMISSIONS_RETRY_SECRET" }
```

Use the current serving hostname to avoid redirecting the authorization header. HTTP 204 means the worker ran. Check **notification_logs** for individual states. A sent state records provider acceptance. For review cases, confirm the outcome in Resend before authorizing a manual resend. There is no scheduled job in this implementation.

## Verification and files

- Local production build, TypeScript and SEO crawl passed for 20 pages, 96 internal destinations and 62 resources. The project has no lint script.
- Both migrations ran on disposable PostgreSQL with Supabase-style roles. Direct anonymous and authenticated writes and reads failed as intended. Local tests covered all private views, rate limits, concurrent replay, repeat enquiries, partial matches, protected lead fields, rollback and retry leases.
- Headless Chrome tests used the real Next.js endpoint and Supabase client with a local RPC adapter backed by that database. Layouts at 390, 820 and 1280 pixels, program links, validation, Back, timezone, phone normalization, campaign filtering, consent, lost responses, confirmation and reset passed. A test double simulated provider timeouts, successful responses and Turnstile verification.
- Hosted Supabase accepted the server key and denied visitor access to the server function. Live email delivery and Turnstile require separate configuration. Until email delivery is configured, notifications stay pending in `notification_logs`.

| Area | Files |
| --- | --- |
| Database | `supabase/migrations/202612150001_admissions.sql`, `supabase/migrations/202612150002_reports.sql`, `scripts/check-admissions.sql` |
| API | `app/api/admissions/route.ts`, `app/api/admissions/notifications/route.ts`, `lib/admissions/server.ts`, `lib/admissions/notifications.ts` |
| Shared fields | `lib/data/admissions.ts`, `lib/admissions/validation.ts` |
| Form | `components/ui/admissions-form.tsx`, `components/ui/admissions-phone.tsx`, `components/ui/admissions-challenge.tsx`, `components/ui/closing.module.css` |
| Consent and attribution | `app/layout.jsx`, `components/admissions-attribution.tsx`, `lib/admissions/attribution.ts`, `lib/analytics-consent.ts`, `components/ui/cookie-settings.tsx` |
| Setup | `.env.example`, `package.json`, `package-lock.json`, `SUPABASE_SETUP.md`, `DATABASE_SCHEMA.md` |
