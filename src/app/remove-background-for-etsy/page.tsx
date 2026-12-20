import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [{ question: 'Can I remove backgrounds online?', answer: 'Yes. Upload an image and use ImageTools to remove the background online.' },{ question: 'Can I make the background transparent?', answer: 'Yes. The background remover is designed for transparent PNG-style output.' },{ question: 'What files are supported?', answer: 'JPG, PNG, and WEBP images are supported.' },{ question: 'Is this useful for ecommerce?', answer: 'Yes. It works well for product photos, online stores, and marketplace listings.' }]

export const metadata: Metadata = {
  title: 'Remove Background for Etsy Product Photos',
  description: 'Prepare Etsy listing images with clean, professional backgrounds.',
  alternates: { canonical: '/remove-background-for-etsy' },
  openGraph: { title: 'Remove Background for Etsy Product Photos', description: 'Prepare Etsy listing images with clean, professional backgrounds.', url: 'https://imagetoolss.com/remove-background-for-etsy' },
}

export default function Page() {
  return (
    <Layout>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage title='Remove Background for Etsy Product Photos' description='Prepare Etsy listing images with clean, professional backgrounds.' ctaHref='/tools/background-remover' ctaLabel='Upload Image' steps={['Upload your image', 'Let AI remove the background', 'Download your result']} benefits={['Automatic background removal', 'Transparent PNG output', 'Works for ecommerce, logos, portraits, and social images', 'Fast online workflow']} useCases={['Product photos', 'Logo assets', 'Profile photos', 'Marketing images']} faqs={faqs} />
      <section className='max-w-4xl mx-auto px-4 py-16 space-y-10'>
        <div>
          <h2 className='text-2xl font-semibold mb-2'>Etsy 主图对背景的要求</h2>
          <p className='text-muted-foreground'>Etsy listing photo background requirements usually call for a clean, distraction-free background so the product stands out. Understanding etsy product photo background guidelines helps you prepare images that look professional in search results and listings.</p>
        </div>
        <div>
          <h2 className='text-2xl font-semibold mb-2'>在浏览器内去掉商品背景</h2>
          <p className='text-muted-foreground'>With our <Link href='/tools/background-remover' className='underline'>background remover</Link>, you can remove background for etsy product pictures directly in the browser. No software installation is needed, and the process takes only a few seconds.</p>
        </div>
        <div>
          <h2 className='text-2xl font-semibold mb-2'>输出透明 PNG 还是白底 JPG</h2>
          <p className='text-muted-foreground'>After removal, you can download a transparent PNG or convert to a white background JPG. If your Etsy listing needs a white background, use our <Link href='/make-product-photo-white-background' className='underline'>make-product-photo-white-background</Link> tool to add a clean white backdrop.</p>
        </div>
        <div>
          <h2 className='text-2xl font-semibold mb-2'>上传前检查清单</h2>
          <p className='text-muted-foreground'>Check image resolution, lighting, and subject edges before uploading. A clear, well-lit photo with a simple background gives the best results.</p>
        </div>
        <div>
          <h2 className='text-2xl font-semibold mb-2'>哪些情况去不干净</h2>
          <p className='text-muted-foreground'>Complex edges, semi-transparent objects, or fine hair can be tricky for automatic background removal. In these cases, you may need manual touch-up or a retake with a more solid background.</p>
        </div>
        <div>
          <h2 className='text-2xl font-semibold mb-2'>常见问题</h2>
          <p className='text-muted-foreground'>Q: How do I remove background from etsy product picture? A: Upload your image to our background remover, let AI process it, and download the transparent PNG. Q: What is the best format for Etsy? A: Transparent PNG is great for composite images, while a white JPG is often preferred for main listing photos.</p>
        </div>
        <div className='pt-6 border-t'>
          <p className='text-muted-foreground'>本站的 <Link href='/tools/background-remover' className='underline'>去背景工具</Link> 可以在浏览器内去掉商品图背景并输出透明 PNG；如果需要白底，请使用 <Link href='/make-product-photo-white-background' className='underline'>白底产品图页</Link>。</p>
        </div>
      </section>
    </Layout>
  )
}
