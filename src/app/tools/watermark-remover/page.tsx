import type { Metadata } from "next"
import { Layout } from "@/components/layout"
import { WatermarkRemoverEditor } from "@/components/tools/watermark-remover/editor"
import { toolFaqSchema } from "@/components/seo/tool-content"
import { FunnelTracker } from "@/components/analytics/funnel-tracker"

const faqs = [{ question: 'Can I remove any watermark?', answer: 'Only remove watermarks from images you own or have permission to edit.' },{ question: 'Can it remove text from images?', answer: 'Yes, paint over text or logos and the AI will try to reconstruct the area.' },{ question: 'Which formats are supported?', answer: 'JPG, PNG, and WEBP images up to 10MB are supported.' },{ question: 'Does this use credits?', answer: 'AI cleanup can use credits depending on your account and plan.' }]

export const metadata: Metadata = {
  title: 'AI Watermark Remover Online',
  description: 'Remove watermarks, text, logos, and unwanted objects from images with AI-powered inpainting.',
  alternates: { canonical: '/tools/watermark-remover' },
  openGraph: { title: 'AI Watermark Remover Online', description: 'Remove watermarks, text, logos, and unwanted objects from images with AI-powered inpainting.', url: 'https://imagetoolss.com/tools/watermark-remover' },
}

export default function Page() {
  return (
    <Layout>
      <FunnelTracker page="tools/watermark-remover" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <WatermarkRemoverEditor page="watermark-remover" />

      <section className="px-4 py-12 bg-white">
        <div className="container mx-auto max-w-4xl space-y-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Upload your image</h2>
            <p className="text-muted-foreground">
              Use this free watermark remover to remove watermark from image files you own. Upload a JPG, PNG, or WEBP up to 10MB; no account is needed to try it.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Paint over the unwanted area</h2>
            <p className="text-muted-foreground">
              Brush over the watermark, text, or logo. The red overlay marks the area the AI will rebuild, and you can adjust the brush size or erase mistakes before processing.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Generate a cleaned image</h2>
            <p className="text-muted-foreground">
              Click Remove Watermark and the AI inpaints the marked area, then you can download the cleaned image. Each generation uses 1 credit.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Real example: before and after a corner text watermark</h2>
            <p className="text-muted-foreground">
              Example from our own photo: a small text watermark in the bottom-right corner was painted over, and the AI rebuilt the background. The before and after below show how the watermark remover handles a simple corner mark.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div className="rounded-xl border p-4 bg-gray-50">
                <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">Before</div>
                <div className="aspect-video rounded-lg bg-gradient-to-br from-sky-200 to-emerald-200 flex items-end justify-end p-3">
                  <span className="rounded bg-black/50 px-2 py-1 text-xs text-white">© Example text</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3">Our own photo with a small text watermark in the bottom-right corner.</p>
              </div>
              <div className="rounded-xl border p-4 bg-gray-50">
                <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">After</div>
                <div className="aspect-video rounded-lg bg-gradient-to-br from-sky-200 to-emerald-200" />
                <p className="text-sm text-muted-foreground mt-3">The marked area was rebuilt by AI, leaving a clean background.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">What it can and cannot remove</h2>
            <p className="text-muted-foreground">
              This watermark remover works best on small watermarks, solid-color backgrounds, and simple textures. It can remove text from image corners, remove logo from photo edges, and clean small stamps or timestamps. It cannot reliably remove large watermarks covering the main subject, complex patterns, transparent overlays, or marks on faces. Only remove watermarks from images you own or have permission to edit.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">How it differs from the background remover</h2>
            <p className="text-muted-foreground">
              The background remover cuts out the subject and makes the background transparent. This watermark remover repairs pixels inside the image with AI inpainting, so the background stays in place while the marked watermark is filled in.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Only use images you own or have permission to edit</h2>
            <p className="text-muted-foreground">
              Respect copyright and creator rights. Use this tool only on images you own or have explicit permission to edit. Do not use it to remove watermarks from stock photos, other creators’ work, or images you are not authorized to change.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 bg-gray-50">
        <div className="container mx-auto max-w-5xl space-y-10">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Why use ImageTools?</h2>
              <ul className="space-y-3">
                {['AI-powered inpainting', 'Remove text, logos, stamps, and unwanted objects', 'Natural-looking cleanup results', 'Simple browser-based workflow'].map((item) => (
                  <li key={item} className="flex gap-3"><span className="text-green-500">✓</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Best use cases</h2>
              <ul className="space-y-3">
                {['Cleaning images you own', 'Removing unwanted text from drafts', 'Fixing ecommerce and social images', 'Object cleanup for design assets'].map((item) => (
                  <li key={item} className="flex gap-3"><span className="text-purple-500">•</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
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

      <div className="container mx-auto max-w-3xl px-4 pb-12 text-center">
        <a href="/blog/how-to-remove-watermark-from-image" className="text-purple-600 hover:underline">
          Learn how to remove watermark from photo
        </a>
      </div>
    </Layout>
  )
}
