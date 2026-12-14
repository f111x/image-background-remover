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
  title: 'free ai image to editable pdf converter online',
  description: 'Use a free AI image to editable PDF converter online to convert images to editable PDF pages, merge JPG, PNG, and WEBP files, and download one PDF.',
  alternates: { canonical: '/tools/image-to-pdf' },
  openGraph: {
    title: 'free ai image to editable pdf converter online',
    description: 'Convert images to editable PDF pages, merge JPG, PNG, and WEBP files, choose a page layout, and download one PDF online.',
    url: 'https://imagetoolss.com/tools/image-to-pdf',
  },
  other: { 'article:modified_time': '2026-12-13' },
}

const sectionTitle = 'text-3xl md:text-4xl font-bold mb-5'
const paragraph = 'text-base md:text-lg text-muted-foreground leading-8'
const listItem = 'flex gap-3 leading-7'

export default function Page() {
  return (
    <Layout>
      <FunnelTracker page="tools/image-to-pdf" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />

      <section className="px-4 pt-16">
        <div className="container mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-4">Image to PDF guide</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">free ai image to editable pdf converter online</h1>
          <p className={paragraph}>
            This image to PDF converter turns JPG, PNG, and WEBP files into clean PDF pages. Choose the page size and images per page, generate the document, and download it. It is designed to convert images to editable PDF pages for later annotation or document work; it does not OCR words that were already baked into an image.
          </p>
          <div className="mt-8 rounded-2xl border bg-gray-50 p-6">
            <h2 className="text-2xl font-bold mb-4">首屏：上传图片 + PDF 版式设置（不解释，先能用）</h2>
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

      <ImageToPDFEditor page="image-to-pdf" />

      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl space-y-16">
          <div>
            <h2 className={sectionTitle}>把图片转成 PDF 的完整步骤（上传、排序、选版式、生成、下载）</h2>
            <ol className="mt-6 space-y-5">
              <li className={listItem}><span className="font-bold text-purple-600">1.</span><span>上传一张或多张 JPG、PNG 或 WEBP 图片。</span></li>
              <li className={listItem}><span className="font-bold text-purple-600">2.</span><span>按照编号检查图片顺序；图片会按上传顺序写入 PDF，不需要的图片可在生成前移除。</span></li>
              <li className={listItem}><span className="font-bold text-purple-600">3.</span><span>选择页面尺寸、方向、每页图片数量、图片填充方式和页边距。</span></li>
              <li className={listItem}><span className="font-bold text-purple-600">4.</span><span>点击 Generate PDF 生成文件。</span></li>
              <li className={listItem}><span className="font-bold text-purple-600">5.</span><span>下载 PDF，再使用 PDF 编辑器添加批注、签名或其他需要的内容。</span></li>
            </ol>
          </div>

          <div>
            <h2 className={sectionTitle}>合并多张图片为一个 PDF 的三种做法</h2>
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
            <h2 className={sectionTitle}>页面尺寸与版式怎么选：A4/Letter/Legal、每页几张、fit 与 fill 的差别</h2>
            <div className="rounded-2xl border p-6 space-y-4">
              <p className={paragraph}>
                <strong>A4</strong> 适合大多数国际文件，<strong>Letter</strong> 适合美国常用文件，<strong>Legal</strong> 适合更长、包含较多行文字的表格或记录。页面方向和每页图片数量会共同决定最终版式。
              </p>
              <ul className="space-y-3">
                <li className={listItem}><span className="text-purple-600">•</span><span>一图一页：细节最完整，适合合同、证件和产品特写。</span></li>
                <li className={listItem}><span className="text-purple-600">•</span><span>多图拼页：文件更紧凑，适合收据、订单和小图集合。</span></li>
                <li className={listItem}><span className="text-purple-600">•</span><span>Fit：显示完整图片并保留留白；Fill：铺满可用区域，但可能裁掉边缘。</span></li>
                <li className={listItem}><span className="text-purple-600">•</span><span>Center：保持图片比例并居中显示，页面周围可能留有空白。</span></li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className={sectionTitle}>结果为什么不能改字：可编辑与不可编辑 PDF 的区别，我们做的是哪一种</h2>
            <p className={`${paragraph} mb-6`}>
              “Editable PDF” can mean two different things: a PDF whose page is an image, or a PDF whose words are selectable and can be changed. This tool creates the first kind. The source picture remains embedded as an image, so you can place it on a page and later annotate the PDF, but you cannot directly change words inside the original picture.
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
            <h2 className={sectionTitle}>需要可编辑文字时的替代做法（先扫描/OCR 再排版）与何时用哪个工具</h2>
            <div className="rounded-2xl border p-6 space-y-4">
              <p className={paragraph}>
                当你需要修改正文、姓名、日期或表格字段时，不要只把扫描图放进 PDF。先用扫描工具获得清晰页面，再通过 OCR 生成文字，在文档编辑器中校对并排版，最后导出为 PDF。
              </p>
              <ul className="space-y-3">
                <li className={listItem}><span className="text-purple-600">•</span><span>只需要把图片合为一个 PDF：使用本站 Image to PDF 工具，保留原图并控制页面版式。</span></li>
                <li className={listItem}><span className="text-purple-600">•</span><span>需要修改图片中已有的文字：先扫描或 OCR，再使用文字处理或 PDF 排版工具。</span></li>
                <li className={listItem}><span className="text-purple-600">•</span><span>需要在下载后的 PDF 上签名、批注或添加表单：生成本站 PDF 后，再用专门的 PDF 编辑器完成。</span></li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className={sectionTitle}>真实场景：合同扫描件、发票收据、证件、产品目录</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">合同扫描件</h3>
                <p className="text-muted-foreground leading-7">按上传顺序合并页面，并选择一图一页以保留签字、印章和表格细节。</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">发票与收据</h3>
                <p className="text-muted-foreground leading-7">使用多图拼页减少文件页数；需要修改金额或抬头时，先 OCR 再排版。</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">证件与证书</h3>
                <p className="text-muted-foreground leading-7">用 Fit 保留证件完整边缘，选择标准页面尺寸以便打印和归档。</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="text-xl font-bold mb-3">产品目录</h3>
                <p className="text-muted-foreground leading-7">将产品照片统一到网格中，再按需要添加说明页或顺序清单。</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className={sectionTitle}>FAQ + 一句回到工具的收尾</h2>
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
