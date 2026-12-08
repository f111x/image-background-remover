# Background Remover H1 Regression Review

## Scope

Reviewed the production-file diff at the pinned base commit `cbb88f4247ee2a585dac5f413ad4a9a94da3cf3a` and statically reviewed the following adjacent surfaces:

- `src/components/tools/background-remover/editor.tsx`
- `src/lib/analytics.ts`
- `src/app/api/site-events/route.ts`
- `src/components/analytics/analytics-loader.tsx`
- `src/components/analytics/funnel-tracker.tsx`
- `src/components/paypal/PayPalButtons.tsx`
- `src/components/paypal/PayPalProvider.tsx`
- `src/components/paypal/SubscriptionPayPal.tsx`
- `src/lib/credits.ts`
- `src/app/api/user/credits/route.ts`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/app/tools/image-to-pdf/page.tsx`
- `src/app/pricing/page.tsx`
- `src/app/pricing/layout.tsx`

## Findings

### Production-file scope

The scoped production change is confined to `src/components/tools/background-remover/editor.tsx`. The reviewed analytics, PayPal, credits, metadata-route, image-to-PDF, and pricing files have no changes in this task's production diff. The only added file is this review document.

### Site-event reporting

No `reportSiteEvent` call or `/api/site-events` route behavior is changed by the editor-only heading patch.

The existing funnel contract remains unchanged:

- `fun:visits` maps to `page_view` and is emitted by `FunnelTracker` with `{ page }`.
- `fun:use` maps to `tool_use` and is emitted by the background-remover flow with `{ page, tool: "background-remover" }`.
- `fun:result` maps to `tool_result` and is emitted by the background-remover flow with `{ page, tool: "background-remover", status }`.
- `fun:export` maps to `tool_export` and is emitted by `trackToolExport("background-remover", { page })`.

`reportSiteEvent` continues to POST to `/api/site-events` with the current pathname as `path` and the event properties as `props`. The route continues to validate and sanitize `name`, `path`, and `props`, generate an event ID and timestamp, and insert the event into `shipsite_events` when D1 is available. No event name, path, property, or route behavior changes as part of this patch.

### PayPal and credits

No PayPal integration behavior is changed. The existing purchase flow still creates and verifies orders, reports `paypal_purchase_success` with `{ package, credits }`, and invokes the existing success callback. The existing subscription flow still creates a subscription and reports `paypal_subscription_success` with `{ plan, credits }`. Provider options and the pricing-page plan definitions are unchanged.

No credits behavior is changed. Credit lookup still uses `/api/user/credits`; initial-credit creation still grants 2 credits and reports `credit_balance_changed` with `{ reason: "initial_credits", credits: 2 }`; deduction, addition, transaction recording, tool costs, and usage recording remain unchanged.

### Sitemap, robots, image-to-PDF, and pricing

No sitemap behavior is changed: the existing route lists and metadata, including `/tools/image-to-pdf` and `/pricing`, remain unchanged.

No robots behavior is changed: the existing allow/disallow rules and `https://imagetoolss.com/sitemap.xml` declaration remain unchanged.

No `/tools/image-to-pdf` behavior is changed: its metadata, canonical URL, H1, editor, FAQ schema, tool content, and related links remain unchanged.

No `/pricing` behavior is changed: its metadata, plan definitions, credit allowances, PayPal subscription controls, FAQ content, and primary H1 remain unchanged.

## Heading duplication risk

The editor currently renders its primary title as an H1 and also renders the same `bg_editor_title` translation in a secondary H2. This duplicate-title pattern is pre-existing and is not introduced by the editor-only change.

The change request also identifies a pre-existing route-level duplication risk in shared hero or SEO landing-page components: `/remove-background` and `/background-remover` may each render a shared hero or landing-page H1 in addition to a route/page H1. The reviewed editor change does not touch those shared components or routes, so it does not cause that route-level duplication. The shared heading behavior should remain unchanged until it is reviewed separately.

## Conclusion

The editor-only heading implementation is isolated from the reviewed non-target surfaces. No regression was found in site-event reporting, PayPal, credits, sitemap, robots, image-to-PDF, or pricing behavior. The existing duplicate-title and shared-heading risks are documented as pre-existing concerns rather than consequences of this patch.
