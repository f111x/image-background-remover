import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  {
    question: "What background does Amazon require for a main product image?",
    answer: "Amazon main product images should use a pure white background with no logos, text, borders, props, or additional objects. The product should fill most of the frame, commonly around 85% of the image, while staying fully visible and unobstructed. Check the current category rules before publishing.",
  },
  {
    question: "How do I remove background for Amazon product photos?",
    answer: "Upload the original product photo to the background-removal tool, remove the existing background, inspect the result, and export a PNG. Place the product on a pure white canvas, then check that it fills most of the frame and that the edges are clean.",
  },
  {
    question: "Should I upload a white-background or transparent-background image?",
    answer: "A white-background image is usually the safest ready-to-upload format for an Amazon main image. A transparent PNG is useful when your workflow or design tool needs an isolated product and you can place it on a compliant white canvas afterward.",
  },
  {
    question: "How should I prepare apparel, shoes and hats, and 3C products?",
    answer: "For apparel, preserve thin sleeves, collars, and fabric edges. For shoes and hats, check laces, perforations, soles, and curved edges. For 3C products, keep cables, ports, transparent parts, and reflective surfaces intact.",
  },
  {
    question: "What should I check after removing the background?",
    answer: "Inspect fine details, semi-transparent materials, product color, edge halos, leftover background fragments, and the shadow. If a natural grounding shadow is required by the category, keep it subtle and make sure it does not change the product appearance.",
  },
  {
    question: "Can I use a transparent PNG directly on Amazon?",
    answer: "For a main image, export or composite the product onto a pure white background rather than relying on transparency. Transparent output is best kept as the source asset for creating the final compliant image.",
  },
]

export const metadata: Metadata = {
  title: "Remove Background for Amazon Product Images",
  description: "Remove background for Amazon product photos, create a pure white background Amazon product image, and prepare clean apparel, shoe, hat, and 3C listings.",
  alternates: { canonical: "/remove-background-for-amazon" },
  openGraph: {
    title: "Remove Background for Amazon Product Images",
    description: "Prepare Amazon-ready product photos with a pure white background and clean extracted edges.",
    url: "https://imagetoolss.com/remove-background-for-amazon",
  },
}

export default function Page() {
  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />

      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Remove Background for Amazon Product Images</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Remove background for Amazon product photos, then prepare a clean white background Amazon product image for your listing. Upload an item photo, remove the backdrop, inspect the edges, and export the result for your final layout.
          </p>
          <Link href="/tools/background-remover">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8">
              Upload Product Image<ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Upload your product image</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Remove the background in one click</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Export a white or transparent image</span>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-5xl space-y-14">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How to prepare an Amazon-ready product image</h2>
            <p className="text-lg text-muted-foreground">Start with a sharp, well-lit source photo. Upload it to the site’s <Link href="/tools/background-remover" className="font-medium text-primary underline underline-offset-4 hover:text-purple-900">background remover</Link>, remove the backdrop in one click, and inspect the isolated product. The final image must also meet the Amazon product photo requirements for the listing and category.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "1. Upload the product photo", text: "Choose a clear source image that shows the complete item. Use an even background when possible so the extraction has a clear boundary." },
              { title: "2. Remove the background", text: "Use the site’s background-removal tool to isolate the product. Compare the result against the original before exporting it." },
              { title: "3. Build the final listing image", text: "Place the cutout on a pure white canvas, center the item, and confirm it fills most of the frame without cropping or obstruction." },
            ].map((step) => (
              <div key={step.title} className="rounded-2xl border p-6 bg-gray-50">
                <h3 className="font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Amazon product photo requirements to check</h2>
            <div className="rounded-2xl border p-6 bg-gray-50 space-y-4">
              <p>For a compliant main image, use a pure white background with no text, logo, border, watermark, or additional props. The product should fill about 85% of the frame—a common Amazon product image requirement—so it remains prominent while the complete item stays visible. Center the item and make sure no part is cropped.</p>
              <p>Amazon requirements can vary by marketplace and category, and some categories have additional rules. Treat these as preparation guidance and verify the current policy for the product category before uploading.</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Category-specific extraction tips</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl border p-6">
                <h3 className="font-bold text-lg mb-3">Apparel</h3>
                <p className="text-sm text-muted-foreground">Check thin sleeves, collars, ties, lace, and fabric edges. Keep natural folds visible and avoid smoothing the garment shape during extraction.</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="font-bold text-lg mb-3">Shoes and hats</h3>
                <p className="text-sm text-muted-foreground">Inspect laces, eyelets, perforations, soles, inner edges, and curved silhouettes. Use a sharp source image so small holes are not mistaken for background.</p>
              </div>
              <div className="rounded-2xl border p-6">
                <h3 className="font-bold text-lg mb-3">3C products</h3>
                <p className="text-sm text-muted-foreground">Keep cables, ports, narrow stems, transparent panels, and reflective surfaces intact. Check that dark parts have not blended into the original background.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">White background or transparent output?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border p-6 bg-gray-50">
                <h3 className="font-bold text-lg mb-3">White-background image</h3>
                <p className="text-sm text-muted-foreground">Best for a final Amazon main image because the background is already visible as pure white. Verify the canvas color, product scale, and absence of extra objects before upload.</p>
              </div>
              <div className="rounded-2xl border p-6 bg-gray-50">
                <h3 className="font-bold text-lg mb-3">Transparent PNG</h3>
                <p className="text-sm text-muted-foreground">Best as a reusable source cutout for design, mockups, and multiple listings. Composite it onto pure white for the main image if transparency is not required in the final file.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Edge and shadow quality checklist</h2>
            <ul className="grid md:grid-cols-2 gap-3">
              {[
                "Zoom to 100% and inspect every edge for halos, jagged cuts, or missing detail.",
                "Compare color, texture, labels, and reflections with the original photo.",
                "Check thin and semi-transparent areas such as hair, lace, mesh, cables, and glass.",
                "Look for leftover background fragments in gaps, holes, and under the product.",
                "Keep any grounding shadow subtle and natural; remove color casts and harsh edges.",
                "Confirm the product is fully visible, centered, and occupies most of the white canvas.",
              ].map((item) => (
                <li key={item} className="rounded-xl border p-4 flex gap-3 text-sm">
                  <span className="text-green-500">✓</span><span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border p-5 bg-gray-50">
                  <h3 className="font-bold mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-purple-200 bg-purple-50 p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Ready to prepare your Amazon product photo?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">Upload the product image, remove its background, and export a clean cutout for a white-background Amazon product image.</p>
            <Link href="/tools/background-remover" className="inline-flex items-center font-semibold text-purple-700 hover:text-purple-900">
              Open the background remover<ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
