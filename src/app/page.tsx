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
    absolute: "ImageTools: Practical Image Editing Online",
  },
  description: "Remove image backgrounds, edit photos, and convert images to PDF with simple online tools. Start with 2 free credits.",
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
        description: "Online image editing tools for background removal, photo cleanup, and image-to-PDF conversion.",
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
