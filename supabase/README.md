# Supabase setup for HyeSpace reviews

The community review UI uses two Supabase tables: `app_reviews` and `review_reports`.

1. Open the Supabase project used by the deployed HyeSpace app.
2. Open **SQL Editor**.
3. Run `migrations/20261201000000_shared_app_reviews.sql`.
4. Confirm the tables exist and Row Level Security is enabled.
5. Confirm the HyeSpace deployment has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` configured.

`app_reviews` is readable by visitors so aggregate ratings and public reviews can be shown. Creating, editing and deleting a review requires authentication and is restricted to the signed-in owner. The unique `(app_id, user_id)` constraint ensures one review per user per app.

`review_reports` accepts authenticated reports from the reporting user and only allows that user to read their own report records. Moderation access should be implemented in a trusted server/service-role context, never by exposing a service-role key in the browser.

The migration file is included in the HyeSpace ZIP, but it cannot be applied to your remote Supabase project from this source package. Shared ratings become active after you run it in the connected project.
