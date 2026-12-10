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
  | "tool_use"
  | "tool_result"
  | "tool_export"
  | "paypal_purchase_success"
  | "paypal_subscription_success"
  | "credit_balance_changed"

export type SiteEventProperties = Record<string, unknown>

function getEventPath() {
  if (typeof window === "undefined") return "/"
  return window.location.pathname || "/"
}

/** Report a site event to the shared shipsite event endpoint. */
export function reportSiteEvent(name: SiteEventName, props?: SiteEventProperties) {
  if (typeof window === "undefined") return

  void fetch("/api/site-events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      path: getEventPath(),
      props: props ?? {},
    }),
  }).catch(() => undefined)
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
