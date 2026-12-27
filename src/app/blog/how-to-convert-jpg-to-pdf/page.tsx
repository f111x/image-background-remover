import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: 'How to Convert JPG to PDF',
  description: 'Convert JPG images to PDF files online with page size, layout, and margin options.',
  alternates: { canonical: '/blog/how-to-convert-jpg-to-pdf' },
}

export default function Page() {
  return (
    <Layout>
      <article className="pt-32 pb-20 px-4 bg-white">
        <div className="container mx-auto max-w-3xl">
          <Link href="/blog" className="text-sm text-purple-600 hover:underline">ImageTools Blog</Link>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">How to Convert JPG to PDF</h1>
          <p className="text-xl text-muted-foreground mb-8">Convert JPG images to PDF files online with page size, layout, and margin options.</p>

          <section className="mb-12 space-y-4">
            <p className="text-lg">Yes — you can convert JPG to PDF in about 30 seconds, free and right in your browser. Upload one or more JPG files to our <Link href="/tools/image-to-pdf" className="text-purple-600 hover:underline">Image to PDF converter</Link>, pick the page size and margins you need, and download the finished PDF. No signup, no software to install, and nothing is uploaded to a server that keeps a copy.</p>
            <div className="flex flex-wrap gap-3">
              <Link href='/tools/image-to-pdf'><Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Convert JPG to PDF</Button></Link>
              <Link href="/jpg-to-pdf" className="rounded-full border px-5 py-2.5 text-sm text-purple-700 hover:bg-purple-50">JPG to PDF converter</Link>
            </div>
          </section>

          <section className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold">Conversion changes the container only: what JPG to PDF does and cannot do</h2>
            <p className="text-muted-foreground">A PDF is a container. The conversion places your existing JPG bitmap inside that container at the size you choose — it does not redraw, sharpen, re-encode, or add any detail the original photo did not already contain. The image stays a raster picture, not selectable text, and it keeps the resolution it arrived at.</p>
            <p className="text-muted-foreground">So the tool can merge several JPGs into one file, set the paper size, rotate a page, control margins, and keep your files in a chosen order. It cannot OCR handwriting into editable text, enlarge a 1600×1200 scan into print quality, or turn a photo into a smaller file than the same picture already is.</p>
            <p className="text-muted-foreground">Rule of thumb: if the JPG is already crisp at screen size, the PDF will look crisp. If the JPG is soft, blurry, or was heavily compressed in a chat app, the PDF will look exactly as soft. Fix the source image first, then convert.</p>

            <h2 className="text-2xl font-bold pt-6">Step-by-step: from images to a downloadable PDF</h2>
            <ol className="space-y-4">
              <li className="flex gap-3"><span className="text-purple-500 font-bold">1.</span><span>Upload one or more JPG images. Drag them onto the upload area or click to browse; select them in the order you want them to appear in the PDF.</span></li>
              <li className="flex gap-3"><span className="text-purple-500 font-bold">2.</span><span>Choose the page size (A4, Letter, or the image size itself), orientation, images per page, fit mode, and margins.</span></li>
              <li className="flex gap-3"><span className="text-purple-500 font-bold">3.</span><span>Reorder pages by dragging if the sequence is wrong, then generate the PDF and check the preview before downloading.</span></li>
              <li className="flex gap-3"><span className="text-purple-500 font-bold">4.</span><span>Download the PDF and send it. If a page looks wrong, fix that one image and regenerate rather than re-doing the whole batch.</span></li>
            </ol>
            <p className="text-muted-foreground">Tip: for a stack of receipts or product photos, upload them once in the final order — the tool preserves upload order, which saves you from hunting for the right page later.</p>

            <h2 className="text-2xl font-bold pt-6">Page size and margins in cm and inches: A4 and Letter</h2>
            <p className="text-muted-foreground">Two paper sizes cover almost every request. A4 is the default across Europe, Asia, and most of the world; Letter is the default in the United States and Canada.</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead><tr className="border-b"><th className="py-2 text-left">Size</th><th className="py-2 text-left">Portrait (cm)</th><th className="py-2 text-left">Portrait (in)</th><th className="py-2 text-left">Landscape (cm)</th><th className="py-2 text-left">Landscape (in)</th></tr></thead>
                <tbody>
                  <tr className="border-b"><td className="py-2">A4</td><td className="py-2">21.0 × 29.7</td><td className="py-2">8.27 × 11.69</td><td className="py-2">29.7 × 21.0</td><td className="py-2">11.69 × 8.27</td></tr>
                  <tr><td className="py-2">Letter</td><td className="py-2">21.6 × 27.9</td><td className="py-2">8.5 × 11.0</td><td className="py-2">27.9 × 21.6</td><td className="py-2">11.0 × 8.5</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground">Margins of 1 cm (0.39 in) are enough for a phone photo on a printer; use 2 cm (0.79 in) when a school or office form asks for a safe printable area; and use 0 cm only for full-bleed image posters, which most home printers cannot actually print edge to edge.</p>

            <h2 className="text-2xl font-bold pt-6">Worked example: three photos into one A4 PDF</h2>
            <p className="text-muted-foreground">Say you have three phone photos to hand to a client — receipt.jpg (2000×1500), photo2.jpg (1600×2400), and photo3.jpg (1920×1080). Upload them in that order, then use these settings:</p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm font-semibold mb-3">Editable settings</p>
              <pre className="text-sm overflow-x-auto"><code>{`{"page_size": "A4",
  "orientation": "portrait",
  "images_per_page": 1,
  "fit_mode": "fit_to_page",
  "margin_cm": 1.0}`}
</code></pre>
            </div>
            <p className="text-muted-foreground">That yields three A4 pages, each photo scaled to fit the 21.0 × 29.7 cm page with a 1 cm margin, and nothing cropped. Switch images_per_page to 4 and fit_mode to "grid" if you need a 1-page contact sheet instead — the first two photos share page one, the third sits alone on page two.</p>
            <p className="text-muted-foreground">For a document with a lot of white space around the subject, change fit_mode to "fit_width": the image fills the page width and the page grows in height so the top and bottom stay whole.</p>

            <h2 className="text-2xl font-bold pt-6">When the PDF won&#39;t open or an image looks cut off</h2>
            <p className="text-muted-foreground">An image that is cut off is almost always a fit setting, not a broken file. Choose fit_to_page instead of fill_page: fill stretches the image to the whole box and crops whatever does not fit. If the preview looks wrong but the download looks right, close the extra tab that some preview viewers open and reopen the file in a PDF reader.</p>
            <p className="text-muted-foreground">If the PDF will not open at all, the download was interrupted or the file is larger than the app you open it in allows. Re-download and try a different reader first. If it still fails, re-upload the same images without a fit override and regenerate. For an oversized file, split the set into two batches or export JPEGs at a lower quality before converting — merging first and shrinking after does not fix a source that is already too large.</p>
            <p className="text-muted-foreground">Last check: a JPG named .pdf, or a renamed screenshot, opens but has no real image layer. Convert from the original JPG instead of the renamed copy.</p>

            <h2 className="text-2xl font-bold pt-6">JPG to PDF on a phone without extra software</h2>
            <p className="text-muted-foreground">The same tool runs in the phone&#39;s browser, so you do not need to install anything. Open /tools/image-to-pdf from your mobile address bar, allow the file picker, and pick photos from the gallery; iOS 15+ and Android 9+ handle the rest. Keep orientation portrait for A4 documents, and check the preview on screen before you send it, because a landscape photo on a portrait page is where cropping surprises happen on small displays.</p>
            <p className="text-muted-foreground">If the file picker shows no files, allow storage or photos access in the browser permissions. If the download lands in a Files or Downloads folder you cannot find, look in the browser&#39;s download list rather than your photo gallery — a PDF is not a photo and will not appear there.</p>

            <h2 className="text-2xl font-bold pt-6">FAQ: order, resolution and file size</h2>
            <div className="space-y-5">
              <div>
                <p className="font-semibold">Can I change the order of the images?</p>
                <p className="text-muted-foreground">Yes. Reorder by dragging before you generate, and the PDF pages follow that order.</p>
              </div>
              <div>
                <p className="font-semibold">Will the PDF keep the original resolution?</p>
                <p className="text-muted-foreground">Yes. The JPG is placed at the size you choose and is not upscaled or re-sharpened, so on-screen quality matches the source image.</p>
              </div>
              <div>
                <p className="font-semibold">Why is my PDF so large?</p>
                <p className="text-muted-foreground">A PDF mostly weighs what its images weigh. Merging ten 4 MB photos gives roughly a 40 MB PDF. Export lighter JPEGs first if the recipient has a size limit.</p>
              </div>
              <div>
                <p className="font-semibold">Are JPG, PNG and WEBP all supported?</p>
                <p className="text-muted-foreground">Yes. The same converter accepts JPG, JPEG, PNG, WEBP and GIF, so mixed folders work in one file.</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold pt-6">Tips for better results</h2>
            <p className="text-muted-foreground">Use clear, high-resolution images with good lighting. Keep the main subject visible and avoid overly compressed files. For ecommerce images, check platform requirements before uploading final assets.</p>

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
