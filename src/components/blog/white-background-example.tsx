'use client'

import * as React from 'react'

type ExampleStep = {
  id: string
  label: string
  hint: string
  result: string
}

const STEPS: ExampleStep[] = [
  {
    id: 'remove-background',
    label: 'Remove the original background',
    hint: 'Cuts the product out of the table, wall or shadows in the original shot.',
    result: 'background removed',
  },
  {
    id: 'white-background',
    label: 'Fill the background with pure white (#FFFFFF)',
    hint: 'Marketplaces such as Amazon, Shopify and Etsy expect a solid white canvas.',
    result: 'solid #FFFFFF background',
  },
  {
    id: 'square-crop',
    label: 'Center the product in a square frame',
    hint: 'Keeps the item centered with equal white margins on every side.',
    result: '1:1 square frame',
  },
  {
    id: 'high-res-export',
    label: 'Export a 2000 × 2000 px PNG',
    hint: 'Sharp enough for zoom and thumbnails, and under most upload limits.',
    result: '2000 × 2000 px PNG',
  },
]

const DEFAULT_DESCRIPTION =
  'Handmade ceramic mug, 350 ml, matte white glaze, shot on a wooden table with soft shadows.'

const COMMON_MISTAKES = [
  {
    title: 'Leaving the original shadow',
    body: 'A table shadow turns into a grey smudge on white. Remove it and let the tool add a soft shadow only if the platform allows one.',
  },
  {
    title: 'Exporting too small',
    body: 'Thumbnails stay sharp at 2000 px, while an 800 px crop looks soft when the marketplace zooms in.',
  },
  {
    title: 'Mixing white and transparent',
    body: 'Transparent PNGs are fine on your own site, but Amazon and Etsy main images need a solid white background.',
  },
]

const CHECKERBOARD =
  'conic-gradient(#e5e7eb 25%, #ffffff 0 50%, #e5e7eb 0 75%, #ffffff 0)'

export function WhiteBackgroundExample() {
  const [description, setDescription] = React.useState(DEFAULT_DESCRIPTION)
  const [selected, setSelected] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    for (const step of STEPS) {
      initial[step.id] = true
    }
    return initial
  })

  const toggleStep = (id: string) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const applied = STEPS.filter((step) => selected[step.id])
  const skipped = STEPS.filter((step) => !selected[step.id])
  const whiteBackground = Boolean(selected['white-background'])
  const squareFrame = Boolean(selected['square-crop'])
  const trimmedDescription = description.trim()

  const summary =
    applied.length === 0
      ? 'No steps ticked yet — tick a step to build the output.'
      : `Output: ${applied.map((step) => step.result).join(', ')}.`

  return (
    <section
      aria-labelledby="white-background-example-title"
      className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h3
        id="white-background-example-title"
        className="text-xl font-bold text-gray-900 sm:text-2xl"
      >
        Editable example: from a raw photo to a white background
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        Describe the product photo you already have, tick the steps you want, and watch the output
        update. Nothing here is uploaded — this is a planning aid for your own product images.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label
              htmlFor="white-background-example-input"
              className="text-sm font-semibold text-gray-900"
            >
              1. Describe your input photo
            </label>
            <textarea
              id="white-background-example-input"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-shadow placeholder:text-gray-400 focus-visible:border-purple-500 focus-visible:ring-2 focus-visible:ring-purple-500/40"
              placeholder="e.g. Leather wallet on a grey desk, shot from above"
            />
            <p className="mt-1 text-xs text-gray-500">
              Keep the product and its material visible in the description so the cutout keeps
              handles, straps and edges clean.
            </p>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-gray-900">
              2. Tick the steps to apply
            </legend>
            <ul className="mt-3 space-y-3">
              {STEPS.map((step) => (
                <li key={step.id}>
                  <label
                    htmlFor={`white-background-example-${step.id}`}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-3 transition-colors hover:border-purple-300"
                  >
                    <input
                      id={`white-background-example-${step.id}`}
                      type="checkbox"
                      checked={Boolean(selected[step.id])}
                      onChange={() => toggleStep(step.id)}
                      className="mt-0.5 size-4 shrink-0 accent-purple-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40"
                    />
                    <span className="space-y-1">
                      <span className="block text-sm font-medium text-gray-900">
                        {step.label}
                      </span>
                      <span className="block text-xs text-gray-600">{step.hint}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        </div>

        <div className="space-y-5">
          <div>
            <h4 className="text-sm font-semibold text-gray-900">3. Output preview</h4>
            <div
              role="img"
              aria-label={
                whiteBackground
                  ? 'Preview of the product centered on a pure white background'
                  : 'Preview of the product on a transparent background'
              }
              className="mt-2 flex items-center justify-center overflow-hidden rounded-lg border border-gray-200"
              style={{
                aspectRatio: squareFrame ? '1 / 1' : '4 / 3',
                backgroundImage: whiteBackground ? undefined : CHECKERBOARD,
                backgroundSize: '16px 16px',
              }}
            >
              <div
                aria-hidden="true"
                className="flex h-1/2 w-2/3 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-center text-[11px] leading-snug text-gray-500"
              >
                <span className="line-clamp-2">{trimmedDescription || 'Your product'}</span>
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              {whiteBackground
                ? 'Preview shows a pure white canvas with the product centered.'
                : 'Preview shows transparency so you can compare it with a white background.'}
            </p>
          </div>

          <div className="rounded-lg border border-purple-200 bg-purple-50 p-4">
            <p className="text-sm font-semibold text-gray-900">4. Result</p>
            <p role="status" aria-live="polite" className="mt-1 text-sm text-gray-700">
              {summary}
            </p>
            <p className="mt-2 text-xs text-gray-600">
              Source photo:{' '}
              {trimmedDescription || 'No description yet — type what the photo shows.'}
            </p>
            {skipped.length > 0 ? (
              <div className="mt-3">
                <p className="text-xs font-semibold text-gray-900">Left out on purpose</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-gray-600">
                  {skipped.map((step) => (
                    <li key={step.id}>{step.label}</li>
                  ))}
                </ul>
                <p className="mt-1 text-xs text-gray-600">
                  Check the platform requirements before you export without these steps.
                </p>
              </div>
            ) : (
              <p className="mt-3 text-xs text-gray-600">
                All four steps are ticked, which matches the usual marketplace main-image recipe:
                pure white background, centered square frame and a high-resolution PNG.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {COMMON_MISTAKES.map((item) => (
          <div key={item.title} className="rounded-lg border border-gray-200 p-4">
            <p className="text-sm font-semibold text-gray-900">{item.title}</p>
            <p className="mt-1 text-xs text-gray-600">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhiteBackgroundExample
