"use client"

import { useEffect, useRef } from "react"
import { reportSiteEvent } from "@/lib/analytics"

type FunnelTrackerProps = {
  page: string
}

/** Report one page view per mounted page while avoiding duplicate effects from React Strict Mode. */
export function FunnelTracker({ page }: FunnelTrackerProps) {
  const trackedPage = useRef<string | null>(null)

  useEffect(() => {
    if (trackedPage.current === page) return

    trackedPage.current = page
    reportSiteEvent("page_view", { page })
  }, [page])

  return null
}
