# Remove-background SEO regression review

Reviewed against the repository snapshot at pinned base commit `3f6e8391f422c61b409ca97801401900ffb65414`.

## Heading hierarchy

- **Hero: PASS.** `src/components/hero.tsx` contains one `h1` with the text `Remove image background online`, followed by the supporting span `Keep the focus on your image.` Tool cards use `h2` headings.
- **Background-remover editor: FAIL.** `src/components/tools/background-remover/editor.tsx` renders an `h1` with the text `Remove image background online` and also renders `t("bg_editor_title")` in an `h2`. Because the same editor is included by the home page, `/remove-background`, and `/background-remover`, this produces multiple `h1` elements on each of those pages. The requested single-`h1` hierarchy is therefore not met. Supporting upload and result headings are `h3` elements.

## Funnel tracking

- **PASS.** `src/app/remove-background/page.tsx` imports `FunnelTracker` and renders `<FunnelTracker page="remove-background" />`.
- **PASS.** `src/app/background-remover/page.tsx` renders `<FunnelTracker page="background-remover" />`, and `src/app/page.tsx` renders `<FunnelTracker page="home" />`.
- **PASS.** `src/components/analytics/funnel-tracker.tsx` records one `fun:visits` event per mounted page and guards against duplicate effects for the same page.

## PayPal and credits integrations

- **PASS.** PayPal create-order route remains present at `src/app/api/paypal/create-order/route.ts` and exposes `POST` for creating a PayPal order.
- **PASS.** PayPal create-subscription route remains present at `src/app/api/paypal/create-subscription/route.ts` and exposes `POST` for creating a subscription.
- **PASS.** PayPal order verification route remains present at `src/app/api/paypal/verify-order/route.ts` and exposes `POST` for capture verification and credit updates.
- **PASS.** PayPal webhook route remains present at `src/app/api/paypal/webhook/route.ts` and exposes `POST` for subscription lifecycle and renewal events.
- **PASS.** User credits API remains present at `src/app/api/user/credits/route.ts` and exposes authenticated `GET` behavior for profile and credit totals.
- **PASS.** `src/lib/credits.ts` remains connected to the credit flow through balance checks, deductions, additions, transaction recording, and usage recording.
- **PASS.** `/pricing` remains present at `src/app/pricing/page.tsx` and connects paid plans to the PayPal subscription components.

## Analytics contracts

- **PASS.** `src/lib/analytics.ts` retains the `fun:visits`, `fun:use`, `fun:result`, and `fun:export` funnel-event contract and the `page_view`, `tool_use`, `tool_result`, and `tool_export` site-event contract.
- **PASS.** Funnel events continue to call Vercel Analytics and map to the shared site-event endpoint.
- **PASS.** `src/app/api/_site/events/route.ts` retains its `POST` contract, validating event name, path, and properties before inserting into the `shipsite_events` D1 table.

## SEO configuration and related routes

- **PASS.** `src/app/sitemap.ts` remains present and includes `/remove-background`, `/background-remover`, `/tools/image-to-pdf`, and `/pricing` in its route lists.
- **PASS.** `src/app/robots.ts` remains present, allows public routes, disallows `/api/`, and points crawlers to `https://imagetoolss.com/sitemap.xml`.
- **PASS.** `/tools/image-to-pdf` remains present at `src/app/tools/image-to-pdf/page.tsx`.
- **PASS.** `/pricing` remains present at `src/app/pricing/page.tsx`.

## Review result

The route and integration checks pass, and the requested hero wording and remove-background funnel tracker are present. The editor heading criterion fails because the shared editor still emits an `h1` in addition to the page-level `h1` from the landing-page component on `/remove-background` and `/background-remover`; the home page also renders the editor's `h1` alongside the hero's `h1`. No source integration was modified by this review task.
