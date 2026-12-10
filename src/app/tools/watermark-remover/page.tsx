import type { Metadata } from "next"
import { Layout } from "@/components/layout"
import { WatermarkRemoverEditor } from "@/components/tools/watermark-remover/editor"
import { ToolContent, toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  { question: "How many images can I remove for free?", answer: "Visitors can try 1 image, and signing in gives you 2 credits for watermark removal." },
  { question: "What happens when my free credits run out?", answer: "Processing stops with an insufficient-credits message until you upgrade your plan or wait for your free credits to reset." },
  { question: "Can I use the free version commercially?", answer: "No. Free use is for personal use only; commercial use requires an appropriate paid plan." },
  { question: "What image sizes and formats are supported?", answer: "Upload JPG, PNG, or WEBP images up to 5000×5000 pixels." },
  { question: "Can I remove any watermark?", answer: "Only remove watermarks from images you own or have permission to edit." },
  { question: "Can it remove text from images?", answer: "Yes, paint over text or logos and the AI will try to reconstruct the area." },
]

export const metadata: Metadata = {
  title: 'AI Watermark Remover Online',
  description: 'Remove watermarks, text, logos, and unwanted objects from images with AI-powered inpainting.',
  alternates: { canonical: '/tools/watermark-remover' },
  openGraph: { title: 'AI Watermark Remover Online', description: 'Remove watermarks, text, logos, and unwanted objects from images with AI-powered inpainting.', url: 'https://imagetoolss.com/tools/watermark-remover' },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <WatermarkRemoverEditor />
      <section className="py-12 px-4 border-t bg-background">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Credits and size limits</h2>
          <p className="text-muted-foreground">
            Visitors can try 1 image, and signing in gives you 2 credits for watermark removal. When your free credits run out, processing stops with an insufficient-credits message until you upgrade your plan or wait for your free credits to reset. Free use is for personal use only. Upload JPG, PNG, or WEBP images up to 5000×5000 pixels.
          </p>
          <p className="text-muted-foreground mt-4">
            Prefer a simpler workflow? Open{' '}
            <a href="/watermark-remover" className="font-medium text-primary hover:underline">
              the Watermark Remover guide
            </a>{' '}
            for more details.
          </p>
        </div>
      </section>
      <ToolContent
        title='How to remove watermarks from images'
        description='Remove watermarks, text, logos, and unwanted objects from images with AI-powered inpainting.'
        steps={['Upload your image', 'Paint over the unwanted area', 'Generate a cleaned image']}
        benefits={['AI-powered inpainting', 'Remove text, logos, stamps, and unwanted objects', 'Natural-looking cleanup results', 'Simple browser-based workflow']}
        useCases={['Cleaning images you own', 'Removing unwanted text from drafts', 'Fixing ecommerce and social images', 'Object cleanup for design assets']}
        faqs={faqs}
        disclaimer='Only remove watermarks from images you own or have permission to edit.'
      />
    </Layout>
  )
}
