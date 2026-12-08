# Analytics and Site Events QA Report

## Scope

Focused QA for the production analytics tags and the `POST /api/_site/events` integration.

## Evidence review

- The repository snapshot contains the shared layout at `src/app/layout.tsx`, the analytics helper at `src/lib/analytics.ts`, the funnel tracker at `src/components/analytics/funnel-tracker.tsx`, `wrangler.toml`, and `next.config.mjs`.
- The supplied snapshot does not contain `src/lib/site-config.json`, the analytics tag component, the events API route, or the D1 migration. Therefore the configured Plausible script, production-only loading, `analyticsTags` lookup, event-route response, and D1 persistence cannot be verified from the supplied files.
- The supplied `src/components/analytics/funnel-tracker.tsx` reports `fun:visits` in a mount effect, which is a page-load visit event. It does not demonstrate that `page_view` and key events are reported exclusively at their occurrence.
- The supplied `wrangler.toml` does not show a `DB` D1 binding. No route or migration is present in the supplied snapshot to validate the `shipsite_events` schema or insert path.
- The supplied `next.config.mjs` does not show a production Content Security Policy. No CSP evidence is available to confirm that the Plausible host is permitted.
- The analytics helper currently delegates to `@vercel/analytics`; no event transport to `POST /api/_site/events` is present in the supplied helper.

## Required checks

### `run_qa_checks` data lines

Status: not executed. The repository snapshot does not include the `run_qa_checks` script or its executable implementation, and the supplied files do not contain the required event route or `analyticsTags` read.

### `npm run build`

Status: not executed by this agent. The task instructions state that runtime or repository CI performs required checks and that agents must not self-report them.

## Acceptance assessment

- Production home page loads the configured Plausible script: not verifiable from the supplied snapshot.
- Production CSP permits the Plausible host: not verifiable from the supplied snapshot.
- `POST /api/_site/events` returns success: not verifiable from the supplied snapshot.
- A valid event persists in D1 `shipsite_events`: not verifiable from the supplied snapshot.
- `analyticsTags` is read from site configuration and vendor URLs are limited to the permitted list: not verifiable from the supplied snapshot.
- `page_view` and key events are reported through the helper only at their occurrence: not satisfied by the supplied evidence; the mount-time `fun:visits` call is page-load tracking.

## Required follow-up

Provide or apply the missing analytics, events-route, migration, D1-binding, and CSP implementation, then run the repository-provided `run_qa_checks` and `npm run build` checks. Inspect the resulting production page, CSP response header, POST response, and D1 row to attach direct evidence.
