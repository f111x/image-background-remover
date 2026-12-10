"use client"

const useCases = [
  {
    title: "Ecommerce product images",
    description: "Start with a JPG, PNG, or WEBP product photo from a catalogue or marketplace listing. Create a transparent PNG cutout, then place it on a clean storefront canvas, category page, comparison graphic, or campaign layout.",
  },
  {
    title: "ID photos and profile portraits",
    description: "Upload a front-facing portrait with a plain or distracting background. Create a transparent PNG cutout for a profile photo, passport or ID-photo workflow, staff directory, application profile, or video-call tile, then compose it on the required background.",
  },
  {
    title: "Social posts and campaign graphics",
    description: "Upload a portrait, logo, or product image and receive a transparent PNG that can be composed into a social post, presentation, poster, email banner, or landing page without exporting every social asset separately.",
  },
  {
    title: "Batch image-to-PDF documents",
    description: "Select JPG, PNG, WEBP, or GIF files for an Image to PDF workflow and combine them into one document. Choose page size, orientation, layout, fit mode, and margins, then generate a PDF for receipts, scanned pages, product catalogues, or a multi-image handout.",
  },
]

export function UseCases() {

  return (
    <section className="py-20 px-4">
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
