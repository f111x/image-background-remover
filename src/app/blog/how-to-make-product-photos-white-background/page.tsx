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

const platformRequirements = [
  {
    platform: 'Amazon',
    guidance:
      'Main images normally need a pure white background (RGB 255, 255, 255) with no props, text, or logos. The product should fill most of the frame, and images are commonly uploaded at 1000 px or larger on the longest side, with 2000 px recommended for zoom.',
  },
  {
    platform: 'Shopify',
    guidance:
      'Square images work best in collection grids. Export around 2000 × 2000 px so product pages and zoom views stay sharp. A white background is optional, but using one keeps the grid consistent across a catalogue.',
  },
  {
    platform: 'Etsy',
    guidance:
      'Etsy recommends large images, commonly 2000 px on the shortest side. Choose a square or 4:3 frame based on the current listing layout, and check how the thumbnail crops before publishing.',
  },
  {
    platform: 'Ads and social',
    guidance:
      'Export a square version for feeds and a 4:5 or 16:9 version for placements that crop. Keep the product centered in every crop so the item stays visible.',
  },
]

const faqs = [
  {
    question: 'Can I make a product photo white background for free?',
    answer:
      'You can start with the online Background Remover, check the result, and use credits for higher-value processing. See the tool page for current limits and formats.',
  },
  {
    question: 'Should I export PNG or JPG?',
    answer:
      'PNG keeps the cleanest edges and supports transparency. JPG is smaller and fine once the background is solid white. Check which formats the marketplace accepts before uploading.',
  },
  {
    question: 'Do I need to remove the original shadow?',
    answer:
      'Usually yes. A table shadow turns into a grey smudge on white. Remove it, and add a soft shadow only if the platform allows one.',
  },
  {
    question: 'Can I use the same white background photo on every platform?',
    answer:
      'Start from one high-resolution master, then export platform-specific crops and sizes instead of uploading the same file everywhere.',
  },
]

