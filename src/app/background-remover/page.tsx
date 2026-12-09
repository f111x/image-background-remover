import type { Metadata } from "next"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"
import { BackgroundRemoverEditor } from "@/components/tools/background-remover/editor"
import { FunnelVisitTracker } from "@/components/analytics/funnel-visit-tracker"

const faqs = [
  { question: "Can I remove backgrounds online?", answer: "Yes. Upload a JPG, PNG, or WEBP image and use ImageTools to remove the background online." },
  { question: "Can I make the background transparent?", answer: "Yes. The processed result is returned as a PNG with a transparent background." },
  { question: "What files are supported?", answer: "JPG, PNG, and WEBP images are supported. The uploaded file must be no larger than 10 MB." },
  { question: "Can I process a batch of product photos?", answer: "The current editor accepts one image at a time. For a catalog, process and download each image in turn; each successful logged-in processing uses one credit." },
  { question: "What happens when my free credits run out?", answer: "A logged-in user with no available credits cannot continue processing and receives an insufficient-credits response. Guest processing does not consume ImageTools credits, but the upstream service's free tier and availability limits can still cause a request to fail." },
]

export const metadata: Metadata = {
  title: "Background Remover Online",
  description: "Remove image backgrounds online and export transparent PNGs for product photos, logos, portraits, and social media images.",
  alternates: { canonical: "/background-remover" },
  openGraph: {
    title: "Background Remover Online",
    description: "Remove image backgrounds online and export transparent PNGs for product photos, logos, portraits, and social media images.",
    url: "https://imagetoolss.com/background-remover",
  },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage
        title="Background Remover Online"
        description="Remove image backgrounds online and export transparent PNGs for product photos, logos, portraits, and social media images."
        ctaHref="/background-remover#editor"
        ctaLabel="Upload Image"
        steps={["Upload one JPG, PNG, or WEBP image", "Let AI remove the background", "Compare the result and download the PNG"]}
        benefits={["Automatic background removal", "Transparent PNG output", "One image at a time for predictable credit usage", "Fast online workflow"]}
        useCases={["Product photos", "Logo assets", "Profile photos", "Marketing images"]}
        faqs={faqs}
      />

      <FunnelVisitTracker path="/background-remover" />

      <BackgroundRemoverEditor />

      <section className="px-4 py-16 bg-background">
        <div className="container mx-auto max-w-5xl space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">A real before-and-after workflow</h2>
            <p className="text-muted-foreground max-w-3xl">
              The original upload is shown beside the processed result after you run the tool. The checkerboard behind the result makes the transparent background visible, so you can inspect edges and remaining background before downloading. This is an actual preview of the image returned by the service, not a stock illustration.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border p-6">
              <h3 className="text-xl font-semibold mb-3">Export format and size</h3>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                <li>Upload JPG, PNG, or WEBP files up to 10 MB each.</li>
                <li>Results are returned and downloaded as PNG files with a transparent background.</li>
                <li>The site does not impose a separate maximum output size; the output is the processed PNG returned by Remove.bg and can vary with the source image and its subject detail.</li>
                <li>Use a transparent PNG for marketplaces and product listings. If a platform requires another format, convert the downloaded PNG after editing.</li>
              </ul>
            </div>

            <div className="rounded-2xl border p-6">
              <h3 className="text-xl font-semibold mb-3">Batch and ecommerce use</h3>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                <li>The editor is intentionally single-file: upload, process, download, and repeat for the next product. There is no bulk-upload folder or batch queue in this version.</li>
                <li>For an ecommerce catalog, remove the background from the main product shot, inspect the transparent edges, and download the PNG before adding it to your store or marketplace listing.</li>
                <li>Each successful logged-in processing uses one ImageTools credit. Guests can try processing without consuming ImageTools credits, subject to the upstream service's availability.</li>
                <li>For large catalogs, keep the original images and process a small test batch first to check edges, shadows, and platform image requirements.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border p-6">
            <h3 className="text-xl font-semibold mb-3">Watermarks and free credits</h3>
            <p className="text-muted-foreground mb-3">
              ImageTools does not actively add or remove watermarks. If the upstream service returns a file with a watermark or other marker, ImageTools does not additionally process or alter that marker; the returned file is shown in the result preview and offered for download. Logged-in processing deducts one credit after a successful result. A new account receives two ImageTools credits, and a logged-in request made with no available credits cannot continue and is stopped with an insufficient-credits message. Guests do not spend ImageTools credits, but an upstream free-tier limit, service availability limit, or other upstream restriction can still cause the request to fail.
            </p>
            <p className="text-muted-foreground">
              Need more credits for a product-image workflow? <a href="/pricing" className="text-primary underline underline-offset-4">View pricing and credit packages</a>.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
