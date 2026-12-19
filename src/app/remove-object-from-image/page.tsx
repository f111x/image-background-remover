import type { Metadata } from "next"
import { Layout } from "@/components/layout"
import { LandingPage } from "@/components/seo/landing-page"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  { question: 'Can I remove watermarks online?', answer: 'Yes, but only from images you own or have permission to edit.' },
  { question: 'Can this remove text from an image?', answer: 'Yes. Mark the text area and let AI reconstruct the background.' },
  { question: 'What formats are supported?', answer: 'JPG, PNG, and WEBP are supported.' },
  { question: 'Is there a copyright warning?', answer: 'Yes. You should only edit images that you own or are allowed to modify.' },
]

export const metadata: Metadata = {
  title: 'Remove Object from Image Online',
  description: 'Remove unwanted objects from photos with AI inpainting.',
  alternates: { canonical: '/remove-object-from-image' },
  openGraph: {
    title: 'Remove Object from Image Online',
    description: 'Remove unwanted objects from photos with AI inpainting.',
    url: 'https://imagetoolss.com/remove-object-from-image',
  },
}

const howToSteps = [
  '打开物体移除工具，上传需要处理的照片，支持 JPG、PNG、WEBP。',
  '用画笔或选框圈住要去掉的物体：水印、Logo、时间戳、文字，或者闯入画面的路人和杂物。',
  '点击生成，AI 会读取物体周围的背景纹理并重建这块区域，也就是 AI 修补（inpainting）。',
  '对比处理前后的效果，如果边缘或纹理不够自然，可以重新圈选后再生成一次，直到满意再下载。',
]

const removableObjects = [
  '半透明或不透明的水印、品牌 Logo、站点名称',
  '拍摄时留下的时间戳、相机型号字样、水印文字',
  '闯入画面的路人、行人、车辆、动物',
  '桌面杂物、电线、衣架、垃圾桶等影响观感的物件',
  '产品图与展示图上的多余道具、遮挡物',
]

const beforeAfter = [
  { before: '半透明水印压在墙面纹理上', after: 'AI 按墙面颜色和光影重建，水印痕迹不再可见' },
  { before: '路人走过画面中央', after: '移除行人后地面纹理自然还原，没有明显涂抹感' },
  { before: '墙面贴着一个不相关的标志', after: '标志被替换为同色墙面，亮度与周围保持一致' },
  { before: '图片下方有时间戳数字', after: '数字区域被背景色填充，边缘过渡平滑' },
]

const bestUseCases = [
  '自己拍摄的素材、练习作品，或已获授权的图片去除水印',
  '电商产品图、展示图清理背景中的干扰物，让商品更突出',
  '社媒配图、封面图去掉多余的路人、贴纸与遮挡',
  '房产、装修、旅行照片清理电线、垃圾袋等影响画面整洁的元素',
  '给自己的作品加上防盗图标记后再导出（正向使用场景）',
]

const limits = [
  '物体面积过大，或与背景纹理几乎完全相同，重建结果可能带有涂抹感，建议小面积、多次生成。',
  '物体正好遮挡了人脸、文字或关键信息，被遮住的内容无法被真正还原。',
  '背景是密集的重复花纹（砖缝、栅栏、编织纹理），接缝处可能出现细微错位，需要再描一次。',
  '涉及他人肖像、商业水印、版权素材时，是否处理由你自行判断并承担责任。',
]

