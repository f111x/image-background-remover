"use client"

import Link from "next/link"
import { Layout } from "@/components/layout"
import { Check, CreditCard, Zap, RefreshCw, Shield, ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { SubscriptionPayPal } from "@/components/paypal/SubscriptionPayPal"
import { useSupabaseUser } from "@/hooks/use-supabase-user"

const pricingPlans = [
  {
    name: "Free",
    price: "0",
    credits: 2,
    billing: "free",
    features: [
      "2 free credits to get started",
      "1 image uses 1 credit",
      "Processing stops when your credits are used up",
      "A prompt appears when more credits are needed",
    ],
    popular: false,
  },
  {
    name: "Monthly",
    price: "5",
    credits: 75,
    billing: "month",
    features: [
      "75 credits every month",
      "1 image uses 1 credit",
      "Credits refresh monthly",
      "Unused credits roll over",
      "High quality downloads",
    ],
    popular: false,
  },
  {
    name: "Monthly",
    price: "15",
    credits: 300,
    billing: "month",
    features: [
      "300 credits every month",
      "1 image uses 1 credit",
      "Credits refresh monthly",
      "Unused credits roll over",
      "Priority processing",
      "Highest quality downloads",
    ],
    popular: true,
  },
  {
    name: "Annual",
    price: "48",
    credits: 60,
    billing: "year",
    features: [
      "60 credits every month",
      "Save 20% compared with monthly",
      "1 image uses 1 credit",
      "Credits refresh monthly",
      "Unused credits roll over",
      "High quality downloads",
    ],
    popular: false,
  },
  {
    name: "Annual",
    price: "144",
    credits: 240,
    billing: "year",
    features: [
      "240 credits every month",
      "Save 20% compared with monthly",
      "1 image uses 1 credit",
      "Credits refresh monthly",
      "Unused credits roll over",
      "Priority processing",
      "Highest quality downloads",
    ],
    popular: true,
  },
]

export default function PricingPage() {
  const { t } = useLanguage()
  const { user } = useSupabaseUser()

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
            <h2 className="text-2xl font-bold">Choose your plan</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {pricingPlans.map((plan) => {
              const planKey = `${plan.name}-${plan.price}`
              const isAnnual = plan.billing === "year"
              const paypalPlanName = plan.price === "5" || plan.price === "48" ? "Basic" : "Pro"
              const billingLabel = plan.billing === "free" ? "free" : isAnnual ? "/year" : "/month"
              const creditsLabel = plan.billing === "free" ? `${plan.credits} free credits` : `${plan.credits}/month`

              return (
                <div key={planKey} className={`relative bg-white rounded-2xl p-8 shadow-md border transition-all hover:shadow-lg ${plan.popular ? "border-purple-500 shadow-purple-500/10" : "border-gray-200 hover:border-purple-300"}`}>
                  {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold px-4 py-1 rounded-full shadow-lg">{t("most_popular")}</div>}
                  <div className="text-center mb-6"><h3 className="text-xl font-bold mb-1">{plan.name}</h3></div>
                  <div className="text-center mb-6">
                    <span className="text-5xl font-bold">${plan.price}</span><span className="text-gray-400">{billingLabel}</span>
                    <div className="mt-2"><span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full"><RefreshCw className="w-3 h-3" />{creditsLabel}</span></div>
                    <p className="text-xs text-gray-400 mt-2">{isAnnual ? "Billed annually" : plan.billing === "free" ? "No payment required" : "Auto-renews monthly"}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" /><span className="text-gray-600">{feature}</span></li>)}
                  </ul>
                  {plan.billing === "free" ? (
                    <Link href="/background-remover" className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg"><Zap className="w-4 h-4" />Start for free</Link>
                  ) : !user ? (
                    <Link href="/login" className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg">{t("login_to_subscribe")}</Link>
                  ) : (
                    <SubscriptionPayPal planName={paypalPlanName} credits={plan.credits} price={plan.price} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="mb-16 px-6">
          <div className="flex items-center justify-center gap-3 mb-8"><Shield className="w-5 h-5 text-gray-400" /><h2 className="text-2xl font-bold">{t("common_questions")}</h2></div>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[{ q: t("faq_credits_expire"), a: t("faq_credits_expire_a") }, { q: t("faq_payment"), a: t("faq_payment_a") }, { q: t("faq_refund"), a: t("faq_refund_a") }, { q: t("faq_credit_usage"), a: t("faq_credit_usage_a") }].map((faq, i) => <div key={i} className="bg-white rounded-xl p-5 border border-gray-200 hover:border-purple-300 transition-colors"><h3 className="font-semibold mb-2">{faq.q}</h3><p className="text-gray-500 text-sm">{faq.a}</p></div>)}
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-12 max-w-3xl mx-6 mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold mb-4">{t("get_started_free")}</h2>
          <p className="text-gray-500 mb-6">{t("free_credits_on_signup")}</p>
          <a href="/login" className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg">{t("get_started_free")}<ArrowRight className="w-4 h-4" /></a>
        </div>
      </div>
    </Layout>
  )
}
