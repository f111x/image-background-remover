# imagetoolss.com Rewrite Validation Review

## Scope

Reviewed the integrated rewrite at pinned base commit `39098ad32c6ab8b09193e00aad8b707299df6437`, focusing on the home page, `/pricing`, account and credit wording, tool descriptions, SEO metadata, and internal links. This review is limited to the supplied source snapshot; runtime build and route results remain the authoritative verification for rendering and navigation.

## Required checks

The repository exposes `npm run build` but no repository `checks`, `lint`, or `type-check` script in `package.json`. The deterministic runtime is expected to run:

- `npm run build`
- `npx tsc --noEmit`
- deterministic source, route, and internal-link checks

No build, type-check, preview, or route probe is claimed as executed by this review. Runtime results should be appended to this report after those commands complete.

## Acceptance review

### 1. Home page and `/pricing` rendering, SEO metadata — PASS (source-level)

- `src/app/page.tsx` defines an absolute title beginning with `imagetoolss.com`: `imagetoolss.com | Practical Online Image Editing Tools`.
- The same page defines an updated, concrete meta description naming background removal, AI photo editing, unwanted-mark cleanup, and image-to-PDF conversion.
- `src/app/pricing/page.tsx` is a normal App Router page under `src/app/pricing`, so both route files are present in the source snapshot.
- Actual HTTP rendering and production navigation remain a required runtime check.

### 2. Three pricing tiers and annual derivation — FAIL

The pricing page does not currently render only three cards. `pricingPlans` contains five entries: one Free card, two Monthly cards, and two Annual cards. The grid is styled as three columns, but that does not reduce the number of cards to Free / Monthly / Annual.

The Annual prices shown are `$48/year` for 60 monthly credits and `$144/year` for 240 monthly credits. These prices correctly follow `monthly price × 12 × 0.8`: `$5 × 12 × 0.8 = $48` and `$15 × 12 × 0.8 = $144`. Both Annual feature lists explicitly say `Save 20% compared with monthly`.

The acceptance wording is nevertheless not met because the page still presents two Monthly and two Annual cards rather than one Monthly tier and one Annual tier. This task's writable scope permits only the review document, so the pricing implementation was not changed.

### 3. Registration and free-credit wording — FAIL

The supplied source does not consistently use the required one-credit free allowance:

- `src/app/pricing/page.tsx` says the Free plan has `2 free credits to get started` and its CTA renders `t("free_credits_on_signup")`. The resolved translation was not available in the supplied readable files, so the exact rendered signup claim requires runtime inspection, but the hard-coded Free feature itself grants two credits.
- `src/app/tools/page.tsx` describes Image to PDF as `Free to use, no credits required`, which conflicts with the site-wide one-image/one-credit and stop-and-prompt policy.
- `src/app/background-remover/page.tsx` says guests can try without spending credits, while signed-in processing uses one credit per image. This guest exception is not the required uniform free allowance wording.
- The supplied source does contain the intended signed-in policy in several places: one image uses one credit, and processing stops with a prompt when credits run out. Examples include `src/components/features.tsx`, `src/components/hero.tsx`, `src/app/signup/page.tsx`, `src/app/login/page.tsx`, and the four `/tools/*` pages.
- No exact `No login required` or `无需注册` phrase appears in the supplied readable files, and no exact `注册送 2 额度` phrase appears there. A repository-wide source scan is still required because readable globs do not include every translation, component, or API file.

### 4. Expanded home content, four genuine scenarios, and truthful claims — PASS (source-level)

- The home page now includes an expanded `Real workflows for everyday image tasks` section plus a multi-paragraph getting-started guide, clearly exceeding the prior approximately 380-word body.
- Each of the four tools has a concrete usage scenario:
  - Background Remover: marketplace product isolation and portrait preparation.
  - Image to PDF: photographed receipts, simple catalogues, and reviewable/shareable documents.
  - AI Image Editor: background, lighting, and broader visual transformations, with accuracy review.
  - Watermark Remover: owned or authorized images, stray marks, drafts, and an explicit rights warning.
- The home page contains no visible fabricated review quotes, user counts, rankings, or popularity claims. The pricing page still labels one paid tier `Most Popular`, which is a product-positioning label rather than a user-count/ranking claim, but runtime copy should be reviewed for any translation-dependent promotional claim.

### 5. Internal-link availability — PARTIAL / RUNTIME PENDING

The requested source paths exist for the principal routes:

- `/pricing` → `src/app/pricing/page.tsx`
- `/background-remover` → `src/app/background-remover/page.tsx`
- `/tools/background-remover` → `src/app/tools/background-remover/page.tsx`
- `/tools/watermark-remover` → `src/app/tools/watermark-remover/page.tsx`
- `/tools/ai-editor` → `src/app/tools/ai-editor/page.tsx`
- `/tools/image-to-pdf` → `src/app/tools/image-to-pdf/page.tsx`
- `/faq` → `src/app/faq/page.jsx`
- `/login` → `src/app/login/page.tsx`

Home, pricing, header, footer, tool directory, and related-tool links reference these routes without an obvious dead path in the supplied files. Runtime HTTP checks are still required to prove that each route renders successfully. The footer also links `/privacy` and `/terms`; their source files were not included in the readable snapshot, so this review cannot confirm those two additional links.

## Legacy contradictory-copy scan

Within the supplied readable source files:

- No exact `无需注册` occurrence was found.
- No exact `No login required` occurrence was found.
- No exact `注册送 2 额度` occurrence was found.
- Contradictory or nonuniform credit statements remain in the pricing and tools pages as detailed above.
- Translation-backed strings such as `free_credits_on_signup` and the FAQ strings could not be resolved because the translation resource files were outside the readable snapshot. They must be included in the deterministic repository-wide scan.

## Residual risks

1. The pricing card count does not satisfy the required three-tier shape until an implementation task consolidates the two Monthly cards and two Annual cards into one Monthly tier and one Annual tier. The price arithmetic and savings text are already correct.
2. The Free plan grants two credits in visible source, while the required policy is one image per one credit and a stop-and-prompt behavior when the balance is exhausted. The translated signup CTA may also state a different allowance.
3. The tools directory's `no credits required` statement conflicts with the uniform one-credit policy.
4. The background-remover page describes a guest allowance rather than the required uniform free allowance wording.
5. Runtime build, TypeScript, rendering, and HTTP link checks have not been represented as completed in this document and must be recorded by the runtime.
6. Translation resources and routes outside the readable snapshot were not independently inspectable, so repository-wide exact-phrase and route checks remain necessary.

## Overall conclusion

The integrated rewrite satisfies the SEO prefix, expanded home copy, four scenario descriptions, truthful visible home claims, annual price arithmetic, and requested savings-copy requirements at source level. It does not yet satisfy the required three-card pricing structure or uniform one-credit/free-stop wording, and production rendering and all internal routes still require runtime evidence. These failures are recorded rather than silently remediated because this verification task's writable scope is limited to this review file.
