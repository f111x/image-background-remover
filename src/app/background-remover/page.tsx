import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"
import { BackgroundRemoverEditor } from "@/components/tools/background-remover/editor"
import { FunnelVisitTracker } from "@/components/analytics/funnel-visit-tracker"

const faqs = [
  { question: "Can I remove backgrounds online?", answer: "Yes. Upload a JPG, PNG, or WEBP image and use the editor to create a transparent PNG." },
  { question: "What output does the background remover provide?", answer: "The current exporter returns a PNG with transparency. There is no separate output-size limit; output size varies with the source image and the amount of subject detail." },
  { question: "Can I process several product images at once?", answer: "The current editor processes one image at a time. For an ecommerce catalogue, reset the editor and repeat the workflow for each product image." },
  { question: "What happens when I run out of credits?", answer: "Visitors are subject to the upstream provider's free-layer limits. Registered users receive 2 free credits, with each background-removal image using 1 credit. When the balance is exhausted, processing stops with an insufficient-credits message until more credits are available." },
]

export const metadata: Metadata = {
  title: "Remove Image Backgrounds for Product Photos",
  description: "Remove an image background online for product photos, profiles, and listings. Upload JPG, PNG, or WEBP and download a transparent PNG.",
  alternates: { canonical: "/background-remover" },
  openGraph: {
    title: "Remove Image Backgrounds for Product Photos",
    description: "Create transparent PNG cutouts for product photos, profiles, and listings with a simple online workflow.",
    url: "https://imagetoolss.com/background-remover",
  },
}

export default function Page() {
  return (
    <Layout>
      <FunnelVisitTracker page="background-remover" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage
        title="Remove image background online"
        description="Create a transparent PNG cutout from a product photo, portrait, logo, or social image."
        ctaHref="#editor"
        ctaLabel="Upload an image"
        steps={["Upload one JPG, PNG, or WEBP image", "Review the transparent result", "Download the PNG"]}
        benefits={["Transparent PNG export", "Typical output from a few hundred KB to several MB", "One-image-at-a-time workflow for batches", "Useful for ecommerce, profiles, and marketing images"]}
        useCases={["Marketplace product photos", "Catalog and storefront images", "Profile pictures", "Logos and social graphics"]}
        faqs={faqs}
      />

      <section className="py-16 px-4 border-y bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">What the export actually supports</h2>
              <p className="text-muted-foreground mb-4">
                Upload JPG, PNG, or WEBP files up to 10 MB. The current processing endpoint returns one transparent PNG for each request. There is no separate output-size limit: output size varies with the source dimensions, image content, and subject detail, so a result may range from a few hundred KB to several MB.
              </p>
              <p className="text-muted-foreground">
                The editor currently processes one image per request, with no built-in multi-file batch queue. For an ecommerce catalogue, process each image separately: upload it, remove the background, inspect the transparent edges, download the PNG, reset the editor, and continue with the next product.
              </p>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">For ecommerce and other real workflows</h2>
              <p className="text-muted-foreground mb-4">
                Use the transparent result for marketplace listings, catalogue cutouts, storefront preparation, and product comparison images. The same workflow can prepare portrait cutouts, logos, and social graphics.
              </p>
              <p className="text-muted-foreground mb-6">
                The site does not actively add a watermark or remove one that is already present. If the upstream provider returns a marked file, the site passes that result through without additional mark processing. Visitors are subject to the upstream provider's free-layer limits. Registered users receive 2 free credits for background removal, and each image uses 1 credit; once the balance is exhausted, processing stops with an insufficient-credits message until more credits are available.
              </p>
              <Link href="/pricing" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                See credit packages and plans
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BackgroundRemoverEditor page="background-remover" />
    </Layout>
  )
}
