# NutriLens

A premium, responsive launch website for NutriLens — an AI-powered nutrition companion.

## Stack
- Next.js 16 App Router
- React 19 + TypeScript
- Tailwind CSS 4 (global design system is authored in `src/app/globals.css`)
- Supabase (server-side waitlist capture)

## Local development
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and server-only service-role key.
4. Run the SQL in `supabase/schema.sql` in the Supabase SQL Editor.
5. Run `npm run dev` and open http://localhost:3000.

## Launch-list setup
The form posts to `/api/waitlist`. It requires:
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

The API uses the service-role key only on the server and upserts by email. Do not expose the service-role key to the browser. The table has RLS enabled and no public policies.

## Deploy to Vercel
1. Import this GitHub repository into Vercel.
2. Set the three environment variables from `.env.example` in the Vercel project settings.
3. Run the SQL schema in the linked Supabase project.
4. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain.
5. Deploy, then test the launch form on the production domain.

## Product and compliance notes
- The dashboard and scan visuals on the homepage are illustrative sample UI, not live product data.
- Do not advertise AI scanning, subscriptions, health outcomes, accuracy percentages or app-store availability as live until the corresponding product capabilities have been implemented and verified.
- The privacy and terms pages are launch drafts and require review against the real operating entity, processors, data flows and applicable law.
- Food and nutrition information is informational only. It is not medical advice, diagnosis or treatment.
