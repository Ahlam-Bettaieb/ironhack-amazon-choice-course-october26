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

Create an account from the app's **Sign up** link, then log in. Supabase may require email confirmation depending on your project settings. Restaurant browsing is public, while creating, updating, and deleting restaurants requires an authenticated user.

The SQL grants restaurant management to all authenticated users as a course/demo policy. For a production app, add ownership or role-based row-level security so users cannot change each other's data.

The restaurant list, detail, create, update, and delete operations all use the Supabase `restaurants` table. Signup, login, and logout use Supabase Auth. Other static homepage content remains in `src/data`.
