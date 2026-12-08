"use client"

import { useEffect } from "react"
import siteConfig from "@/lib/site-config.json"

type AnalyticsWindow = Window &
  typeof globalThis & {
    dataLayer?: Array<Record<string, unknown> | unknown[]>
    gtag?: (...args: unknown[]) => void
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }

function appendScript(src: string, attributes?: Record<string, string>) {
  const script = document.createElement("script")
  script.src = src
  script.async = true

  for (const [name, value] of Object.entries(attributes ?? {})) {
    script.setAttribute(name, value)
  }

  document.head.appendChild(script)
}

export function AnalyticsLoader() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return

    const tags = siteConfig.analyticsTags
    const analyticsWindow = window as AnalyticsWindow

    if (tags.ga4) {
      analyticsWindow.dataLayer = analyticsWindow.dataLayer || []
      analyticsWindow.gtag = function (...args: unknown[]) {
        analyticsWindow.dataLayer?.push(args)
      }
      analyticsWindow.gtag("js", new Date())
      analyticsWindow.gtag("config", tags.ga4)
      appendScript(`https://www.googletagmanager.com/gtag/js?id=${tags.ga4}`)
    }

    if (tags.clarity) {
      analyticsWindow.clarity = analyticsWindow.clarity || function (...args: unknown[]) {
        const clarity = analyticsWindow.clarity as NonNullable<AnalyticsWindow["clarity"]>
        ;(clarity.q = clarity.q || []).push(args)
      }
      appendScript(`https://www.clarity.ms/tag/${tags.clarity}`)
    }

    if (tags.gtm) {
      analyticsWindow.dataLayer = analyticsWindow.dataLayer || []
      analyticsWindow.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })
      appendScript(`https://www.googletagmanager.com/gtm.js?id=${tags.gtm}`)
    }

    if (tags.cloudflare) {
      appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: tags.cloudflare }),
      })
    }

    if (tags.plausible) {
      appendScript(tags.plausible.src, {
        "data-domain": tags.plausible.domain,
      })
    }
  }, [])

  return null
}
