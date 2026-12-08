import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { ImageToPDFEditor } from "@/components/tools/image-to-pdf/editor"
import { ToolContent, toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  { question: 'Is Image to PDF free?', answer: 'Yes. You can convert one JPG, PNG, or WEBP image to a PDF without paying or using credits. Merging multiple images is available after signing in.' },
  { question: 'Can I edit text in the generated PDF?', answer: 'The image itself is placed on a PDF page, so its original text is not converted into editable PDF text. You can edit or annotate the PDF with a separate PDF editor after downloading it.' },
  { question: 'How do I control the page order?', answer: 'Images are added to the PDF in upload order. Review the numbered previews and remove an unwanted image before generating the PDF; there is no drag-to-reorder control in this tool.' },
  { question: 'What is the file size limit?', answer: 'Each uploaded image can be up to 10MB. You can upload up to 20 images, and a single-image conversion does not require signing in.' },
]

export const metadata: Metadata = {
  title: 'free ai image to editable pdf converter online',
  description: 'Convert JPG, PNG, and WEBP images to an editable PDF online with a free single-image allowance. Merge multiple images, choose the page layout, and download your PDF.',
  alternates: { canonical: '/tools/image-to-pdf' },
  openGraph: { title: 'free ai image to editable pdf converter online', description: 'Convert JPG, PNG, and WEBP images to an editable PDF online with a free single-image allowance. Merge multiple images, choose the page layout, and download your PDF.', url: 'https://imagetoolss.com/tools/image-to-pdf' },
  other: { 'article:modified_time': '2026-12-08' },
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
        title='How to convert images to PDF and merge multiple images'
        description='Use this free AI image to editable PDF converter online to turn JPG, PNG, and WEBP files into PDF pages. The tool supports A4, Letter, and Legal sizes, portrait or landscape pages, one to nine images per page, adjustable margins, and fit options that show the whole image or fill the page.'
        steps={[
          'Upload one or more JPG, PNG, or WEBP images, then check the numbered previews in upload order.',
          'Choose the PDF page size, orientation, images per page, image fit, and margin. Sign in when merging more than one image.',
          'Generate the PDF and download it, then open it in a PDF editor if you need to add annotations or editable text.',
        ]}
        benefits={[
          'A single image can be converted without signing in or using credits.',
          'JPG, PNG, and WEBP inputs are supported, with each image limited to 10MB and up to 20 images per document.',
          'Build one PDF with A4, Letter, or Legal pages, portrait or landscape orientation, and one to nine images per page.',
          'Choose fit or fill placement and margins to keep the full image visible or fill the available page area.',
        ]}
        useCases={[
          'Contracts: combine scanned contract pages into one PDF for easier review and sharing.',
          'Invoices and receipts: place invoice or receipt images into consistently sized pages.',
          'IDs and certificates: collect identity documents or certificates into a single PDF file.',
          'Product catalogs: combine product photos and descriptions into one document for a catalog or order reference.',
        ]}
        faqs={faqs}
        related={[
          { label: 'ImageTools home', href: '/' },
          { label: 'Background Remover', href: '/tools/background-remover' },
        ]}
        disclaimer='Image pages are embedded into the PDF as images; use a dedicated PDF editor if you need to change the original text or add form fields.'
      />
      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-5xl text-center text-sm text-muted-foreground">
          <p>
            Need another image first? Return to <Link href="/" className="underline hover:text-purple-600">ImageTools home</Link> or use <Link href="/tools/background-remover" className="underline hover:text-purple-600">Background Remover</Link> before converting images to PDF.
          </p>
        </div>
      </section>
    </Layout>
  )
}
