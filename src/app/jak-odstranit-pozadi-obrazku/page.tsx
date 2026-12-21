import type { Metadata } from "next"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { toolFaqSchema } from "@/components/seo/tool-content"

const faqs = [
  {
    question: "Co je odstranění pozadí obrázku?",
    answer: "Odstranění pozadí obrázku znamená, že AI nástroj rozpozná hlavní objekt a odstraní vše kolem něj. Výsledkem je obrázek s průhledným pozadím, který můžete vložit na jakýkoli podklad.",
  },
  {
    question: "Jaký formát má výsledný obrázek?",
    answer: "Výsledkem je vždy PNG s alfa kanálem (průhledností). Formát PNG podporuje průhlednost, takže pozadí zmizí a objekt zůstane ostrý.",
  },
  {
    question: "Je odstranění pozadí zdarma?",
    answer: "Ano. Nástroj na odstranění pozadí na tomto webu je zdarma a funguje přímo v prohlížeči. Stačí otevřít nástroj, nahrát obrázek a stáhnout průhledný PNG.",
  },
  {
    question: "Jaké formáty obrázků jsou podporovány?",
    answer: "Podporujeme JPG, PNG a WEBP. Pokud odstraníte pozadí z JPG, výsledek se automaticky uloží jako průhledný PNG.",
  },
  {
    question: "Mohu si obrázek upravit i jinak?",
    answer: "Ano, na webu najdete další nástroje – odstranění vodoznaku, AI editor, převod obrázků do PDF a další.",
  },
]

export const metadata: Metadata = {
  title: "Jak odstranit pozadí obrázku",
  description: "Zjistěte, jak odstranit pozadí obrázku online a získat průhledný PNG. Český návod krok za krokem, jak odstranit pozadí a uložit obrázek jako PNG.",
  alternates: { canonical: "/jak-odstranit-pozadi-obrazku" },
  openGraph: {
    title: "Jak odstranit pozadí obrázku",
    description: "Zjistěte, jak odstranit pozadí obrázku online a získat průhledný PNG. Český návod krok za krokem, jak odstranit pozadí a uložit obrázek jako PNG.",
    url: "https://imagetoolss.com/jak-odstranit-pozadi-obrazku",
    locale: "cs_CZ",
  },
}

export default function Page() {
  return (
    <Layout>
      <div lang="cs">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolFaqSchema(faqs)) }} />

        {/* Úvodní vysvětlující sekce */}
        <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto max-w-5xl text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Jak odstranit pozadí obrázku</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Odstraňte pozadí z obrázku online a získejte průhledný PNG. Náš český návod vám krok za krokem ukáže, jak na to.
            </p>
          </div>
        </section>

        {/* Co je odstranění pozadí */}
        <section className="px-4 py-16 bg-white">
          <div className="container mx-auto max-w-5xl space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Co je odstranění pozadí obrázku?</h2>
            <p className="text-lg text-muted-foreground">
              Odstranění pozadí obrázku je proces, při kterém AI rozpozná hlavní objekt (například osobu, zvíře nebo produkt) a odstraní vše za ním. Místo původního pozadí vznikne průhledná plocha.
            </p>
            <p className="text-lg text-muted-foreground">
              Výsledkem je vždy obrázek ve formátu PNG s alfa kanálem. Právě alfa kanál nese informaci o průhlednosti, takže obrázek můžete vložit na jakýkoli podklad – bílý, barevný i webovou stránku – bez viditelného rámečku.
            </p>
            <p className="text-lg text-muted-foreground">
              Pozadí můžete odstranit z fotek, log, produktových snímků nebo portrétů. Celý proces proběhne přímo v prohlížeči, bez instalace softwaru.
            </p>
          </div>
        </section>

        {/* Krok za krokem */}
        <section className="px-4 py-16 bg-secondary/30">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Jak odstranit pozadí obrázku krok za krokem</h2>
              <p className="text-lg text-muted-foreground">Postup je jednoduchý a zvládnete ho během několika sekund.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Nahrajte obrázek", text: "Otevřete nástroj na odstranění pozadí a vyberte obrázek ze zařízení nebo ho přetáhněte do pole." },
                { title: "AI odstraní pozadí", text: "Nástroj automaticky rozpozná objekt a odstraní pozadí. Během pár sekund uvidíte průhledný výsledek." },
                { title: "Stáhněte průhledný PNG", text: "Zkontrolujte výsledek na šachovnicovém vzoru a stáhněte si obrázek jako průhledný PNG." },
              ].map((step, index) => (
                <div key={step.title} className="rounded-2xl border p-6 bg-gray-50">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold mb-4">{index + 1}</div>
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/tools/background-remover" className="inline-flex items-center justify-center rounded-full bg-purple-600 px-8 py-3 font-semibold text-white hover:bg-purple-700">
                Otevřít nástroj na odstranění pozadí
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 py-16 bg-white">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Časté dotazy</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border p-5 bg-gray-50">
                  <h3 className="font-bold mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border p-6 bg-gray-50">
              <h3 className="font-bold mb-3">Užitečné odkazy</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/tools" className="rounded-full border px-4 py-2 text-sm hover:border-purple-400 hover:text-purple-600">
                  Všechny nástroje
                </Link>
                <Link href="/tools/background-remover" className="rounded-full border px-4 py-2 text-sm hover:border-purple-400 hover:text-purple-600">
                  Nástroj na odstranění pozadí
                </Link>
                <Link href="/remove-background-from-jpg" className="rounded-full border px-4 py-2 text-sm hover:border-purple-400 hover:text-purple-600">
                  Jak odstranit pozadí z JPG
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Závěrečná výzva */}
        <section className="px-4 py-16 bg-secondary/30">
          <div className="container mx-auto max-w-5xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Připraveni odstranit pozadí?</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Otevřete náš bezplatný nástroj na odstranění pozadí. Nahrajte obrázek, AI odstraní pozadí a vy si stáhnete průhledný PNG.
            </p>
            <Link href="/tools/background-remover" className="inline-flex items-center justify-center rounded-full bg-purple-600 px-10 py-4 text-lg font-semibold text-white hover:bg-purple-700">
              Otevřít nástroj na odstranění pozadí
            </Link>
            <p className="text-sm text-muted-foreground mt-6">
              Nebo si přečtěte{" "}
              <Link href="/remove-background-from-jpg" className="font-medium text-primary underline underline-offset-4">
                návod na odstranění pozadí z JPG
              </Link>{" "}
              a{" "}
              <Link href="/tools" className="font-medium text-primary underline underline-offset-4">
                všechny nástroje
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </Layout>
  )
}
