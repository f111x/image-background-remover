import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [{ question: 'Can I remove backgrounds online?', answer: 'Yes. Upload an image and use ImageTools to remove the background online.' },{ question: 'Can I make the background transparent?', answer: 'Yes. The background remover is designed for transparent PNG-style output.' },{ question: 'What files are supported?', answer: 'JPG, PNG, and WEBP images are supported.' },{ question: 'Is this useful for ecommerce?', answer: 'Yes. It works well for product photos, online stores, and marketplace listings.' }]

export const metadata: Metadata = {
  title: 'Product Photo Background Remover',
  description: 'Remove backgrounds from product photos for ecommerce listings, ads, and catalogs.',
  alternates: { canonical: '/product-photo-background-remover' },
  openGraph: { title: 'Product Photo Background Remover', description: 'Remove backgrounds from product photos for ecommerce listings, ads, and catalogs.', url: 'https://imagetoolss.com/product-photo-background-remover' },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage title='Product Photo Background Remover' description='Remove backgrounds from product photos for ecommerce listings, ads, and catalogs.' ctaHref='/tools/background-remover' ctaLabel='Upload Image' steps={['Upload your image', 'Let AI remove the background', 'Download your result']} benefits={['Automatic background removal', 'Transparent PNG output', 'Works for ecommerce, logos, portraits, and social images', 'Fast online workflow']} useCases={['Product photos', 'Logo assets', 'Profile photos', 'Marketing images']} faqs={faqs} />
      <section className='container mx-auto max-w-5xl px-4 py-8 space-y-6'>
        <p className='text-muted-foreground'>
          Use our <Link href='/tools/background-remover' className='text-blue-600 hover:underline'>background remover tool</Link> to strip backgrounds from product photos automatically in seconds.
        </p>
        <p className='text-muted-foreground'>
          Looking for a fast cleanup? Try the <Link href='/tools/background-remover' className='text-blue-600 hover:underline'>background remover</Link> for transparent PNG output on ecommerce images. You can <Link href='/tools/background-remover' className='text-blue-600 hover:underline'>open the background remover tool</Link> and drop a product photo in.
        </p>
      </section>
    </Layout>
  )
}
