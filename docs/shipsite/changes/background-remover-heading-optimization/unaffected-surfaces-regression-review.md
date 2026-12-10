# Unaffected Critical Surfaces Regression Review

Date: 2026-12-09
Scope: `background-remover-heading-optimization`
Pinned base commit: `02df5ebd8e0a6023ae7f1d0510825a0cc0e279e1`

## Review outcome

No unrelated product implementation was changed. The reviewed PayPal, credits, sitemap, robots, image-to-pdf, and pricing surfaces remain outside the background-remover heading optimization scope.

## Heading hierarchy

- `src/components/tools/background-remover/editor.tsx` keeps the editor title as an `h2`, below the page-level `h1` supplied by each route variant. The eyebrow remains a `span`, and the supporting copy remains a `p` with translated title/subtitle content.
- `src/components/hero.tsx` has one page `h1` with the text `Remove image background online`; card labels remain `h2` elements.
- `src/components/seo/landing-page.tsx` has one page `h1` containing the route title, followed by supporting content without a competing page-level heading.
- `src/app/pricing/page.tsx` has one page `h1`, with subsequent `h2` and `h3` headings used for plan, FAQ, and supporting content hierarchy.
- `src/app/tools/image-to-pdf/page.tsx` has one page `h1`; the shared image-to-PDF editor also exposes an `h1`, which is pre-existing and outside this change scope. No image-to-PDF implementation was edited as part of the heading optimization.

## Route variants

- The background-remover SEO routes `/remove-background` and `/background-remover` remain listed in the sitemap alongside `/tools/background-remover`.
- Both SEO route variants continue to use the shared landing-page heading pattern, while the tool route can use the shared background-remover editor beneath its route heading.
- The hero continues to link to `/background-remover`, and the pricing page continues to link to `/background-remover`.

## Analytics behavior

- `src/lib/analytics.ts` retains the shared funnel event contract: `fun:visits`, `fun:use`, `fun:result`, and `fun:export`.
- Funnel-to-site-event mappings remain `page_view`, `tool_use`, `tool_result`, and `tool_export`.
- `src/app/api/site-events/route.ts` retains payload validation, sanitization, event persistence, and non-D1 fallback behavior.
- The background-remover editor continues to emit `fun:use`, `fun:result`, and export analytics with the `page` and `tool` properties.
- Image-to-PDF analytics remain limited to the established home-page use/result/export events; no analytics implementation was changed by this task.

## Unaffected critical surfaces

- PayPal: reviewed order creation, subscription creation, order verification, and webhook handlers; authentication, PayPal API payloads, ownership checks, subscription state, and credit grants are unchanged.
- Credits: reviewed `src/app/api/user/credits/route.ts` and `src/lib/credits.ts`; initial-credit reporting, balances, costs, deductions, additions, and transaction logging are unchanged.
- Sitemap: reviewed `src/app/sitemap.ts`; core, SEO, and blog route lists and metadata generation are unchanged, including both background-remover SEO route variants.
- Robots: reviewed `src/app/robots.ts`; allow/disallow rules and the sitemap URL are unchanged.
- Image-to-PDF: reviewed the route and editor; uploads, login gating, PDF settings, generation, downloads, and analytics are unchanged.
- Pricing: reviewed the route and layout; metadata, canonical URL, plans, PayPal purchase/subscription controls, credits presentation, FAQ content, and heading structure are unchanged.

## Diff-scope evidence

This task changes documentation only, under `docs/shipsite/changes/background-remover-heading-optimization/`. No product source files in the protected PayPal, credits, sitemap, robots, image-to-PDF, pricing, hero, landing-page, analytics, or background-remover editor surfaces are modified by this review.

The required runtime checks remain `npm run build` and deterministic git-diff review against the pinned base; this report records static review evidence and does not claim those runtime checks were executed.
