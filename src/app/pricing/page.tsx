"use client"

import { useState } from "react"
import { Layout } from "@/components/layout"
import { Check, Zap, RefreshCw, Shield, ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { PayPalCheckout } from "@/components/paypal/PayPalButtons"
import { SubscriptionPayPal } from "@/components/paypal/SubscriptionPayPal"
import { useSupabaseUser } from "@/hooks/use-supabase-user"

const monthlyPrice = 5
const monthlyCredits = 75
const annualMonths = 10
const annualPrice = monthlyPrice * annualMonths
const annualCredits = monthlyCredits * annualMonths
const annualSavings = monthlyPrice * 12 - annualPrice
const annualSavingsPercent = Math.round(
  (annualSavings / (monthlyPrice * 12)) * 100
)

export default function PricingPage() {
  const { t } = useLanguage()
  const { user } = useSupabaseUser()
  const [purchasing, setPurchasing] = useState<string | null>(null)

  const handlePurchaseSuccess = (credits: number, packageName: string) => {
    setPurchasing(null)
    window.location.href = "/profile?purchase=success&credits=" + credits
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="text-center mb-16 pt-16 px-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-600 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            {t("pricing_subtitle")}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t("pricing_title")}
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            {t("pricing_subtitle")}
          </p>
        </div>

        {/* Plans */}
        <div className="mb-20 px-6">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Zap className="w-5 h-5 text-gray-400" />
            <h2 className="text-2xl font-bold">{t("credit_packages")}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Free */}
            <div className="relative bg-white rounded-2xl p-8 shadow-md border border-gray-200 hover:shadow-lg transition-all">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-1">Free</h3>
              </div>

              <div className="text-center mb-6">
                <span className="text-5xl font-bold">$0</span>
                <div className="mt-3 px-3 py-2 bg-yellow-100 text-yellow-700 text-sm rounded-lg">
                  2 credits after you create a free account
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  "2 credits after you create a free account",
                  "No credit card required",
                  "Try background removal and AI editing",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-gray-600 text-center mb-6">
                Try without signing up. Create a free account to get 2 credits. When your free credits run out, purchase credits or subscribe to continue.
              </p>

              <a
                href="/login"
                className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900"
              >
                {t("get_started_free")}
              </a>
            </div>

            {/* Monthly */}
            <div className="relative bg-white rounded-2xl p-8 shadow-md border border-purple-500 shadow-purple-500/10 transition-all hover:shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold px-4 py-1 rounded-full shadow-lg">
                {t("most_popular")}
              </div>

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-1">Monthly</h3>
              </div>

              <div className="text-center mb-6">
                <span className="text-5xl font-bold">${monthlyPrice}</span>
                <span className="text-gray-400">/month</span>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full">
                    <RefreshCw className="w-3 h-3" />
                    {monthlyCredits}/month
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Auto-renews monthly
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  `${monthlyCredits} credits/month`,
                  "Credits refresh monthly",
                  "Unused credits roll over",
                  "High quality downloads",
                  "No watermark for logged-in processing",
                  "Email support",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {!user ? (
                <a
                  href="/login"
                  className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg"
                >
                  {t("login_to_subscribe")}
                </a>
              ) : (
                <SubscriptionPayPal
                  planName="Basic"
                  credits={monthlyCredits}
                  price={monthlyPrice.toString()}
                />
              )}
            </div>

            {/* Annual */}
            <div className="relative bg-white rounded-2xl p-8 shadow-md border border-gray-200 hover:border-purple-300 transition-all hover:shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-sm font-semibold px-4 py-1 rounded-full shadow-lg">
                Save ${annualSavings} ({annualSavingsPercent}%)
              </div>

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-1">Annual</h3>
              </div>

              <div className="text-center mb-6">
                <span className="text-5xl font-bold">${annualPrice}</span>
                <span className="text-gray-400">/year</span>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full">
                    <Zap className="w-3 h-3" />
                    {annualCredits} credits
                  </span>
                </div>
                <p className="text-xs text-green-600 mt-2 font-medium">
                  Save ${annualSavings} ({annualSavingsPercent}%) vs. 12 monthly payments
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  `${annualCredits} credits for the year`,
                  `Equivalent to ${annualMonths} months of monthly credits`,
                  "Credits never expire",
                  "High quality downloads",
                  "No watermark for logged-in processing",
                  "Email support",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {!user ? (
                <a
                  href="/login"
                  className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg"
                >
                  {t("login_to_purchase")}
                </a>
              ) : purchasing === "annual" ? (
                <div className="space-y-3">
                  <PayPalCheckout
                    packageName="Basic Annual"
                    price={annualPrice.toString()}
                    credits={annualCredits}
                    onSuccess={(credits) => handlePurchaseSuccess(credits, "Basic Annual")}
                  />
                  <button
                    onClick={() => setPurchasing(null)}
                    className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {t("cancel")}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setPurchasing("annual")}
                  className="w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900"
                >
                  {t("buy_now")}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16 px-6">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Shield className="w-5 h-5 text-gray-400" />
            <h2 className="text-2xl font-bold">{t("common_questions")}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              { q: t("faq_credits_expire"), a: t("faq_credits_expire_a") },
              { q: t("faq_payment"), a: t("faq_payment_a") },
              { q: t("faq_refund"), a: t("faq_refund_a") },
              { q: t("faq_credit_usage"), a: t("faq_credit_usage_a") },
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-gray-200 hover:border-purple-300 transition-colors">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-12 max-w-3xl mx-6 mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold mb-4">{t("get_started_free")}</h2>
          <p className="text-gray-500 mb-6">
            Try without signing up. Create a free account to get 2 credits. When your free credits run out, purchase credits or subscribe to continue.
          </p>
          <a
            href="/login"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
          >
            {t("get_started_free")}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </Layout>
  )
}
