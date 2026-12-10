import type { Metadata } from "next"
import { Layout } from "@/components/layout"
import { ImageToPDFEditor } from "@/components/tools/image-to-pdf/editor"
import { ToolContent, toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [{ question: 'Is Image to PDF free?', answer: 'Yes, this converter is designed as a free tool.' },{ question: 'Can I convert JPG to PDF?', answer: 'Yes, JPG, PNG, WEBP, and GIF files are supported.' },{ question: 'Can I customize the PDF layout?', answer: 'Yes, choose page size, orientation, images per page, fit mode, and margins.' },{ question: 'How are credits counted?', answer: 'Image-to-PDF conversion uses 1 credit per image for signed-in processing. Processing stops with a prompt when your credits run out.' }]

export const metadata: Metadata = {
  title: 'free ai image to editable pdf converter online',
  description: 'free ai image to editable pdf converter online: turn JPG, PNG, WEBP, and GIF images into editable PDF documents online for free, with customizable page size, orientation, layout, and margins.',
  alternates: { canonical: '/tools/image-to-pdf' },
  openGraph: { title: 'free ai image to editable pdf converter online', description: 'free ai image to editable pdf converter online: turn JPG, PNG, WEBP, and GIF images into editable PDF documents online for free, with customizable page size, orientation, layout, and margins.', url: 'https://imagetoolss.com/tools/image-to-pdf' },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <section className="px-4 pt-16 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">free ai image to editable pdf converter online</h1>
        </div>
      </section>
      <ImageToPDFEditor />
      <ToolContent
        title='How to convert images to PDF'
        description='Free AI image to editable PDF converter online means you can turn JPG, PNG, WEBP, or GIF images into an editable PDF without installing software. Upload one or more images, choose page size, orientation, images per page, fit mode, and margins, then generate and download your PDF for free in seconds.'
        steps={['Upload one or more images', 'Choose PDF size and layout', 'Generate and download your PDF']}
        benefits={['Free image to PDF conversion', 'Supports common image formats', 'Custom page size, orientation, layout, and margins', '1 credit per image for signed-in processing']}
        useCases={['Documents and receipts', 'School or office files', 'Product catalogs', 'Combining multiple images into one PDF']}
        faqs={faqs}
      />
    </Layout>
  )
}
