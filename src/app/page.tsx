import { Layout } from "@/components/layout"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { UseCases } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { FunnelTracker } from "@/components/analytics/funnel-tracker"
import { BackgroundRemoverEditor } from "@/components/tools/background-remover/editor"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "Remove Image Background Online — ImageTools",
  },
  description: "Remove image background online with a fast, easy AI tool. Create transparent product photos, portraits, and logos, then try once without registering.",
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <Layout>
      <FunnelTracker page="home" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "ImageTools",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        url: "https://imagetoolss.com",
        description: "Remove image background online with a fast, easy AI tool for product photos, portraits, and logos.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
      }) }} />
      <Hero />
      <Features />
      <BackgroundRemoverEditor page="home" />
      <UseCases />
      <FAQ />
    </Layout>
  )
}
