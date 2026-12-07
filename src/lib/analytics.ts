import { track } from "@vercel/analytics"

export type FunEventName = "fun:visits" | "fun:use" | "fun:result" | "fun:export"

export type FunEventProperties = Record<string, unknown>

/** Track the shared funnel events used by the image tools. */
export function trackFunEvent(event: FunEventName, properties?: FunEventProperties) {
  track(event, properties)
}

export const trackEvent = trackFunEvent

export function trackToolUse(tool: string, properties?: FunEventProperties) {
  trackFunEvent("fun:use", { tool, ...properties })
}

export function trackToolResult(tool: string, properties?: FunEventProperties) {
  trackFunEvent("fun:result", { tool, ...properties })
}

export function trackToolExport(tool: string, properties?: FunEventProperties) {
  trackFunEvent("fun:export", { tool, ...properties })
}
