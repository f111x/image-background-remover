"use client"

import { useLanguage } from "@/lib/i18n"

const useCases = [
  {
    title: "Ecommerce product images",
    description: "Start with a JPG, PNG, or WEBP product photo from a catalogue, marketplace listing, or online store. The background remover returns a transparent PNG cutout that you can place on a clean storefront canvas, category page, comparison graphic, or campaign layout without the original room or studio background.",
  },
  {
    title: "ID photos and profile portraits",
    description: "Upload a front-facing portrait with a plain or distracting background. Create a transparent PNG cutout for a profile photo, passport or ID-photo workflow, staff directory, application profile, or video call tile, then place the person on the required neutral background in your design software.",
  },
  {
    title: "Social posts and campaign graphics",
    description: "Upload a portrait, logo, or product image and receive a transparent PNG that is ready to compose into a social post, presentation, poster, email banner, or landing page. This is useful when one subject needs to sit on several designed backgrounds rather than exporting each social asset separately from a design tool.",
  },
  {
    title: "Batch image-to-PDF documents",
    description: "Select JPG, PNG, WEBP, or GIF files for an Image to PDF workflow and combine them into one PDF. Choose page size, orientation, layout, fit mode, and margins, then generate a document for receipts, scanned pages, product catalogues, or a multi-image handout. The current converter accepts up to 20 images in one document.",
  },
]

export function UseCases() {
  const { t } = useLanguage()

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Practical workflows for images and documents</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Start with the file you have and end with an asset you can use: a transparent cutout for a design, or a configured PDF for documents and catalogues.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div key={index} className="bg-background rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-3">{useCase.title}</h3>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
