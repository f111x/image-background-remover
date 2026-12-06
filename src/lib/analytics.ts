import { track } from "@vercel/analytics"

export type FunnelEventName = "fun:visits" | "fun:use" | "fun:result"

export type FunnelEventProperties = Record<
  string,
  string | number | boolean | null | undefined
>

export function trackFunnelEvent(
  event: FunnelEventName,
  properties?: FunnelEventProperties
): void {
  track(event, properties)
}

export function trackFunnelVisit(
  properties?: FunnelEventProperties
): void {
  trackFunnelEvent("fun:visits", properties)
}

export function trackFunnelUse(
  properties?: FunnelEventProperties
): void {
  trackFunnelEvent("fun:use", properties)
}

export function trackFunnelResult(
  properties?: FunnelEventProperties
): void {
  trackFunnelEvent("fun:result", properties)
}
