"use client"

import { useEffect, useRef } from "react"
import { trackFunEvent } from "@/lib/analytics"

type FunnelTrackerProps = {
  page: string
}

/** Track one visit per mounted page while avoiding duplicate effects from React Strict Mode. */
export function FunnelTracker({ page }: FunnelTrackerProps) {
  const trackedPage = useRef<string | null>(null)

  useEffect(() => {
    if (trackedPage.current === page) return

    trackedPage.current = page
    trackFunEvent("fun:visits", { page })
  }, [page])

  return null
}
