"use client"

export function UseCases() {
  const useCases = [
    {
      title: "Ecommerce product images",
      description:
        "Remove a distracting background from a catalog photo, check the transparent edges, and download the PNG for your store listing.",
    },
    {
      title: "Marketplace listings",
      description:
        "Prepare transparent product cutouts for online marketplaces and sales channels, processing each photo separately.",
    },
    {
      title: "Brand and social assets",
      description:
        "Create transparent image cutouts for promotional graphics, social posts, and campaign materials.",
    },
  ]

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Background removal for real workflows
          </h2>
          <p className="text-muted-foreground text-lg">
            Process one image at a time, inspect the transparent result, and download a PNG
            for product photos, marketplace listings, and promotional assets.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase) => (
            <div key={useCase.title} className="bg-background rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-3">{useCase.title}</h3>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