export default function Page() {
  return (
    <Layout>
      <article className="pt-32 pb-20 px-4 bg-white">
        <div className="container mx-auto max-w-3xl">
          <Link href="/blog" className="text-sm text-purple-600 hover:underline">ImageTools Blog</Link>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">How to Make Product Photos White Background</h1>
          <p className="text-xl text-muted-foreground mb-8">Create clean product photos with white or transparent backgrounds for ecommerce listings.</p>

          <div className="mb-8 space-y-4">
            <p className="text-lg text-gray-800">
              The quickest way to make a product photo white background is to remove the original backdrop with AI,
              drop the cutout onto a pure #FFFFFF canvas, center the item in a square frame, and export a sharp
              file at the size your marketplace asks for. You do not need a studio or Photoshop: upload one JPG,
              PNG, or WEBP image, review the edges, and download the finished asset.
            </p>
            <p className="text-muted-foreground">
              This guide walks through the whole workflow, explains when a white background beats a transparent
              one on Shopify, Etsy, and Amazon, and shows how to fix common mistakes. Use the editable example
              below to plan each step before editing the real file.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/tools/background-remover">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Open Background Remover</Button>
            </Link>
            <Link href="/product-photo-background-remover">
              <Button variant="outline">Edit Product Photos</Button>
            </Link>
          </div>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Why white background product photos matter</h2>
            <p className="text-muted-foreground">
              A white background makes the product the only thing a shopper sees. In search results and
              collection grids, thumbnails are small, so a clean white canvas keeps the item readable and lets
              buyers compare shape, colour, and size without distraction. White background product photos also
              look consistent across a catalogue, which builds trust and makes a storefront feel curated rather
              than improvised.
            </p>
            <p className="text-muted-foreground">
              Use a white background for marketplace main images, ads, comparison graphics, and any listing
              where the product must stand out from competing cards. Choose it when the product has clear edges
              and you want a neutral, professional look. Busy lifestyle shots still have a place in secondary
              images, where context helps sell the product, but the first image usually works harder on white.
            </p>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Step-by-step: remove the background, switch to white, and export</h2>
            <p className="text-muted-foreground">
              The workflow has three moves. Work on a copy of the original file and keep the largest source
              image you have, because detail lost before editing cannot be recovered later.
            </p>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="text-purple-500 font-bold">1.</span>
                <span>
                  <strong>Remove the background.</strong> Upload the product photo to the Background Remover
                  and let AI separate the item from the table, wall, or floor. Check handles, straps, thin legs,
                  and transparent parts; if an edge looks rough, re-upload a sharper source rather than painting
                  over it.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-500 font-bold">2.</span>
                <span>
                  <strong>Switch to white.</strong> Place the cutout on a solid #FFFFFF background. Keep the
                  product centered and leave even margins on all sides. If the platform allows a shadow, add a
                  very soft one; otherwise keep the canvas clean so the item does not look like it is floating.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-500 font-bold">3.</span>
                <span>
                  <strong>Export at platform size.</strong> Save as PNG for the cleanest edges or JPG for a
                  smaller file, then confirm the pixel dimensions, colour profile, and file size against the
                  marketplace rules. Zoom to 100% and check the cutout edge before uploading.
                </span>
              </li>
            </ol>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Editable example: plan the edit before you export</h2>
            <p className="text-muted-foreground">
              The example below shows how an input description becomes a checked output. Describe the photo you
              already have, tick the steps you want, and watch the preview and result summary update. Use it
              to decide which steps your platform needs before you export the real file.
            </p>
            <WhiteBackgroundExample />
            <p className="text-muted-foreground">
              The default checklist matches a typical marketplace main image: remove the background, fill it
              with #FFFFFF, center the product in a square frame, and export a high-resolution PNG. Untick a
              step to see what you would lose. Leaving out the white fill gives you a transparent cutout for
              banners; skipping the square crop is fine for a wide lifestyle placement but can look uneven in a
              collection grid. The three mistakes listed in the example are the ones that most often cause a
              rejected or weak listing: a leftover shadow that turns grey, an export that is too small, and
              mixing transparent and white backgrounds across platforms.
            </p>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">White background vs transparent background: Shopify, Etsy, and Amazon</h2>
            <p className="text-muted-foreground">
              Transparent PNGs are useful when you will place the product on banners, coloured sections, or
              your own page design. White backgrounds are safer for marketplace main images, where a
              transparent file may be rejected or shown against an unpredictable colour.
            </p>
            <p className="text-muted-foreground">
              On Shopify, transparent cutouts work well for theme sections and hero banners, while white or
              light neutral squares keep collection grids tidy. Product images should usually be square and
              large enough to zoom. On Etsy, the first listing image should be a clear product shot; white or
              very light backgrounds help the item read in search results, and transparent files are best
              reserved for shop banners and about sections. On Amazon, main images normally require a pure
              white background with no props, text, or logos, so use a solid #FFFFFF canvas rather than
              transparency. Secondary images can show lifestyle scenes.
            </p>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Platform image sizes and background requirements</h2>
            <p className="text-muted-foreground">
              Requirements change, so confirm the current help page before a bulk upload. The list below
              reflects common guidance for product photo white background online workflows.
            </p>
            <ul className="space-y-4">
              {platformRequirements.map((item) => (
                <li key={item.platform} className="rounded-lg border p-4">
                  <p className="font-semibold">{item.platform}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.guidance}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Common problems and how to fix them</h2>
            <ul className="list-disc space-y-3 pl-5 text-muted-foreground">
              <li>
                <strong>Grey halo or leftover shadow:</strong> the cutout still includes part of the original
                backdrop. Re-run background removal on a sharper photo, or crop closer before uploading.
              </li>
              <li>
                <strong>Jagged edges on hair, straps, or glass:</strong> compression and motion blur make
                edges hard to read. Use the highest-quality source and inspect at 100% before export.
              </li>
              <li>
                <strong>Product looks small or off-centre:</strong> crop to a square, center the item, and keep
                equal white margins on every side.
              </li>
              <li>
                <strong>File rejected by the marketplace:</strong> check dimensions, background colour, and
                file size. A pure white RGB value and the required pixel size solve most rejections.
              </li>
            </ul>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">FAQ</h2>
            <div className="space-y-4">
              {faqs.map((item) => (
                <div key={item.question} className="rounded-lg border p-4">
                  <h3 className="font-semibold">{item.question}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Make white background product photos with Background Remover</h2>
            <p className="text-muted-foreground">
              Open the{' '}
              <Link className="text-purple-600 hover:underline" href="/tools/background-remover">
                Background Remover
              </Link>
              , upload a JPG, PNG, or WEBP product photo, remove the original background, and place the cutout
              on a pure white canvas. Center the item, check the edges at 100%, and export a file that matches
              the dimensions and background rules of Shopify, Etsy, Amazon, or your ad placement.
            </p>
            <p className="text-muted-foreground">
              The tool processes one image at a time, so for a catalogue repeat the workflow product by
              product: upload, remove, review, export, reset. If you prefer a product-photo-focused starting
              point, the{' '}
              <Link className="text-purple-600 hover:underline" href="/product-photo-background-remover">
                product photo background remover
              </Link>{' '}
              page follows the same steps. For listings that still carry text or logos, the{' '}
              <Link className="text-purple-600 hover:underline" href="/tools/watermark-remover">
                Watermark Remover
              </Link>{' '}
              can clean those up first.
            </p>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Related ImageTools</h2>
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
