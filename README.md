

## Meet the Devs and project documentation

HyeSpace includes the `/meet-the-devs` portfolio page and `/documentation` reader. The reader currently ships public project reports as page images under `public/document-pages/`; the source PDF copies are retained in `private-documents/`, which is intentionally excluded from Git/deployment by `.gitignore`. There is no PDF download control in the reader. Printing applies a subtle HYESENT ownership watermark in print output. This is a deterrent, not DRM: screen capture or copying the displayed pages cannot be fully prevented in a browser.

## Shared app reviews

Community ratings and written reviews are stored in Supabase. Apply `supabase/migrations/20261201000000_shared_app_reviews.sql` to the Supabase project before using the review features. A signed-in user may create or edit one review per app, delete their own review and report other reviews. `supabase/README.md` explains the policies and setup.

The app still requires the existing `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables for authentication, subscriptions and shared reviews.
