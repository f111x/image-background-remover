import { track } from "@vercel/analytics"

export type FunEventName = "fun:visits" | "fun:use" | "fun:result" | "fun:export"

export type FunEventProperties = Record<string, unknown>

export type FunUseProperties = FunEventProperties & {
  page: string
  tool: string
}

export type FunResultProperties = FunEventProperties & {
  page: string
  tool: string
  status: "ready" | "watermarked"
}

export type SiteEventName =
  | "page_view"
  | "task_start"
  | "task_complete"
  | "task_error"
  | "tool_use"
  | "tool_result"
  | "tool_export"
  | "paywall_shown"
  | "cta_click"
  | "paypal_purchase_success"
  | "paypal_subscription_success"
  | "credit_balance_changed"

export type SiteEventProperties = Record<string, unknown>

/** Endpoint that stores the site's own event record. */
const SITE_EVENTS_ENDPOINT = "/api/_site/events"

function getEventPath() {
  if (typeof window === "undefined") return "/"
  return window.location.pathname || "/"
}

function getOccurredAt() {
  return new Date().toISOString()
}

/** Keep a local copy of the event for the visitor's own session (in-memory only). */
function pushLocalEvent(name: string, path: string, at: string) {
  if (typeof window === "undefined") return
  const store = window as typeof window & { __shipsiteEvents?: { name: string; path: string; at: string }[] }
  if (!Array.isArray(store.__shipsiteEvents)) store.__shipsiteEvents = []
  store.__shipsiteEvents.push({ name, path, at })
}

/**
 * The one helper the whole site uses to report an event.
 * It keeps the event in the page, mirrors it to the analytics platforms the page
 * loads and posts it to the site's own Worker so the visit is recorded.
 */
export function reportSiteEvent(name: SiteEventName, props?: SiteEventProperties) {
  if (typeof window === "undefined") return

  const path = getEventPath()
  const at = getOccurredAt()
  const properties = props ?? {}

  pushLocalEvent(name, path, at)

  // Analytics platforms the page may load (production only).
  const w = window as typeof window & {
    gtag?: (...args: unknown[]) => void
    plausible?: (name: string, options?: { props?: Record<string, unknown> }) => void
    clarity?: (...args: unknown[]) => void
  }
  if (typeof w.gtag === "function") w.gtag("event", name, properties)
  if (typeof w.plausible === "function") w.plausible(name, { props: properties })
  if (typeof w.clarity === "function") {
    w.clarity("event", name)
    w.clarity("set", "funnel_step", name)
  }

  const body = JSON.stringify({
    name,
    path,
    props: properties,
    occurred_at: at,
  })

  // Prefer sendBeacon so the request leaves with the page; the response is never read.
  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([body], { type: "application/json" })
      if (navigator.sendBeacon(SITE_EVENTS_ENDPOINT, blob)) return
    } catch {
      // Fall through to fetch when the beacon cannot be sent.
    }
  }

  void fetch(SITE_EVENTS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  })
    .then((response) => response.body?.cancel())
    .catch(() => undefined)
}

/** Track the shared funnel events used by the image tools. */
export function trackFunEvent(event: FunEventName, properties?: FunEventProperties) {
  if (typeof window === "undefined") return

  track(event, properties)

  const siteEventNames: Partial<Record<FunEventName, SiteEventName>> = {
    "fun:visits": "page_view",
    "fun:use": "tool_use",
    "fun:result": "tool_result",
    "fun:export": "tool_export",
  }
  const siteEventName = siteEventNames[event]
  if (siteEventName) reportSiteEvent(siteEventName, properties)
}

export const trackEvent = trackFunEvent

export function trackToolUse(tool: string, properties: Omit<FunUseProperties, "tool">) {
  trackFunEvent("fun:use", { tool, ...properties })
}

export function trackToolResult(tool: string, properties: Omit<FunResultProperties, "tool">) {
  trackFunEvent("fun:result", { tool, ...properties })
}

export function trackToolExport(tool: string, properties?: FunEventProperties) {
  trackFunEvent("fun:export", { tool, ...properties })
}
