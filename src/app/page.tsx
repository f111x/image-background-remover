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
    absolute: "imagetoolss.com | Practical Online Image Editing Tools",
  },
  description:
    "imagetoolss.com provides practical online tools for removing image backgrounds, editing photos with AI, removing unwanted marks, and converting images to PDF.",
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

      <section className="py-20 px-4 bg-white" aria-labelledby="home-workflows-title">
        <div className="container mx-auto max-w-5xl">
          <div className="max-w-3xl mb-12">
            <h2 id="home-workflows-title" className="text-3xl md:text-4xl font-bold mb-4">
              Real workflows for everyday image tasks
            </h2>
            <p className="text-muted-foreground text-lg">
              Choose the tool that matches the file and the job you need to complete. Each workflow is designed to help you move from an uploaded image to a useful result without needing advanced design software.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="rounded-2xl border p-6">
              <h3 className="text-xl font-bold mb-3">Background Remover</h3>
              <p className="text-muted-foreground mb-4">
                Use background removal when a busy setting distracts from the subject or when another design needs the subject on a transparent canvas. A marketplace seller can isolate a single product from a tabletop photo, while a profile designer can prepare a portrait for a layout with a different background. The result is intended for use as a transparent PNG in supported design and publishing workflows.
              </p>
              <a href="/background-remover" className="font-semibold text-primary hover:underline">Open the background remover</a>
            </article>

            <article className="rounded-2xl border p-6">
              <h3 className="text-xl font-bold mb-3">Image to PDF</h3>
              <p className="text-muted-foreground mb-4">
                Use Image to PDF when you need to collect images into one document rather than send separate files. For example, you can combine photographed receipts into a PDF for records, place several product photos into a simple catalogue, or gather page images into a document that is easier to review and share. Before generating the file, you can choose page size, orientation, fit, and margins to match the document you are assembling.
              </p>
              <a href="/tools/image-to-pdf" className="font-semibold text-primary hover:underline">Convert images to PDF</a>
            </article>

            <article className="rounded-2xl border p-6">
              <h3 className="text-xl font-bold mb-3">AI Image Editor</h3>
              <p className="text-muted-foreground mb-4">
                Use the AI editor when a plain instruction is clearer than a manual editing sequence. Upload the image, describe the change you want in natural language, and review the generated variation before downloading it. This can suit a product image that needs a different background, a portrait with a requested lighting adjustment, or a draft that needs a broader visual transformation. Results depend on the source image and prompt, so review each edit for accuracy.
              </p>
              <a href="/tools/ai-editor" className="font-semibold text-primary hover:underline">Try the AI image editor</a>
            </article>

            <article className="rounded-2xl border p-6">
              <h3 className="text-xl font-bold mb-3">Watermark Remover</h3>
              <p className="text-muted-foreground mb-4">
                Use watermark removal to clean up unwanted text, logos, stamps, or objects in an image that you own or have permission to edit. Mark the distracting area, let the tool attempt to reconstruct the underlying pixels, and inspect the result before use. This is useful for removing a stray mark from a product draft, cleaning an owned photo, or preparing an image without an unwanted overlay. Do not use it to remove ownership information from content you do not have the right to edit.
              </p>
              <a href="/tools/watermark-remover" className="font-semibold text-primary hover:underline">Open the watermark remover</a>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-4" aria-labelledby="home-guide-title">
        <div className="container mx-auto max-w-4xl">
          <h2 id="home-guide-title" className="text-3xl md:text-4xl font-bold mb-6">A simple start for common image jobs</h2>
          <div className="space-y-5 text-muted-foreground text-lg">
            <p>
              Begin by identifying what you need to change. If the main subject is surrounded by an unwanted background, upload the source to the <a href="/background-remover" className="text-primary hover:underline">background remover</a> and review the transparent cutout. If your task is to deliver several images in one file, use <a href="/tools/image-to-pdf" className="text-primary hover:underline">Image to PDF</a> to arrange the pages and generate the document. Both workflows are useful whether you are preparing a listing, sharing reference material, or organizing a small batch of files.
            </p>
            <p>
              When the requested change is more open-ended, the <a href="/tools/ai-editor" className="text-primary hover:underline">AI image editor</a> accepts natural-language instructions and reference images. Describe the desired background, lighting, or visual adjustment, then compare the result with the original before you rely on it. For a defined unwanted area, the <a href="/tools/watermark-remover" className="text-primary hover:underline">watermark remover</a> provides a focused cleanup workflow that can be used only on images you own or are authorized to modify.
            </p>
            <p>
              You can browse all available workflows from the <a href="/tools" className="text-primary hover:underline">tools directory</a>. If you are deciding which access option fits your frequency of use, compare the available plans on the <a href="/pricing" className="text-primary hover:underline">pricing page</a>. For details about credits, account access, supported files, and other common questions, read the <a href="/faq" className="text-primary hover:underline">FAQ</a>. If you already have an account, you can continue through the <a href="/login" className="text-primary hover:underline">login page</a>.
            </p>
          </div>
        </div>
      </section>

      <FAQ />
    </Layout>
  )
}
