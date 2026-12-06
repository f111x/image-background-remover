import { track as vercelTrack } from "@vercel/analytics"

/**
 * Growth funnel event names.
 *
 * These are the canonical names used across the funnel so the Vercel
 * Analytics panel can be queried directly by name:
 *
 * - fun:visits  a real page visit of a funnel entry point
 * - fun:use     the user actually submitted a background removal task
 * - fun:result  the user obtained a successful, downloadable result
 */
export const FUNNEL_EVENTS = {
  visits: "fun:visits",
  use: "fun:use",
  result: "fun:result",
} as const

export type FunnelEventName = (typeof FUNNEL_EVENTS)[keyof typeof FUNNEL_EVENTS]

/**
 * Single funnel entry point for all growth funnel tracking.
 * Uses the Vercel Analytics channel already installed in this project.
 */
export function trackFunnelEvent(
  name: FunnelEventName,
  properties?: Record<string, string | number | boolean | undefined>
) {
  try {
    vercelTrack(name, properties)
  } catch {
    // Analytics must never break the user flow.
  }
}

/**
 * Report a real visit to a funnel entry point.
 * `path` distinguishes the entry point (e.g. "/" vs "/background-remover").
 */
export function trackFunnelVisit(path: string, extra?: Record<string, string | number | boolean | undefined>) {
  trackFunnelEvent(FUNNEL_EVENTS.visits, { path, ...extra })
}

/**
 * Report that the user actually submitted a background removal task.
 */
export function trackFunnelUse(extra?: Record<string, string | number | boolean | undefined>) {
  trackFunnelEvent(FUNNEL_EVENTS.use, extra)
}

/**
 * Report that a successful result was produced and is downloadable.
 */
export function trackFunnelResult(extra?: Record<string, string | number | boolean | undefined>) {
  trackFunnelEvent(FUNNEL_EVENTS.result, extra)
}
