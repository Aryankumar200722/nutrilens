# NutriLens

NutriLens is a mobile-first web app that scans food products using barcode, QR, or package photos and instantly returns:

- Ingredients and nutrition facts
- A computed health score
- Allergen warnings based on user profile
- AI-generated personalized insight
- Profile and scan history persistence (Supabase)

## Stack

- Next.js 16 (App Router)
- React 19 + Tailwind CSS 4
- html5-qrcode (browser camera scanner)
- Open Food Facts API (primary product data)
- USDA FoodData Central API (fallback)
- Anthropic Claude and/or Google Gemini (AI insight + vision)
- Supabase (profile and history storage)

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
copy .env.example .env.local
```

3. Start development server:

```bash
npm run dev
```

4. Open http://localhost:3000

## Environment Variables

Defined in `.env.example`:

- `ANTHROPIC_API_KEY`: Claude API key for insights and vision
- `ANTHROPIC_MODEL`: optional text model override
- `ANTHROPIC_VISION_MODEL`: optional vision model override
- `GEMINI_API_KEY`: Gemini API key for vision fallback
- `GEMINI_MODEL`: optional Gemini model override
- `USDA_API_KEY`: optional USDA fallback key
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key for server routes

If AI keys are missing, NutriLens still works with deterministic fallback insights.

If Supabase keys are missing, profile/history are stored in localStorage only.

## Supabase Schema

Run this SQL in Supabase SQL editor:

```sql
create table if not exists profiles (
	user_id text primary key,
	name text,
	dietary_profile jsonb not null,
	updated_at timestamptz not null default now()
);

create table if not exists scan_history (
	id uuid primary key default gen_random_uuid(),
	user_id text not null,
	scanned_at timestamptz not null default now(),
	product jsonb not null,
	health_score int not null,
	insight text not null,
	warnings jsonb not null default '[]'::jsonb
);

create index if not exists scan_history_user_id_idx on scan_history (user_id, scanned_at desc);
```

## API Routes

- `POST /api/product`: product lookup by barcode/query (Open Food Facts -> USDA fallback)
- `POST /api/insight`: personalized two-line insight + warnings
- `POST /api/vision`: label image extraction using Claude or Gemini
- `GET/POST /api/profile`: fetch/save dietary profile
- `GET/POST /api/history`: fetch/save scan history

## Notes

- Camera scanning works directly in browser via `html5-qrcode`.
- External product images are enabled for Open Food Facts domains in Next config.
- For production, secure Supabase with proper RLS policies and move to authenticated user IDs.
