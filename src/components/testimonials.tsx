"use client"

import { useLanguage } from "@/lib/i18n"

const useCases = [
  {
    title: "Product listings",
    description: "Create a clean cutout for a product photo, marketplace listing, or catalog image.",
  },
  {
    title: "Profile photos",
    description: "Replace a distracting background with a transparent image that can be placed on any design.",
  },
  {
    title: "Social and marketing images",
    description: "Prepare a portrait, logo, or campaign visual for a post, presentation, or landing page.",
  },
]

export function UseCases() {
  const { t } = useLanguage()

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What you can make with a clean cutout</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            These are practical image workflows, not customer endorsements or guaranteed results.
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