const pageFaqs = [
  { question: 'remove object from image 是否对所有物体都有效？', answer: '不保证。背景纹理越简单、物体边缘越清晰，结果越干净；复杂纹理和遮挡严重时会留下涂抹感，可以重新选区再生成。' },
  { question: '支持哪些图片格式？', answer: '支持 JPG、PNG、WEBP，处理在浏览器中完成。' },
  { question: 'remove object from photo 需要上传到服务器吗？', answer: '使用本站工具时，图片在浏览器内处理，不需要注册账号即可先试一次。' },
  { question: '能帮我去掉别人图片上的水印吗？', answer: '请只处理你自己拥有或获得授权的图片。不要移除他人版权素材的水印后用于商用。' },
]

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />
      <LandingPage title='Remove Object from Image Online' description='Remove unwanted objects from photos with AI inpainting.' ctaHref='/watermark-remover' ctaLabel='Open Watermark Remover' steps={['Upload your image', 'Mark the watermark or unwanted object', 'Generate a cleaned image']} benefits={['AI-powered inpainting', 'Remove watermarks, text, logos, and objects', 'Browser-based workflow', 'Useful for images you own or can edit']} useCases={['Cleaning draft images', 'Removing unwanted text', 'Fixing product or social images', 'Object cleanup']} faqs={faqs} disclaimer='Only remove watermarks from images you own or have permission to edit.' />

      <div className="container mx-auto max-w-3xl px-4 pb-16">
        <div className="mb-6 flex flex-col items-center gap-3 pt-2 text-center">
          <h2 className="text-2xl font-bold text-gray-900">如何从照片移除物体</h2>
          <a href="/watermark-remover" className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700">
            打开 Watermark Remover，开始 AI 修补
          </a>
        </div>

        <ol className="mb-12 space-y-3">
          {howToSteps.map((step, index) => (
            <li key={index} className="flex gap-3 text-gray-700">
              <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-purple-100 text-xs font-semibold text-purple-700">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <h2 className="mb-4 text-2xl font-bold text-gray-900">能移除哪些物体</h2>
        <ul className="mb-12 space-y-2">
          {removableObjects.map((item) => (
            <li key={item} className="flex gap-3 text-gray-700">
              <span className="text-purple-600">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mb-12 text-gray-600">
          整体属于 remove object from image 场景：只要能把要去掉的部分圈出来，AI 修补就会用周围像素推断缺失区域。物体边缘越清晰、背景越规律，结果越稳定。
        </p>

        <h2 className="mb-4 text-2xl font-bold text-gray-900">真实前后对比</h2>
        <div className="mb-12 space-y-4">
          {beforeAfter.map((item) => (
            <div key={item.before} className="rounded-xl border border-gray-200 p-4">
              <p className="text-sm font-semibold text-gray-900">处理前：{item.before}</p>
              <p className="mt-1 text-sm text-gray-700">处理后：{item.after}</p>
            </div>
          ))}
        </div>

        <h2 className="mb-4 text-2xl font-bold text-gray-900">最佳使用场景</h2>
        <ul className="mb-12 space-y-2">
          {bestUseCases.map((item) => (
            <li key={item} className="flex gap-3 text-gray-700">
              <span className="text-purple-600">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 text-2xl font-bold text-gray-900">什么情况无法干净移除</h2>
        <ul className="mb-12 space-y-2">
          {limits.map((item) => (
            <li key={item} className="flex gap-3 text-gray-700">
              <span className="text-amber-600">!</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="mb-4 text-2xl font-bold text-gray-900">常见问题</h2>
        <div className="mb-12 space-y-4">
          {pageFaqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-gray-200 p-4">
              <p className="font-semibold text-gray-900">{faq.question}</p>
              <p className="mt-1 text-sm text-gray-700">{faq.answer}</p>
            </div>
          ))}
        </div>

        <h2 className="mb-4 text-2xl font-bold text-gray-900">打开物体移除工具</h2>
        <p className="mb-4 text-gray-700">
          本站用 Watermark Remover 里的 AI 修补来做 remove object from photo：上传照片、圈出不想要的部分，剩下的交给算法重建。下面是完整流程。
        </p>
        <div className="rounded-xl bg-purple-50 p-6 text-center">
          <a href="/watermark-remover" className="inline-block rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-700">
            打开 Watermark Remover 做 AI 修补
          </a>
          <p className="mt-3 text-xs text-gray-500">只处理你拥有或获得授权的图片；移除他人版权水印请自行承担责任。</p>
        </div>
      </div>
    </Layout>
  )
}
