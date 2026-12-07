"use client"

import { useState } from "react"
import Link from "next/link"
import { Layout } from "@/components/layout"
import { Check, CreditCard, Zap, RefreshCw, Shield, ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { PayPalCheckout } from "@/components/paypal/PayPalButtons"
import { SubscriptionPayPal } from "@/components/paypal/SubscriptionPayPal"
import { useSupabaseUser } from "@/hooks/use-supabase-user"

const plans = [
  {
    billing: "Free",
    name: "Free",
    price: "$0",
    period: "",
    credits: 2,
    features: [
      "2 free credits for logged-in users",
      "1 image uses 1 credit",
      "Processing stops when credits run out",
      "Log in or purchase more credits to continue",
      "Visitors can try one image without registering",
    ],
    popular: false,
    action: "Log in to use free credits",
  },
  {
    billing: "Monthly",
    name: "Basic Monthly",
    price: "$5",
    period: "/month",
    credits: 75,
    features: [
      "75 credits per month",
      "Credits refresh monthly",
      "Unused credits roll over",
      "High quality downloads",
      "No watermark for logged-in processing",
      "Email support",
    ],
    popular: false,
    action: "Subscribe monthly",
  },
  {
    billing: "Monthly",
    name: "Pro Monthly",
    price: "$15",
    period: "/month",
    credits: 300,
    features: [
      "300 credits per month",
      "Credits refresh monthly",
      "Unused credits roll over",
      "Priority processing",
      "Highest quality downloads",
      "Best for ecommerce sellers and creators",
    ],
    popular: true,
    action: "Subscribe monthly",
  },
  {
    billing: "Annual",
    name: "Basic Annual",
    price: "$48",
    period: "/year",
    credits: 900,
    features: [
      "900 credits per year",
      "Save 20% compared with monthly",
      "Unused credits roll over",
      "High quality downloads",
      "No watermark for logged-in processing",
      "Email support",
    ],
    popular: false,
    action: "Subscribe annually",
  },
  {
    billing: "Annual",
    name: "Pro Annual",
    price: "$144",
    period: "/year",
    credits: 3600,
    features: [
      "3,600 credits per year",
      "Save 20% compared with monthly",
      "Unused credits roll over",
      "Priority processing",
      "Highest quality downloads",
      "Best for ecommerce sellers and creators",
    ],
    popular: true,
    action: "Subscribe annually",
  },
]

export default function PricingPage() {
  const { t } = useLanguage()
  const { user } = useSupabaseUser()
  const [subscribing, setSubscribing] = useState<string | null>(null)

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        <div className="text-center mb-16 pt-16 px-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-600 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            {t("pricing_subtitle")}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("pricing_title")}</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">{t("pricing_subtitle")}</p>
          <p className="mt-5 text-sm text-gray-500">
            Need a transparent cutout first? <Link href="/background-remover" className="font-semibold text-purple-600 underline underline-offset-4">Try the background remover</Link>
          </p>
        </div>

        <div className="mb-20 px-6">
          <div className="flex items-center justify-center gap-3 mb-8">
            <CreditCard className="w-5 h-5 text-gray-400" />
            <h2 className="text-2xl font-bold">Free, Monthly, and Annual Plans</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div key={`${plan.billing}-${plan.name}`} className={`relative bg-white rounded-2xl p-8 shadow-md border transition-all hover:shadow-lg ${plan.popular ? "border-purple-500 shadow-purple-500/10" : "border-gray-200 hover:border-purple-300"}`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold px-4 py-1 rounded-full shadow-lg">{t("most_popular")}</div>}
                <div className="text-center mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-purple-600 mb-2">{plan.billing}</p>
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                </div>
                <div className="text-center mb-6">
                  <span className="text-5xl font-bold">{plan.price}</span><span className="text-gray-400">{plan.period}</span>
                  <div className="mt-2"><span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full"><Zap className="w-3 h-3" />{plan.credits.toLocaleString()} {plan.billing === "Free" ? "free credits" : plan.billing === "Monthly" ? "credits/month" : "credits/year"}</span></div>
                  {plan.billing === "Annual" && <p className="text-xs font-semibold text-green-600 mt-2">Save 20% compared with monthly</p>}
                  {plan.billing === "Monthly" && <p className="text-xs text-gray-400 mt-2">Auto-renews monthly</p>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" /><span className="text-gray-600">{feature}</span></li>)}
                </ul>
                {plan.billing === "Free" ? (
                  <a href="/login" className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg">{plan.action}</a>
                ) : !user ? (
                  <a href="/login" className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg">{t("login_to_subscribe")}</a>
                ) : subscribing === plan.name ? (
                  <SubscriptionPayPal planName={plan.name} credits={plan.credits} price={plan.price.replace("$", "").replace("/month", "").replace("/year", "")} />
                ) : (
                  <button onClick={() => setSubscribing(plan.name)} className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${plan.popular ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg" : "bg-gray-100 hover:bg-gray-200 text-gray-900"}`}><RefreshCw className="w-4 h-4" />{plan.action}</button>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 text-center max-w-3xl mx-auto mt-8">
            Visitors can try one image without registering. The 2 free credits are available to logged-in users; each image uses 1 credit. When both credits are used, processing stops and you will be asked to log in or purchase more credits.
          </p>
        </div>

        <div className="mb-16 px-6">
          <div className="flex items-center justify-center gap-3 mb-8"><Shield className="w-5 h-5 text-gray-400" /><h2 className="text-2xl font-bold">{t("common_questions")}</h2></div>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[{ q: t("faq_credits_expire"), a: t("faq_credits_expire_a") }, { q: t("faq_payment"), a: t("faq_payment_a") }, { q: t("faq_refund"), a: t("faq_refund_a") }, { q: t("faq_credit_usage"), a: t("faq_credit_usage_a") }].map((faq, i) => <div key={i} className="bg-white rounded-xl p-5 border border-gray-200 hover:border-purple-300 transition-colors"><h3 className="font-semibold mb-2">{faq.q}</h3><p className="text-gray-500 text-sm">{faq.a}</p></div>)}
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-12 max-w-3xl mx-6 mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold mb-4">{t("get_started_free")}</h2>
          <p className="text-gray-500 mb-6">Log in to receive 2 free credits. Each image uses 1 credit, and processing stops when your credits run out.</p>
          <a href="/login" className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg">{t("get_started_free")}<ArrowRight className="w-4 h-4" /></a>
        </div>
      </div>
    </Layout>
  )
}
