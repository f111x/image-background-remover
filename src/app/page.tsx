import { Layout } from "@/components/layout"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { UseCases } from "@/components/showcase"
import { FAQ } from "@/components/faq"
import { FunnelVisitTracker } from "@/components/analytics/funnel-visit-tracker"
import { BackgroundRemoverEditor } from "@/components/tools/background-remover/editor"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "imagetoolss.com | Free AI Image Tools for Backgrounds, Edits and PDFs",
  },
  description: "Remove image backgrounds, clean up unwanted objects, edit photos with AI prompts, and convert JPG, PNG, or WEBP images to PDF online with imagetoolss.com.",
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <Layout>
      <FunnelVisitTracker page="home" />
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
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/tools/image-to-pdf"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Convert images to PDF
          </Link>
          <Link
            href="/tools/background-remover"
            className="underline underline-offset-4 hover:text-foreground"
          >
            background remover
          </Link>
          <Link
            href="/tools/watermark-remover"
            className="underline underline-offset-4 hover:text-foreground"
          >
            watermark remover
          </Link>
          <Link
            href="/tools/ai-editor"
            className="underline underline-offset-4 hover:text-foreground"
          >
            ai editor
          </Link>
          <Link
            href="/blog/how-to-remove-watermark-from-image"
            className="underline underline-offset-4 hover:text-foreground"
          >
            how to remove watermark from photo
          </Link>
        </div>
      </section>
      <BackgroundRemoverEditor page="home" />
      <UseCases />
      <FAQ />
    </Layout>
  )
}
