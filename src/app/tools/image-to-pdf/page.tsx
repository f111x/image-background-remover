import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { ImageToPDFEditor } from "@/components/tools/image-to-pdf/editor"
import { toolFaqSchema } from "@/components/seo/tool-content"
import { FunnelTracker } from "@/components/analytics/funnel-tracker"

const faqs = [
  {
    question: 'Can this image to PDF converter make text editable?',
    answer: 'No. This tool places the original image on a PDF page, so words that were already part of the image remain part of the image. For editable text, scan or OCR the document first, then recreate or import the recognized text in a document editor before exporting a PDF.',
  },
  {
    question: 'Which image formats can I convert?',
    answer: 'The Image to PDF tool accepts JPG, PNG, and WEBP images, so you can use jpg png webp to pdf conversion in your browser.',
  },
  {
    question: 'How do I merge images into one PDF?',
    answer: 'Upload multiple images, check their numbered upload order, choose your page settings and images per page, select Generate PDF, and download the combined document. Merging multiple images requires signing in.',
  },
  {
    question: 'Should I choose fit or fill?',
    answer: 'Fit keeps the whole image visible and leaves space around it. Fill covers the available page area and may crop edges, so use it only when cropping will not remove important content.',
  },
  {
    question: 'Can I change the order of the images?',
    answer: 'The tool follows upload order. Check the numbered previews and remove an unwanted image before generating the PDF; there is no drag-to-reorder control.',
  },
  {
    question: 'What are the upload limits?',
    answer: 'Each image can be up to 10MB, and one document can contain up to 20 images. A single-image conversion does not require signing in.',
  },
]

export const metadata: Metadata = {
  title: 'Image to PDF Converter – Merge JPG, PNG, WEBP to PDF',
  description: 'Convert and merge JPG, PNG, and WEBP images into one PDF. Choose page size and layout, then download. Text stays as an image; OCR is a separate step.',
  alternates: { canonical: '/tools/image-to-pdf' },
  openGraph: {
    title: 'Image to PDF Converter – Merge JPG, PNG, WEBP to PDF',
    description: 'Convert and merge JPG, PNG, and WEBP images into one PDF. Choose page size and layout, then download. Text stays as an image; OCR is a separate step.',
    url: 'https://imagetoolss.com/tools/image-to-pdf',
  },
  other: { 'article:modified_time': '2026-12-13' },
}

const sectionTitle = 'text-3xl md:text-4xl font-bold mb-5'
const paragraph = 'text-base md:text-lg text-muted-foreground leading-8'

export default function Page() {
  return (
    <Layout>
      <FunnelTracker page="tools/image-to-pdf" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />

      <section className="px-4 pt-16">
        <div className="container mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4">Image to PDF guide</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Image to PDF Converter – Merge JPG, PNG, WEBP to PDF</h1>
          <p className={paragraph}>
            Convert JPG, PNG, and WEBP images into a single PDF in your browser. Upload one or more images, choose the page size and layout, then generate and download the PDF. Multiple images are merged into one PDF in the order you upload them. This tool does not perform OCR: any text inside your images stays as an image, and you can select or edit it only after a separate OCR step.
          </p>
          <div className="mt-8 rounded-2xl border bg-gray-50 p-6">
            <h2 className="text-2xl font-bold mb-4">上传图片并设置版式</h2>
            <p className={paragraph}>
              上传图片，选择 PDF 页面尺寸和每页图片数量，然后生成并下载 PDF。使用下方本站 Image to PDF 工具：上传图片、选页面尺寸与每页张数、生成并下载 PDF，单张免费，多张合并需登录。
            </p>
            <Link
              href="#editor"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-7 py-3 font-semibold text-white hover:opacity-90"
            >
              上传图片并设置 PDF 版式
            </Link>
          </div>
        </div>
      </section>

      <div className="[&_h1]:hidden">
        <ImageToPDFEditor page="image-to-pdf" />
      </div>

      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl space-y-16">
          <div>
            <h2 className={sectionTitle}>合并多图为一个 PDF 的三种做法</h2>
            <p className={`${paragraph} mb-6`}>
              无论采用哪一种方式，要 merge images into one pdf，最终文件都应保留你选择的页面顺序。
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">方法一：每页一张</h3>
                <p className="text-muted-foreground leading-7">每张图片独占一页，适合合同扫描件、证件和需要完整阅读尺寸的图片。</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">方法二：多图拼页</h3>
                <p className="text-muted-foreground leading-7">选择 2、4、6 或 9 张图片/页，将收据、清单等较小图片集中排版。</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">方法三：先统一尺寸</h3>
                <p className="text-muted-foreground leading-7">先把方向和比例调整一致，再合并成 PDF，页面会更整齐，也更方便打印。</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className={sectionTitle}>可编辑与不可编辑 PDF 的区别</h2>
            <p className={`${paragraph} mb-6`}>
              “可编辑 PDF”通常有两种含义：一种是页面本身是图片，另一种是文字可选择、可修改。本站工具生成的是第一种：原始图片嵌入页面，之后可以批注或签名，但图片里的文字不能直接改动。
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">本站工具生成的 PDF</h3>
                <p className="text-muted-foreground leading-7">图片保持原始视觉外观，放进统一页面后可进行批注、签名或页面管理，但原图中的文字不能直接改写。</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">真正可改字的 PDF</h3>
                <p className="text-muted-foreground leading-7">文字需要先被识别并重新排版，常见做法是 OCR 后在 Word、Writer 或其他文档编辑器中重建内容，再导出为 PDF。</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className={sectionTitle}>FAQ</h2>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border p-5 bg-gray-50">
                  <h3 className="font-bold mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground leading-6">{faq.answer}</p>
                </div>
              ))}
            </div>
            <p className={`${paragraph} mt-8 text-center font-semibold text-foreground`}>
              准备好后，使用本站 Image to PDF 工具上传图片、选择版式、生成并下载 PDF。
            </p>
            <div className="mt-5 text-center">
              <Link
                href="#editor"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-7 py-3 font-semibold text-white hover:opacity-90"
              >
                回到 Image to PDF 工具
              </Link>
            </div>
          </div>

          <div className="pt-4 text-center text-sm text-muted-foreground">
            <p>
              Need another image first? Return to <Link href="/" className="underline hover:text-purple-600">ImageTools home</Link> or use <Link href="/tools/background-remover" className="underline hover:text-purple-600">Background Remover</Link> before converting images to PDF.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
