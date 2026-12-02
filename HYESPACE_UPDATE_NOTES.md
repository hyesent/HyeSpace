# HyeSpace update handoff

## Included

- Added the **Meet the Devs** route at `/meet-the-devs`, with an animated network hero, developer story, product portfolio, in-development work, Hyesent's engineering/research direction, and contact links. The home hero now links to it beside the existing app-discovery action.
- Added the **Project Documentation** reader at `/documentation` with a searchable ten-document public collection, page navigation, zoom, fullscreen, and printing.
- Created `Craxxus_Complete_Project_Dossier.pdf` from the supplied Craxxus repository and its documentation. It describes the local-first architecture, tool catalogue, smart routing, memory, model roles, coding workspace, privacy boundaries, setup and documented verification results.
- Removed the PDF download option from the reader. Printing remains, and the HYESENT ownership watermark is hidden during normal reading and added to each page in print output.
- The public reader serves page images rather than raw PDF files. Original public-project PDFs are retained in `private-documents/` for the owner's source archive; that folder is git-ignored and is not part of the deployed public assets.
- Replaced the old browser-local ratings with a Supabase-backed shared review flow: one rating/review per signed-in user per app, average and star distribution, sorting, pagination, edit/delete own review, and reporting. Added the SQL migration and setup notes under `supabase/`.
- Preserved the existing eight-app store catalogue and made the homepage app count derive from the catalogue rather than a hard-coded number.

## Public documentation in the reader

Craxxus, DevsLibrary, HyeLearner Foundation, Hye Arcade, Hyecode, HYE Terminal, Zephye, Discypln, Hyescriptures, and Hyezen.

Private/planning documents supplied separately were not added to the public reader.

## Verification

- `npm test`: **4 tests passed**.
- JavaScript/JSX parser scan: **27 files checked, 0 syntax parse errors**.
- All page-image assets referenced by the ten-document manifest are present.
- No raw `.pdf` files are placed in `public/`.
- `npm run build`: **not completed in this workspace** because dependencies are not installed. `npm ci` could not retrieve missing packages from `registry.npmjs.org` (`EAI_AGAIN`, DNS resolution failure), and consequently `vite` was unavailable. Run `npm ci` followed by `npm run build` in an environment with npm registry access.

## Supabase activation

The SQL migration is included but has **not** been applied to the remote Supabase project. Run `supabase/migrations/20261201000000_shared_app_reviews.sql` in that project's SQL Editor and ensure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured in the deployment environment. The `supabase/README.md` contains the setup details.

## Document protection note

The watermark is a deterrent for printed copies, not DRM. A browser cannot fully prevent screenshots, photography, or copying the displayed page images. The reader has no PDF download control and does not publish raw PDF files under `public/`.
