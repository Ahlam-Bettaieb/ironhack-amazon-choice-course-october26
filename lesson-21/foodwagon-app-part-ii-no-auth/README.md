# Foodwagon app — Supabase (no authentication)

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

This copy does not use user authentication. Anyone with access to the app can browse and manage restaurant entries.

The SQL grants anonymous users permission to read and manage restaurant rows to support the no-auth course demo. This policy is intentionally permissive; do not use it for a public production app.

The restaurant list, detail, create, update, and delete operations all use the Supabase `restaurants` table. Other static homepage content remains in `src/data`.
