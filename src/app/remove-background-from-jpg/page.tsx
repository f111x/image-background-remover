import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  { question: 'Can I remove backgrounds online?', answer: 'Yes. Upload an image and use ImageTools to remove the background online.' },
  { question: 'Can I make the background transparent?', answer: 'Yes. The background remover is designed for transparent PNG-style output.' },
  { question: 'What files are supported?', answer: 'JPG, PNG, and WEBP images are supported.' },
  { question: 'Is this useful for ecommerce?', answer: 'Yes. It works well for product photos, online stores, and marketplace listings.' },
  { question: 'Can I remove white background from JPG?', answer: 'Yes. The jpg background remover can remove white backgrounds from JPG images and export a transparent PNG.' },
]

export const metadata: Metadata = {
  title: 'Remove Background from JPG',
  description: 'Remove JPG image backgrounds online with AI. The jpg background remover handles photos, logos, and product images - remove jpg background and get a transparent PNG.',
  alternates: { canonical: '/remove-background-from-jpg' },
  openGraph: {
    title: 'Remove Background from JPG',
    description: 'Remove JPG image backgrounds online with AI. The jpg background remover handles photos, logos, and product images - remove jpg background and get a transparent PNG.',
    url: 'https://imagetoolss.com/remove-background-from-jpg',
  },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage
        title='Remove Background from JPG'
        description='Remove JPG image backgrounds online with AI.'
        ctaHref='/tools/background-remover'
        ctaLabel='Upload Image'
        steps={['Upload your image', 'Let AI remove the background', 'Download your result']}
        benefits={['Automatic background removal', 'Transparent PNG output', 'Works for ecommerce, logos, portraits, and social images', 'Fast online workflow']}
        useCases={['Product photos', 'Logo assets', 'Profile photos', 'Marketing images']}
        faqs={faqs}
      />

      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl space-y-14">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">JPG 背景移除指南</h2>
            <p className="text-lg text-muted-foreground">
              了解如何移除 JPG 背景、为什么输出是透明 PNG，以及在浏览器里免费完成背景移除的步骤。
            </p>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold mb-3">为什么移除 JPG 背景后得到的是透明 PNG</h3>
              <p className="text-muted-foreground">
                JPG 格式本身不支持透明通道。当你移除 JPG 的背景后，透明区域无法保存在 JPG 文件中，因此系统会自动导出为透明 PNG。这是移除背景后得到透明 PNG 的根本原因：PNG 支持 alpha 透明通道，而 JPG 不支持。
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3">JPG 没有透明通道：这决定了输出格式</h3>
              <p className="text-muted-foreground">
                JPG 没有透明通道（alpha channel），所以背景移除工具必须将结果输出为 PNG 才能保留透明背景。无论你上传的是 JPG、JPEG 还是其他格式，只要移除背景，下载的文件都是透明 PNG。这也是为什么 remove background from jpeg 和 remove jpg background 最终都会生成 PNG 文件。
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3">在浏览器里免费完成，图片不上传</h3>
              <p className="text-muted-foreground">
                整个过程在浏览器里即可完成：<Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4">background remover</Link> 支持上传 JPG 图片，AI 自动移除背景，然后下载透明 PNG。图片仅用于本次处理，不会被长期保存，也不需要安装任何软件。这个 jpg background remover 适合快速处理单张图片，无论是产品照片、头像还是社交媒体图片。
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3">适合移除背景的 JPG 类型</h3>
              <p className="text-muted-foreground">
                适合移除背景的 JPG 类型包括：电商产品照片（如白底商品图）、logo 素材、个人头像、社交媒体营销图，以及需要透明背景的任何 JPG 图片。对于有清晰主体边缘的图片，AI 移除背景的效果通常更好。
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3">常见问题补充：会损失质量吗</h3>
              <p className="text-muted-foreground">
                移除背景后输出为透明 PNG，不会像反复保存 JPG 那样累积压缩损失。PNG 是无损格式，因此透明背景的最终文件在质量上是有保障的。无论你是要 remove white background from jpg，还是移除其他颜色的背景，工具都会输出干净、透明的 PNG 结果。
              </p>
            </div>
          </div>

          <div className="rounded-2xl border p-8 bg-gray-50 text-center">
            <h2 className="text-2xl font-bold mb-4">背景移除工具</h2>
            <p className="text-muted-foreground mb-6">上传图片、AI 移除背景、下载透明 PNG</p>
            <Link href="/tools/background-remover" className="inline-flex items-center justify-center rounded-full bg-purple-600 px-8 py-3 font-semibold text-white hover:bg-purple-700">
              打开背景移除工具
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
