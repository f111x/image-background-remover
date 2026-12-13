"use client"

import { useEffect, useRef } from "react"
import { reportSiteEvent } from "@/lib/analytics"

type FunnelVisitTrackerProps = {
  page: string
}

/** Report one page view per mounted page while avoiding duplicate effects from React Strict Mode. */
export function FunnelVisitTracker({ page }: FunnelVisitTrackerProps) {
  const trackedPage = useRef<string | null>(null)

  useEffect(() => {
    if (trackedPage.current === page) return

    trackedPage.current = page
    reportSiteEvent("page_view", { page })
  }, [page])

  return null
}
