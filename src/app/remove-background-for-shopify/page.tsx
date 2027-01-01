import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [{ question: 'Can I remove backgrounds online?', answer: 'Yes. Upload an image and use ImageTools to remove the background online.' },{ question: 'Can I make the background transparent?', answer: 'Yes. The background remover is designed for transparent PNG-style output.' },{ question: 'What files are supported?', answer: 'JPG, PNG, and WEBP images are supported.' },{ question: 'Is this useful for ecommerce?', answer: 'Yes. It works well for product photos, online stores, and marketplace listings.' }]

export const metadata: Metadata = {
  title: 'Remove Background for Shopify Product Photos',
  description: 'Create clean Shopify product photos with transparent or white backgrounds.',
  alternates: { canonical: '/remove-background-for-shopify' },
  openGraph: { title: 'Remove Background for Shopify Product Photos', description: 'Create clean Shopify product photos with transparent or white backgrounds.', url: 'https://imagetoolss.com/remove-background-for-shopify' },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage title='Remove Background for Shopify Product Photos' description='Create clean Shopify product photos with transparent or white backgrounds.' ctaHref='/tools/background-remover' ctaLabel='Upload Image' steps={['Upload your image', 'Let AI remove the background', 'Download your result']} benefits={['Automatic background removal', 'Transparent PNG output', 'Works for ecommerce, logos, portraits, and social images', 'Fast online workflow']} useCases={['Product photos', 'Logo assets', 'Profile photos', 'Marketing images']} faqs={faqs} />

      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl space-y-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Shopify product photo background guide</h2>
            <p className="text-lg text-muted-foreground">
              Upload the product image, remove the background in the browser, then check the cutout before adding it to your Shopify product photo. The <Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4 hover:text-purple-900">background remover</Link> keeps the subject and drops everything behind it in one step. You can <Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4">open the background remover tool</Link> here and start with a single product photo.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
