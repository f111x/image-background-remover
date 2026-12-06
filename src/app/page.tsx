import { Layout } from "@/components/layout"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { UseCases } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import type { Metadata } from "next"
import { FunnelVisitTracker } from "@/components/analytics/funnel-visit-tracker"

export const metadata: Metadata = {
  title: "ImageTools | AI Image Editing Online",
  description: "Remove image backgrounds, clean up photos, edit images with AI, and convert pictures to PDF online with ImageTools.",
  alternates: { canonical: "/" },
}


export default function Home() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "ImageTools",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        url: "https://imagetoolss.com",
        description: "Free online AI image tools for background removal, watermark removal, AI image editing, and image to PDF conversion.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
      }) }} />
      <FunnelVisitTracker path="/" />
      <Hero />
      <Features />
      <UseCases />
      <FAQ />
    </Layout>
  )
}
