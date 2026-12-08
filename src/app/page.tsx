import { Layout } from "@/components/layout"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { UseCases } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { FunnelTracker } from "@/components/analytics/funnel-tracker"
import { BackgroundRemoverEditor } from "@/components/tools/background-remover/editor"
import Link from "next/link"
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
      <section className="px-4 pb-20 text-center">
        <Link
          href="/tools/image-to-pdf"
          className="underline underline-offset-4 hover:text-foreground"
        >
          Convert images to PDF
        </Link>
      </section>
      <BackgroundRemoverEditor page="home" />
      <UseCases />
      <FAQ />
    </Layout>
  )
}
