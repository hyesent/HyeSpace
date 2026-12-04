# HyeSpace

HyeSpace is a polished web catalogue for the Hyesent product ecosystem. It helps visitors discover apps, open web or APK releases, compare subscriptions, save favorites, read project documentation, meet the developers, and leave community ratings.

**Live site:** [hyespace.vercel.app](https://hyespace.vercel.app)

## Highlights

- **App catalogue** with search, categories, detailed app pages, screenshots, changelogs, pricing, and compatibility information
- **Google Sign-In** for account-specific actions and persistent Supabase subscriptions
- **Wishlist** stored locally in the browser
- **Shared reviews** with ratings, sorting, pagination, editing, deletion, and review reporting
- **Subscription checkout** through Paystack, including recurring Paystack plans
- **Project documentation reader** for ten public project reports, with search, page navigation, zoom, fullscreen, and printing
- **Meet the Devs** page for the Hyesent portfolio and engineering background
- **Dark/light themes**, responsive navigation, onboarding, notifications, and image lightboxes

## Tech stack

- React 18
- React Router 6
- Vite 5
- Supabase Authentication, database, and Edge Functions
- Paystack checkout
- Paystack recurring billing
- Browser local storage
- Node.js test runner
- Vanilla CSS and Tailwind configuration

## Project structure

```text
src/
  components/       Reusable UI, navigation, modals, and app-detail components
  context/          StoreContext for auth, subscriptions, wishlist, and reviews
  data/             App catalogue, documentation manifest, and notifications
  hooks/            Notification and shared React hooks
  lib/              Supabase client initialization
  pages/            Route-level pages
  utils/            Paystack, Google Drive, QR, and formatting helpers
  App.jsx           Route and application shell configuration
  main.jsx          React entry point

public/
  assets/           App icons and screenshots
  document-pages/   Public documentation page images

supabase/
  functions/        Paystack subscription and webhook Edge Functions
  migrations/       Shared review database migration
  README.md         Supabase review setup

tests/
  documentation.test.js  Manifest, assets, and migration tests
```

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm
- A Supabase project for authentication and shared reviews
- Optional Paystack credentials for subscription features

### 1. Clone and install

```bash
git clone https://github.com/hyesent/HyeSpace.git
cd HyeSpace
npm ci
```

### 2. Configure environment variables

Copy the example file:

```bash
cp .env.example .env
```

Set:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

The app can render without these values, but authentication and shared backend features require valid Supabase credentials.

### 3. Run locally

```bash
npm run dev
```

Vite serves the app on `http://localhost:3000` by default.

### 4. Run tests

```bash
npm test
```

### 5. Create a production build

```bash
npm run build
npm run preview
```

## Supabase setup

HyeSpace uses Supabase for:

- Google authentication
- User profiles
- Subscriptions
- Community app reviews
- Review reporting

The review migration creates `app_reviews` and `review_reports` tables and enables row-level security. Run:

```text
supabase/migrations/20261201000000_shared_app_reviews.sql
```

in the SQL Editor of the Supabase project connected to the app.

The migration:

- Allows public reads of app reviews
- Restricts creation, editing, and deletion to the signed-in owner
- Limits one review per user for each app
- Allows authenticated users to submit private review reports

See [`supabase/README.md`](supabase/README.md) for setup details.

## Payment setup

Paid application details are declared in [`src/data/apps.js`](src/data/apps.js). Checkout behavior is implemented in [`src/utils/paystack.js`](src/utils/paystack.js), while subscription state is coordinated by [`src/context/StoreContext.jsx`](src/context/StoreContext.jsx).

Supabase Edge Functions handle Paystack verification and webhook processing:

- `supabase/functions/verify-subscription/index.ts`
- `supabase/functions/paystack-webhook/index.ts`

Configure the relevant Paystack and Supabase secrets in your backend environment before enabling live payments.

## Documentation reader

The `/documentation` route renders page images from `public/document-pages/` rather than exposing raw PDFs.

The ten-document catalogue is registered in [`src/data/documentation.js`](src/data/documentation.js). Documentation assets are covered by [`tests/documentation.test.js`](tests/documentation.test.js), including checks that every registered page exists.

## Deployment

The included `vercel.json` rewrites application routes to `index.html`, so client-side React Router paths work on Vercel.

Build output:

```text
dist/
```

Configure the Vite environment variables in the deployment provider and apply the Supabase migration before enabling review features.

## Available routes

| Route | Description |
| --- | --- |
| `/` | App catalogue and search |
| `/app/:id` | App details, downloads, reviews, and subscriptions |
| `/account` | Signed-in account area |
| `/verify` | Subscription verification |
| `/meet-the-devs` | Hyesent developer and portfolio page |
| `/documentation` | Public project documentation reader |

## License

A license has not been specified for this repository.
