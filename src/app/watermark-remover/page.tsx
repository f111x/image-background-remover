import type { Metadata } from "next"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  { question: "How many images can I remove for free?", answer: "Visitors can try 1 image, and signing in gives you 2 credits for watermark removal." },
  { question: "What happens when my free credits run out?", answer: "Processing stops with an insufficient-credits message until you upgrade your plan or wait for your free credits to reset." },
  { question: "Can I use the free version commercially?", answer: "No. Free use is for personal use only; commercial use requires an appropriate paid plan." },
  { question: "What image sizes and formats are supported?", answer: "Upload JPG, PNG, or WEBP images up to 5000×5000 pixels." },
  { question: "Can I remove watermarks online?", answer: "Yes, but only from images you own or have permission to edit." },
  { question: "Can this remove text from an image?", answer: "Yes. Mark the text area and let AI reconstruct the background." },
]

export const metadata: Metadata = {
  title: 'AI Watermark Remover Online',
  description: 'Remove watermarks, text, logos, and unwanted objects from images you own or can edit.',
  alternates: { canonical: '/watermark-remover' },
  openGraph: { title: 'AI Watermark Remover Online', description: 'Remove watermarks, text, logos, and unwanted objects from images you own or can edit.', url: 'https://imagetoolss.com/watermark-remover' },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage title='AI Watermark Remover Online' description='Remove watermarks, text, logos, and unwanted objects from images you own or can edit.' ctaHref='/tools/watermark-remover' ctaLabel='Open Watermark Remover' steps={['Upload your image', 'Mark the watermark or unwanted object', 'Generate a cleaned image']} benefits={['AI-powered inpainting', 'Remove watermarks, text, logos, and objects', 'Browser-based workflow', 'Useful for images you own or can edit']} useCases={['Cleaning draft images', 'Removing unwanted text', 'Fixing product or social images', 'Object cleanup']} faqs={faqs} disclaimer='Only remove watermarks from images you own or have permission to edit.' />
      <section className="py-12 px-4 border-t bg-background">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Credits and size limits</h2>
          <p className="text-muted-foreground">
            Visitors can try 1 image, and signing in gives you 2 credits for watermark removal. When your free credits run out, processing stops with an insufficient-credits message until you upgrade your plan or wait for your free credits to reset. Free use is for personal use only. Upload JPG, PNG, or WEBP images up to 5000×5000 pixels.
          </p>
          <p className="text-muted-foreground mt-4">
            Ready to edit? Open{' '}
            <a href="/tools/watermark-remover" className="font-medium text-primary hover:underline">
              the Watermark Remover tool
            </a>{' '}
            to upload and process an image.
          </p>
        </div>
      </section>
    </Layout>
  )
}
