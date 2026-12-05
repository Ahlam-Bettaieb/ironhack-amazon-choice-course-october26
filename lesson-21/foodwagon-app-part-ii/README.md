# Foodwagon app — Supabase

This is the Foodwagon app from lesson 19, with restaurant reads and CRUD operations backed by Supabase.

## Set up Supabase

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/setup.sql`](./supabase/setup.sql). It creates the `restaurants` table and inserts the sample restaurants.
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from your Supabase project's API settings.
4. Install dependencies and start the app:

   ```sh
   npm install
   npm run dev
   ```

`supabase/setup.sql` grants anonymous users permission to read and manage restaurant rows so the unauthenticated demo can demonstrate CRUD. This is intentionally permissive for local/course use; do not use this policy for a public production app. Add authentication and restrict the row-level security policies before deploying.

The restaurant list, detail, create, update, and delete operations all use the Supabase `restaurants` table. Other static homepage content remains in `src/data`.
