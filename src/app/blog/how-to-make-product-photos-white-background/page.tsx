import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { WhiteBackgroundExample } from "@/components/blog/white-background-example"

export const metadata: Metadata = {
  title: 'How to Make Product Photos White Background',
  description: 'Create clean product photos with white or transparent backgrounds for ecommerce listings.',
  alternates: { canonical: '/blog/how-to-make-product-photos-white-background' },
}

export default function Page() {
  return (
    <Layout>
      <article className="pt-32 pb-20 px-4 bg-white">
        <div className="container mx-auto max-w-3xl">
          <Link href="/blog" className="text-sm text-purple-600 hover:underline">ImageTools Blog</Link>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">How to Make Product Photos White Background</h1>
          <p className="text-xl text-muted-foreground mb-8">Create clean product photos with white or transparent backgrounds for ecommerce listings.</p>

          <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5 mb-8">
            <p className="font-semibold text-gray-900 mb-2">Quick answer</p>
            <p className="text-muted-foreground">
              To make product photo white background online, upload the image to the Background Remover,
              remove the original background, place the cutout on a pure white canvas, center it in a
              square frame, and export a high-resolution PNG or JPG. Start with the{' '}
              <Link href="/tools/background-remover" className="text-purple-600 underline">Background Remover</Link>
              {' '}or the{' '}
              <Link href="/product-photo-background-remover" className="text-purple-600 underline">Product Photo Background Remover</Link>.
            </p>
          </div>

          <Link href='/product-photo-background-remover'><Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Edit Product Photos</Button></Link>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Why use a white background for product photos</h2>
            <p className="text-muted-foreground">
              White background product photos put the item first. They remove visual noise, keep a catalogue
              consistent, and help shoppers compare products without distracting backgrounds. A clean white
              canvas is the standard for marketplace main images, storefront grids, ads, and printed or digital
              catalogues. It also gives you a neutral base for adding a soft shadow, a badge, or a lifestyle
              background later. Use white when the product itself is not white. If the item is white or very
              pale, use a light grey background or a subtle edge shadow so the product does not disappear into
              the canvas.
            </p>

            <h2 className="text-2xl font-bold pt-6">Step-by-step: remove the background, switch to white, and export</h2>
            <ol className="space-y-4">
              <li className="flex gap-3"><span className="text-purple-500 font-bold">1.</span><span>Upload your product photo. JPG, PNG, and WEBP files up to 10MB are supported.</span></li>
              <li className="flex gap-3"><span className="text-purple-500 font-bold">2.</span><span>Remove the background. The AI returns a transparent PNG cutout. Inspect handles, straps, hair, and thin edges before moving on.</span></li>
              <li className="flex gap-3"><span className="text-purple-500 font-bold">3.</span><span>Place the cutout on pure white (#FFFFFF). Leave out the original table shadow; a grey shadow becomes a smudge on white.</span></li>
              <li className="flex gap-3"><span className="text-purple-500 font-bold">4.</span><span>Center the product in a square frame and keep even white margins on every side.</span></li>
              <li className="flex gap-3"><span className="text-purple-500 font-bold">5.</span><span>Export at the size your platform recommends. Use PNG for sharp edges or a high-quality JPG for a smaller file.</span></li>
            </ol>

            <WhiteBackgroundExample />

            <h2 className="text-2xl font-bold pt-6">White vs transparent background: Shopify, Etsy, and Amazon</h2>
            <p className="text-muted-foreground">
              Use a white background for marketplace main images and ads. Shopify storefronts can display
              transparent PNGs, but white keeps product grids consistent across themes. Etsy main images should
              look clean and neutral; white is the safest choice. Amazon requires a pure white main image, so
              transparent cutouts belong in secondary images or design assets, not the main listing. Transparent
              is useful for logos, overlays, and your own site where you control the theme background.
            </p>

            <h2 className="text-2xl font-bold pt-6">Image sizes and background requirements by platform</h2>
            <p className="text-muted-foreground">
              Shopify recommends square product images around 2048 x 2048 px with a white or neutral background.
              Etsy recommends at least 2000 px on the shortest side, a 1:1 ratio, and a white or neutral main
              image. Amazon asks for 1600 px or more on the longest side, a pure white RGB 255,255,255 background,
              and the product filling most of the frame. Requirements change, so check each seller help page
              before a large upload. Export sRGB files and avoid text or logos on main images.
            </p>

            <h2 className="text-2xl font-bold pt-6">Common problems and fixes</h2>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              <li><span className="font-medium text-gray-900">Grey halo:</span> the cutout kept background color. Re-run removal or refine the edges.</li>
              <li><span className="font-medium text-gray-900">Leftover shadow:</span> remove it before adding white, then add a new soft shadow only if the platform allows one.</li>
              <li><span className="font-medium text-gray-900">Product too small:</span> crop closer and center the item in the square frame.</li>
              <li><span className="font-medium text-gray-900">White product disappearing:</span> use a light grey background or add a subtle edge shadow.</li>
              <li><span className="font-medium text-gray-900">Jagged edges:</span> start with a higher-resolution original and avoid heavy compression.</li>
              <li><span className="font-medium text-gray-900">File too large:</span> export a high-quality JPG or resize to the platform limit.</li>
            </ul>

            <h2 className="text-2xl font-bold pt-6">FAQ</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Can I make product photos white background for free?</h3>
                <p className="text-muted-foreground">You can try the tool online. Registered users receive 2 free credits, and each background-removal image uses 1 credit.</p>
              </div>
              <div>
                <h3 className="font-semibold">What formats are supported?</h3>
                <p className="text-muted-foreground">JPG, PNG, and WEBP files up to 10MB are supported.</p>
              </div>
              <div>
                <h3 className="font-semibold">Does the tool return a white background?</h3>
                <p className="text-muted-foreground">The Background Remover returns a transparent PNG. Place that cutout on white to create a white background product photo.</p>
              </div>
              <div>
                <h3 className="font-semibold">Can I process a batch of product photos?</h3>
                <p className="text-muted-foreground">The editor processes one image at a time, which makes it easy to check each listing before upload.</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold pt-6">Make white background product photos with Background Remover</h2>
            <p className="text-muted-foreground">
              Use the{' '}
              <Link href="/tools/background-remover" className="text-purple-600 underline">Background Remover</Link>
              {' '}to upload one product image, remove the background, and download the transparent PNG. Then place
              the cutout on a white canvas in the{' '}
              <Link href="/product-photo-background-remover" className="text-purple-600 underline">Product Photo Background Remover</Link>
              {' '}or your image editor, center the product, and export at the platform size. This workflow is ideal
              for Shopify, Etsy, and Amazon listings, and you can repeat it for each product. Open the Background
              Remover to start, then check the finished image against the size and background rules above.
            </p>

            <h2 className="text-2xl font-bold pt-6">Related ImageTools</h2>
            <div className="flex flex-wrap gap-3">
              <Link className="rounded-full border px-4 py-2 text-sm" href="/tools/background-remover">Background Remover</Link>
              <Link className="rounded-full border px-4 py-2 text-sm" href="/tools/watermark-remover">Watermark Remover</Link>
              <Link className="rounded-full border px-4 py-2 text-sm" href="/tools/ai-editor">AI Image Editor</Link>
              <Link className="rounded-full border px-4 py-2 text-sm" href="/tools/image-to-pdf">Image to PDF</Link>
            </div>
          </section>
        </div>
      </article>
    </Layout>
  )
}
