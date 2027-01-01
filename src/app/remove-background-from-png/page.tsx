import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { BackgroundRemoverEditor } from "@/components/tools/background-remover/editor"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  { question: 'Can I remove backgrounds online?', answer: 'Yes. Upload an image and use ImageTools to remove the background online.' },
  { question: 'Can I make the background transparent?', answer: 'Yes. The background remover is designed for transparent PNG-style output.' },
  { question: 'What files are supported?', answer: 'JPG, PNG, and WEBP images are supported.' },
  { question: 'Is this useful for ecommerce?', answer: 'Yes. It works well for product photos, online stores, and marketplace listings.' },
  { question: 'Does the result stay a PNG?', answer: 'Yes. The result is exported as a transparent PNG with an alpha channel, so the transparency is preserved.' },
  { question: 'What happens if my PNG already has an alpha channel?', answer: 'The tool keeps the existing transparency and removes the background from the remaining opaque pixels. The result is one clean transparent PNG.' },
  { question: 'How do I fix white or grey edges?', answer: 'Check the result on the checkerboard. If you see a white or grey halo around the subject, clean the edges by shrinking the mask slightly or using an edge-defringe step.' },
  { question: 'What is the checkerboard for?', answer: 'The checkerboard pattern shows transparency. Where you see the checkerboard, the pixel is transparent; where you see solid colour, the pixel is opaque.' },
]

const relatedTools = [
  { label: 'Background Remover', href: '/tools/background-remover' },
  { label: 'Watermark Remover', href: '/tools/watermark-remover' },
  { label: 'AI Image Editor', href: '/tools/ai-editor' },
  { label: 'Image to PDF', href: '/tools/image-to-pdf' },
]

export const metadata: Metadata = {
  title: 'Remove Background from PNG - Transparent PNG Background Remover',
  description: 'Remove background from PNG online and get a transparent PNG background. The PNG background remover keeps the alpha channel, so the result stays a transparent PNG.',
  alternates: { canonical: '/remove-background-from-png' },
  openGraph: {
    title: 'Remove Background from PNG - Transparent PNG Background Remover',
    description: 'Remove background from PNG online and get a transparent PNG background. The PNG background remover keeps the alpha channel, so the result stays a transparent PNG.',
    url: 'https://imagetoolss.com/remove-background-from-png',
  },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />

      {/* Hero: H1 + one short hint */}
      <section className="pt-12 pb-0 px-4 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Remove Background from PNG</h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload a PNG and get a transparent PNG background with the PNG background remover in seconds.
          </p>
        </div>
      </section>

      {/* Tool - first screen, directly uploadable */}
      <section id="remove-background-from-png-tool">
        <BackgroundRemoverEditor page="background-remover" />
      </section>

      {/* Why the result stays a transparent PNG */}
      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Why the result stays a transparent PNG</h2>
          <p className="text-muted-foreground mb-4">
            When you remove the background from a PNG, the tool writes the result as a PNG file with an alpha channel. The alpha channel stores transparency, so the removed background becomes fully transparent while the subject keeps its original colours.
          </p>
          <p className="text-muted-foreground">
            That is why the result is still a transparent PNG: the PNG format supports the alpha channel, and the tool keeps it intact. You can place the result on any background - white, coloured, or a web page - without a visible box around the subject. The output comes straight from the site's <Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4">background remover</Link>, so the cutout is ready to drop into your listing. To <Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4">open the background remover tool</Link>, upload your PNG and check the checkerboard before downloading.
          </p>
        </div>
      </section>

      {/* PNG that already has an alpha channel: what changes */}
      <section className="px-4 py-16 bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">PNG that already has an alpha channel: what changes</h2>
          <p className="text-muted-foreground mb-4">
            If your source PNG already has an alpha channel, the background remover preserves that transparency. Pixels that were already transparent stay transparent, and the background is removed from the remaining opaque pixels.
          </p>
          <p className="text-muted-foreground">
            The result is one clean transparent PNG where the original transparency and the new background removal are combined into a single alpha channel. Nothing about the existing transparency is lost.
          </p>
        </div>
      </section>

      {/* Fix the white or grey fringe on edges */}
      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Fix the white or grey fringe on edges</h2>
          <p className="text-muted-foreground mb-4">
            White or grey fringes appear when the original background colour is still visible on the edges of the subject. This usually happens with bright backgrounds or anti-aliased edges.
          </p>
          <p className="text-muted-foreground">
            Before downloading, check the result on the checkerboard. If you see a white or grey halo around the subject, clean the edges by shrinking the mask slightly or using an edge-defringe step. A clean transparent PNG shows the checkerboard right up to the subject edge, with no leftover colour.
          </p>
        </div>
      </section>

      {/* Check the result on a checkerboard before downloading */}
      <section className="px-4 py-16 bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Check the result on a checkerboard before downloading</h2>
          <p className="text-muted-foreground mb-4">
            The checkerboard pattern is the universal way to show transparency in a PNG. Before you download, look at the result on the checkerboard: if the background area shows the checkerboard, those pixels are transparent.
          </p>
          <p className="text-muted-foreground">
            If you see solid colour where the background used to be, the background was not fully removed. A clean cutout shows the checkerboard everywhere around the subject, with no leftover background colour and no white or grey fringe.
          </p>
        </div>
      </section>

      {/* Existing content: How to use, Why use, Use cases */}
      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl space-y-14">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How to use the PNG background remover</h2>
            <p className="text-lg text-muted-foreground">Remove or replace PNG image backgrounds online.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><span className="text-green-500">✓</span> Online tool</span>
            <span className="flex items-center gap-2"><span className="text-green-500">✓</span> Fast AI workflow</span>
            <span className="flex items-center gap-2"><span className="text-green-500">✓</span> No design skills needed</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {['Upload your image', 'Let AI remove the background', 'Download your result'].map((step, index) => (
              <div key={step} className="rounded-2xl border p-6 bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold mb-4">{index + 1}</div>
                <h3 className="font-bold text-lg">{step}</h3>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Why use the PNG background remover?</h2>
              <ul className="space-y-3">
                {['Automatic background removal', 'Transparent PNG output', 'Works for ecommerce, logos, portraits, and social images', 'Fast online workflow'].map((item) => (
                  <li key={item} className="flex gap-3"><span className="text-green-500">✓</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Best use cases</h2>
              <ul className="space-y-3">
                {['Product photos', 'Logo assets', 'Profile photos', 'Marketing images'].map((item) => (
                  <li key={item} className="flex gap-3"><span className="text-purple-500">•</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ - below the tool */}
      <section className="px-4 py-16 bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Frequently asked questions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border p-5 bg-gray-50">
                <h3 className="font-bold mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related tools (existing content) */}
      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold mb-4">Related tools</h2>
          <div className="flex flex-wrap gap-3">
            {relatedTools.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-full border px-4 py-2 text-sm hover:border-purple-400 hover:text-purple-600">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Back to tool */}
      <section className="px-4 py-16 bg-secondary/30">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Back to the background remover tool</h2>
          <p className="text-muted-foreground mb-6">
            Use the PNG background remover to upload an image, cut out the subject, and export a transparent PNG.
          </p>
          <Link
            href="#remove-background-from-png-tool"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            Back to the tool
          </Link>
          <p className="text-sm text-muted-foreground mt-4">
            Prefer the dedicated page?{' '}
            <Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4">
              Open the site&apos;s background remover
            </Link>
          </p>
        </div>
      </section>
    </Layout>
  )
}
