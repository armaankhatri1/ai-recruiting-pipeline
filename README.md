# AI Recruiting Pipeline

An end-to-end AI-powered recruiting system that sources, screens, and qualifies sales candidates automatically. Built with Next.js, Claude AI, and Supabase.

## What It Does

1. **Candidate applies** — fills out a form and uploads their resume (PDF)
2. **AI scores the resume** — Claude evaluates sales experience, communication, skills, and trajectory
3. **Auto email sent** — candidate is advanced or rejected automatically based on their score
4. **Recruiter reviews** — dashboard shows all candidates, scores, AI summaries, and score breakdowns

## Tech Stack

- **Frontend/Backend** — Next.js 14 (App Router)
- **AI Scoring** — Claude API (`claude-sonnet-4-6`)
- **Database** — Supabase (Postgres)
- **File Storage** — Supabase Storage (private bucket)
- **Email** — Resend
- **Hosting** — Vercel

---

## Setup

### 1. Clone and install

```bash
git clone https://github.com/armaankhatri1/ai-recruiting-pipeline.git
cd ai-recruiting-pipeline
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Fill in each value in `.env.local`:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | [supabase.com](https://supabase.com) → project → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Same page as above |
| `SUPABASE_SERVICE_ROLE_KEY` | Same page — **server only, never expose** |
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com) → API Keys |
| `RESEND_API_KEY` | [resend.com](https://resend.com) → API Keys |
| `RESEND_FROM_EMAIL` | A verified domain/email in your Resend account |
| `DASHBOARD_SECRET` | Any strong password string you choose |

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the migration:
   ```sql
   -- paste contents of supabase/migrations/001_initial_schema.sql
   ```
3. Go to **Storage** → create a new bucket named `resumes` → set it to **Private**

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

- `/apply` — candidate intake form
- `/dashboard` — recruiter dashboard (enter your `DASHBOARD_SECRET` as password)

---

## Testing the Pipeline

1. Go to `/apply`
2. Fill out the form and upload any PDF resume
3. Wait ~10 seconds for Claude to score it
4. You'll be redirected to the success page
5. Check the email inbox for the advance/reject email
6. Go to `/dashboard` → enter your password → see the candidate with their score

---

## Security

- All API keys are server-side only — never sent to the browser
- Resume files stored in a private Supabase bucket (no public URLs)
- Dashboard protected by a secret password
- Row-level security enabled on the candidates table
- File uploads validated for type (PDF only) and size (5MB max)
- Claude prompt is sandboxed to prevent prompt injection from resume content

---

## Future Features (Planned)

| Feature | Location |
|---|---|
| AI voice interviews (Bland.ai) | `app/dashboard/interviews/`, `lib/bland.ts` |
| Personalized outreach campaigns | `app/dashboard/outreach/`, `prompts/outreach-writer.ts` |
| Interview scheduling (Cal.com) | `app/api/calendar/`, `lib/calendly.ts` |
| Pipeline analytics & charts | `app/dashboard/analytics/` |
| CRM sync (HubSpot/Salesforce) | `lib/crm.ts` |
| ATS webhook integrations | `app/api/webhook/` |
| Drag-and-drop Kanban view | `components/dashboard/PipelineKanban.tsx` |
| Configurable scoring weights | `app/dashboard/settings/` |
