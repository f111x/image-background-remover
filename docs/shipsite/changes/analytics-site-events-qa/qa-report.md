# Analytics and Site Events QA Report

## Scope

Focused QA for the production analytics tags, public routes, crawler endpoints, and site-event ingestion.

## Evidence review

- `src/app/sitemap.ts` generates absolute HTTPS URLs and includes `/tools/image-to-pdf` and `/pricing`.
- `src/app/robots.ts` points crawlers to `https://imagetoolss.com/sitemap.xml` and disallows `/api/`.
- The `/tools/image-to-pdf` and `/pricing` route components are present and render page content.
- The `/remove-background` and `/background-remover` route components each render one landing-page heading and one `BackgroundRemoverEditor`; the required heading text must also be present in the editor component that supplies the page H1.
- `src/lib/analytics.ts` currently posts site events to `/api/_site/events`; this must be changed to `/api/site-events` so client requests do not target the legacy path.
- The existing `src/app/api/_site/events/route.ts` generates `evt_`-prefixed identifiers but returns HTTP 503 when D1 is unavailable. The App Router endpoint must degrade to HTTP 202 with `{ stored: false }` instead.
- PayPal checkout and subscription components are present. The credit plan API and pricing page expose the credits flow.
- `src/components/analytics/funnel-tracker.tsx` reports `fun:visits` once per mounted page. The analytics helper maps `fun:visits`, `fun:use`, `fun:result`, and `fun:export` to site-event names, but the mount-time visit event must be retained as the visit path and checked for duplicate emission.
- The supplied `wrangler.toml` does not show a `DB` D1 binding; storage degradation therefore needs to be handled by the endpoint rather than depending on a configured binding.

## Required checks

### `run_qa_checks` data lines

Status: not executed. The repository snapshot does not include the `run_qa_checks` script or its executable implementation; repository CI or the deterministic runtime should run the equivalent check.

### `npm run build`

Status: not executed by this agent. The task instructions state that runtime or repository CI performs required checks and that agents must not self-report them.

### Generated sitemap and robots output

Status: not executed by this agent. The deterministic runtime or repository CI should inspect the generated responses and verify the expected public URLs.

## Acceptance assessment

- Sitemap and robots.txt are generated successfully and reference valid public URLs: supported by the route definitions, pending deterministic response inspection.
- `/tools/image-to-pdf` and `/pricing` return successful page responses: supported by the route components, pending deterministic response inspection.
- Each affected background-remover route has exactly one H1 with the required text: requires verification of the shared editor heading and route composition.
- No client request targets `/api/_site/events`: currently not satisfied; `src/lib/analytics.ts` still targets that path.
- `POST /api/site-events` returns `evt_`-prefixed IDs and degrades to HTTP 202 with `stored:false` when storage is unavailable: requires the new App Router endpoint or equivalent implementation.
- PayPal, credits, visit, use, result, and export analytics paths are present without duplicate event emission: PayPal, credits, and event mappings are present; duplicate emission requires the shared editor and endpoint changes to be verified together.

## Required follow-up

Update the client event URL, implement the `/api/site-events` App Router endpoint with `evt_` IDs and storage degradation semantics, ensure the shared background-remover editor supplies exactly one required H1 per affected route, and then run the repository-provided `run_qa_checks` (or equivalent), `npm run build`, and generated sitemap/robots inspections. Inspect the affected page responses and POST response to attach direct evidence.
