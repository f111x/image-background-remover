"use client"

import { useEffect, useRef } from "react"
import { trackFunnelVisit } from "@/lib/analytics"

/**
 * Track one real visit to a funnel entry point.
 *
 * The ref keeps client-side navigation and rerenders from emitting a second
 * visit for the same mounted tracker. A fresh page load mounts a new tracker,
 * which represents a new visit.
 */
export function FunnelVisitTracker({ path }: { path: string }) {
  const tracked = useRef(false)

  useEffect(() => {
    if (tracked.current) return
    tracked.current = true
    trackFunnelVisit(path)
  }, [path])

  return null
}
