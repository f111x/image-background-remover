import type { Metadata } from "next"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"
import { BackgroundRemoverEditor } from "@/components/tools/background-remover/editor"
import { FunnelTracker } from "@/components/analytics/funnel-tracker"

const faqs = [{ question: 'Can I remove backgrounds online?', answer: 'Yes. Upload an image and use ImageTools to remove the background online.' },{ question: 'Can I make the background transparent?', answer: 'Yes. The background remover is designed for transparent PNG-style output.' },{ question: 'What files are supported?', answer: 'JPG, PNG, and WEBP images are supported.' },{ question: 'Is this useful for ecommerce?', answer: 'Yes. It works well for product photos, online stores, and marketplace listings.' }]

export const metadata: Metadata = {
  title: 'Remove Background from Image Online',
  description: 'Remove image backgrounds automatically and download clean transparent results in seconds.',
  alternates: { canonical: '/remove-background' },
  openGraph: { title: 'Remove Background from Image Online', description: 'Remove image backgrounds automatically and download clean transparent results in seconds.', url: 'https://imagetoolss.com/remove-background' },
}

export default function Page() {
  return (
    <Layout>
      <FunnelTracker page="remove-background" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage title='Remove image background online' description='Remove image backgrounds automatically and download clean transparent results in seconds.' ctaHref='#remove-background-tool' ctaLabel='Upload Image' steps={['Upload your image', 'Let AI remove the background', 'Download your result']} benefits={['Automatic background removal', 'Transparent PNG output', 'Built for ecommerce product images, ID photos, and repeated batch workflows', 'Fast online workflow']} useCases={['Ecommerce product photos with clean, consistent backgrounds', 'Passport and ID photo preparation with a plain background', 'Batch processing for catalogs, listings, and large image sets', 'Logo assets, profile photos, and marketing images']} faqs={faqs} />
      <section id="remove-background-tool">
        <BackgroundRemoverEditor page="background-remover" />
        <div className="container mx-auto max-w-5xl px-4 pb-10 text-center">
          <p className="text-muted-foreground">
            Need to collect images in one document? Use our{' '}
            <a
              href="/tools/image-to-pdf"
              className="font-medium text-primary underline underline-offset-4"
            >
              free image to PDF converter
            </a>{' '}
            to merge JPG, PNG, or WEBP images into an editable PDF. For a dedicated workflow, try our{' '}
            <a
              href="/tools/background-remover"
              className="font-medium text-primary underline underline-offset-4"
            >
              background remover
            </a>{' '}
            tool. For step-by-step editing guidance, see our{' '}
            <a
              href="/blog/how-to-remove-watermark-from-image"
              className="font-medium text-primary underline underline-offset-4"
            >
              how to remove watermark from photo
            </a>{' '}
            guide. For JPG-specific guidance, see our{' '}
            <a
              href="/remove-background-from-jpg"
              className="font-medium text-primary underline underline-offset-4"
            >
              remove background from jpg
            </a>{' '}
            guide.
          </p>
        </div>
      </section>
      <section className="px-4 py-16 bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">Online background remover vs. other methods</h2>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-10">Choose the workflow that fits your image volume, editing precision, and need for speed.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <article className="rounded-2xl border bg-background p-6">
              <h3 className="text-xl font-bold mb-3">ImageTools online remover</h3>
              <p className="text-muted-foreground mb-4">Best for ecommerce listings, ID photo preparation, and processing a batch of images in one consistent workflow. Upload from your browser, remove the background, and download a transparent result without installing desktop software.</p>
              <ul className="space-y-2 text-sm">
                <li>✓ Fast for regular product and profile images</li>
                <li>✓ Consistent browser-based workflow</li>
                <li>✓ Suitable for repeated batch processing</li>
              </ul>
            </article>
            <article className="rounded-2xl border bg-background p-6">
              <h3 className="text-xl font-bold mb-3">Manual editing</h3>
              <p className="text-muted-foreground mb-4">Best for complex edges, hair, or artwork where fine control matters more than speed. Manual selection and masking take more time per image, making them less practical for large ecommerce catalogs.</p>
              <ul className="space-y-2 text-sm">
                <li>✓ Maximum control over detailed edges</li>
                <li>✓ Flexible layer-by-layer adjustments</li>
                <li>− Time-consuming for batches</li>
              </ul>
            </article>
            <article className="rounded-2xl border bg-background p-6">
              <h3 className="text-xl font-bold mb-3">Other online tools</h3>
              <p className="text-muted-foreground mb-4">Useful when you need extra editing features, but many focus on general editing rather than a focused remove-background workflow. Compare output quality, batch limits, and download requirements before choosing.</p>
              <ul className="space-y-2 text-sm">
                <li>✓ Broad editing feature sets</li>
                <li>✓ Alternative pricing and output options</li>
                <li>− May require extra steps for transparent backgrounds</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  )
}
