import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  { question: "Can I remove backgrounds online?", answer: "Yes. Upload a JPG, PNG, or WEBP image and use ImageTools to remove the background online." },
  { question: "Can I make the background transparent?", answer: "Yes. The background remover is designed for transparent PNG-style output." },
  { question: "What files are supported?", answer: "JPG, PNG, and WEBP images are supported." },
  { question: "Is this useful for ecommerce?", answer: "Yes. It works well for product photos, online stores, and marketplace listings." },
  { question: "Can I remove white background from JPG?", answer: "Yes. The jpg background remover can remove white backgrounds from JPG images and export a transparent PNG." },
]

export const metadata: Metadata = {
  title: "Remove Background from JPG",
  description: "Remove JPG image backgrounds online with AI. The jpg background remover handles photos, logos, and product images - remove jpg background and get a transparent PNG.",
  alternates: { canonical: "/remove-background-from-jpg" },
  openGraph: {
    title: "Remove Background from JPG",
    description: "Remove JPG image backgrounds online with AI. The jpg background remover handles photos, logos, and product images - remove jpg background and get a transparent PNG.",
    url: "https://imagetoolss.com/remove-background-from-jpg",
  },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />

      <section className="pt-28 pb-8 px-4 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Remove Background from JPG</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Remove JPG image backgrounds online with AI.
          </p>

          <div className="mx-auto max-w-2xl rounded-2xl border bg-white p-6 md:p-8 shadow-sm text-left">
            <h2 className="text-xl font-bold mb-2">Background remover</h2>
            <p className="text-muted-foreground mb-4">
              上传 JPG，AI 自动移除背景，浏览器内完成，输出透明 PNG
            </p>
            <Link
              href="/tools/background-remover"
              className="inline-flex items-center justify-center rounded-full bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
            >
              Open background remover
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl space-y-14">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Remove the background from a JPG in three steps</h2>
            <ol className="space-y-4">
              <li className="rounded-2xl border p-5 bg-gray-50">
                <strong className="font-bold">1. Upload your JPG.</strong>
                <p className="text-muted-foreground mt-1">Choose a JPG or JPEG file. The editor accepts JPG, PNG, and WEBP images.</p>
              </li>
              <li className="rounded-2xl border p-5 bg-gray-50">
                <strong className="font-bold">2. Let AI remove the background.</strong>
                <p className="text-muted-foreground mt-1">AI detects the subject and removes the background automatically in the browser.</p>
              </li>
              <li className="rounded-2xl border p-5 bg-gray-50">
                <strong className="font-bold">3. Download the transparent PNG.</strong>
                <p className="text-muted-foreground mt-1">The result is exported as a transparent PNG because JPG cannot store transparency.</p>
              </li>
            </ol>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Why the download is a transparent PNG</h2>
            <p className="text-muted-foreground">
              JPG does not support an alpha channel. When you remove a background, the empty area cannot be saved in a JPG file, so the tool exports a transparent PNG instead. PNG supports alpha transparency, which is why a removed JPG background becomes a transparent PNG download.
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">JPGs that remove cleanly, and the ones that don't</h2>
            <p className="text-muted-foreground">
              JPGs with a single clear subject and a smooth, contrasting background usually remove cleanly. Images with fine hair, transparent glass, low contrast, or a busy background are harder. The result is easiest to verify when you inspect the edges and the transparency checkerboard before saving.
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">White, plain and busy backgrounds</h2>
            <p className="text-muted-foreground">
              White and plain backgrounds remove quickly because AI can isolate the subject with a clean edge. Busy backgrounds, patterns, or a background that is the same color as the subject need more care. When the background is busy, review the preview carefully and only download a PNG that has clean edges.
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Product photos and marketplace listings</h2>
            <p className="text-muted-foreground">
              Product photos are a common use case. Remove the background from a product JPG to get a transparent PNG for marketplace listings, catalog cutouts, and storefront preparation. For a batch of products, process each image separately and check each transparent edge before moving on. To get started, <Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4">open the background remover tool</Link> and upload one JPG.
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Logos, text and thin edges</h2>
            <p className="text-muted-foreground">
              Logos, text, and thin edges need extra attention. AI may leave a faint halo or cut into thin strokes. For logos and text, inspect the result at 100% zoom before saving. If an edge looks rough, retry the image or choose a source with a simpler background.
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Quality, file size and what to check before saving</h2>
            <p className="text-muted-foreground">
              The output is a PNG, which is lossless, so the transparent result does not accumulate JPG compression damage. File size varies with image dimensions and subject detail, typically from a few hundred KB to several MB. Before saving, check that the edges are clean, the subject is complete, and the transparency is actually transparent in the preview.
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">FAQ</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border p-5 bg-gray-50">
                  <h3 className="font-bold mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
