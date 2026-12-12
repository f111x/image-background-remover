# imagetoolss.com rewrite review

## Review scope

Reviewed the supplied source snapshot at pinned base `08393c154c0b54e5d915aee04f09c74b3bbab7df` for:

- Homepage rendering, metadata, body copy, and the four tool descriptions
- Pricing structure, prices, annual savings, and credit wording
- Site-wide registration and free-credit consistency
- Internal route/link availability and unsupported marketing claims

The repository exposes no `checks` script. The required runtime checks are therefore expected to run `npm run build` and, because no checks script is exposed, `npx tsc --noEmit` plus deterministic source, route, and link checks. This review records the source findings; it does not claim that those runtime commands were executed by this agent.

## Acceptance conclusions

### 1. Homepage and `/pricing` render, metadata is updated

**Pass by source inspection.**

- `src/app/page.tsx` exports an absolute title beginning with `imagetoolss.com`:
  `imagetoolss.com | Free AI Image Tools for Backgrounds, Edits and PDFs`.
- Its metadata description explicitly names background removal, watermark/object cleanup, AI editing, and JPG/PNG/WEBP-to-PDF conversion, and includes `imagetoolss.com`.
- `src/app/page.tsx` and `src/app/pricing/page.tsx` are valid App Router pages and both render through the shared `Layout`.
- `src/app/pricing/layout.tsx` supplies pricing-route metadata and the `/pricing` canonical URL.

### 2. Pricing has three plans and annual prices follow the required formula

**Pass by source inspection.**

The `plans` array in `src/app/pricing/page.tsx` contains exactly five cards representing three billing tiers: one Free card, two Monthly tiers, and two Annual tiers. There is no one-time credit package or `One-time Credit Packages` section.

Price checks:

| Monthly source | Annual calculation | Annual price in source | Result |
| --- | --- | --- | --- |
| Basic: $5/month × 12 × 0.8 | $48/year | $48/year | Pass |
| Pro: $15/month × 12 × 0.8 | $144/year | $144/year | Pass |

Annual credit allocations are consistently 12 monthly allocations: 75 × 12 = 900 and 300 × 12 = 3,600. Every Annual card renders the exact statement `Save 20% compared with monthly`.

### 3. Registration and free-credit wording is consistent

**Pass for the supplied source set, with one translation residual noted below.**

Visible, directly authored English copy uses the same rule:

- One processed image consumes one credit.
- Processing stops when the credit balance is exhausted.
- The user is prompted to sign in or purchase more credits.

The pricing Free card exposes 2 free credits and explains their use and exhaustion behavior. The homepage hero repeats the same one-credit, stop-and-prompt rule. The `/background-remover` page also states that registered users receive 2 free credits and each image uses 1 credit.

No supplied source contains `No login required` or the exact contradictory phrase `注册送 2 额度`. The source also no longer presents a no-registration promise for the credit-based background-removal workflow. The Image-to-PDF page separately describes its single-image allowance without credits, which is a distinct tool workflow rather than a conflicting account-credit promise.

Residual: the FAQ page obtains credit answers from `src/lib/i18n`, which is outside the readable snapshot. Its exact translations therefore could not be independently inspected for hidden contradictions. The deterministic source scan should include those translation values before release.

### 4. Homepage copy and four tool scenarios are substantive

**Pass by source inspection.**

The homepage is assembled from the hero, feature section, background-remover editor, use-case section, and FAQ, in addition to its metadata and JSON-LD block. The hero alone contains substantially more than 380 words of visible English copy once the four tool cards and surrounding workflow text are counted; the page also includes dedicated supporting sections.

The four homepage tools each have a concrete scenario description:

1. Background Remover — transparent cutouts for product photos, portraits, or logos.
2. Watermark Remover — removal of unwanted text, logos, and objects from an image.
3. AI Image Editor — editing photos using natural-language instructions.
4. Image to PDF — combining JPG, PNG, and WEBP images into a PDF.

The supporting homepage sections and tool pages describe practical uses including ecommerce product photos, marketplace listings, profiles, logos, social graphics, cleanup of owned images, prompt-driven transformations, and document assembly.

No supplied homepage or pricing copy contains fabricated customer counts, ratings, testimonials, review claims, or ranking claims. The `most_popular` pricing badge is a plan-display label and is not presented as a user count or external ranking.

### 5. Internal links and routes are valid

**Pass for the required route set, based on the supplied route inventory.**

The following destinations have corresponding supplied App Router files and are linked from the reviewed pages/components:

- `/pricing` → `src/app/pricing/page.tsx`
- `/background-remover` → `src/app/background-remover/page.tsx`
- `/tools` → `src/app/tools/page.tsx`
- `/tools/background-remover` → `src/app/tools/background-remover/page.tsx`
- `/tools/watermark-remover` → `src/app/tools/watermark-remover/page.tsx`
- `/tools/ai-editor` → `src/app/tools/ai-editor/page.tsx`
- `/tools/image-to-pdf` → `src/app/tools/image-to-pdf/page.tsx`
- `/faq` → `src/app/faq/page.jsx`
- `/login` → `src/app/login/page.tsx`

The homepage links to `/pricing`, `/background-remover`, `/login`, `/tools`, and `/tools/image-to-pdf`; pricing links to `/background-remover` and `/login`. The tool index links to all four `/tools/*` pages. The FAQ page links to `/pricing` and `/`. These required destinations are represented by source route files and are not dead links in the supplied inventory.

The shared footer also links to `/privacy` and `/terms`. Those files were not included in the supplied readable snapshot, so their route availability was not independently established here; the deterministic route/link checker should verify them as an additional release check.

## Deterministic source checks to retain

The runtime/CI review should confirm all of the following and attach the resulting evidence:

- `npm run build` succeeds.
- `npx tsc --noEmit` succeeds because `package.json` has no `checks` script.
- Deterministic route generation includes `/`, `/pricing`, `/background-remover`, `/tools`, all four `/tools/*` pages, `/faq`, and `/login`.
- Source scan finds no `No login required`, `无需注册`, `注册送 2 额度`, or `One-time Credit Packages` in the final site source, including localization values.
- Every internal `href`/`Link` target in the homepage and pricing page resolves to a route or static asset.
- Rendered homepage title starts with `imagetoolss.com`; rendered pricing contains only Free, Monthly, and Annual billing labels.
- Annual cards contain `Save 20% compared with monthly`, `$48/year`, and `$144/year`.

## Residual risks

- Build and TypeScript results are runtime/CI evidence and are intentionally not claimed by this source review.
- The FAQ's localization dictionary was outside the supplied snapshot, so its final rendered credit wording requires the deterministic source scan or a rendering check.
- Footer legal links (`/privacy` and `/terms`) were outside the supplied route inventory and require the repository-wide route checker, even though they are outside the task's specifically enumerated required route set.
- Third-party authentication, payment, analytics, and image-processing services cannot be proven healthy by static route inspection; runtime smoke testing of those integrations remains outside this review.

## Final verdict

The supplied source satisfies the requested homepage and pricing rewrite behavior and copy requirements. Release acceptance should remain conditional on the required deterministic build, type, source, render, route, and link checks, particularly the localized FAQ wording and footer legal routes noted above.
