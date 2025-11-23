"use client"

import { Check } from "lucide-react"

interface PricingSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "Simple, Transparent Pricing",
    subheading: "No hidden fees. Scale your startup without worry.",
    plans: [
      {
        name: "Starter",
        price: "Free",
        description: "Perfect for exploring",
        features: ["Browse services", "Create profile", "Limited messaging", "Community access", "0% commission"],
        cta: "Get Started",
      },
      {
        name: "Professional",
        price: "$9.99",
        period: "/month",
        description: "For growing startups",
        features: [
          "Unlimited messaging",
          "Premium badge",
          "Priority support",
          "Advanced analytics",
          "Custom portfolio",
          "API access",
          "0% commission",
        ],
        cta: "Start Free Trial",
        popular: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "For scaling teams",
        features: [
          "Dedicated account manager",
          "Custom integrations",
          "Bulk operations",
          "Advanced security",
          "SLA guarantee",
          "White-label options",
          "0% commission",
        ],
        cta: "Contact Sales",
      },
    ],
  },
  hi: {
    heading: "सरल, पारदर्शी मूल्य निर्धारण",
    subheading: "कोई छिपी हुई फीस नहीं। चिंता मुक्त स्केल करें।",
    plans: [
      {
        name: "स्टार्टर",
        price: "मुफ्त",
        description: "अन्वेषण के लिए परिपूर्ण",
        features: ["सेवाओं को ब्राउज़ करें", "प्रोफाइल बनाएं", "सीमित संदेश", "सामुदायिक पहुंच", "0% कमीशन"],
        cta: "शुरुआत करें",
      },
      {
        name: "पेशेवर",
        price: "₹749",
        period: "/माह",
        description: "बढ़ते स्टार्टअप के लिए",
        features: [
          "असीमित संदेश",
          "प्रीमियम बैज",
          "प्राथमिकता समर्थन",
          "उन्नत विश्लेषण",
          "कस्टम पोर्टफोलियो",
          "API पहुंच",
          "0% कमीशन",
        ],
        cta: "मुफ्त ट्रायल शुरू करें",
        popular: true,
      },
      {
        name: "एंटरप्राइज",
        price: "कस्टम",
        description: "बढ़ती टीमों के लिए",
        features: [
          "समर्पित खाता प्रबंधक",
          "कस्टम एकीकरण",
          "बल्क संचालन",
          "उन्नत सुरक्षा",
          "SLA गारंटी",
          "व्हाइट-लेबल विकल्प",
          "0% कमीशन",
        ],
        cta: "बिक्रय से संपर्क करें",
      },
    ],
  },
}

export default function PricingSection({ language }: PricingSectionProps) {
  const t = translations[language]

  return (
    <section id="pricing" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{t.heading}</h2>
          <p className="text-lg text-gray-600">{t.subheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl transition-all duration-300 ${
                plan.popular
                  ? "md:scale-105 bg-gradient-to-br from-indigo-600 to-teal-500 text-white shadow-2xl"
                  : "bg-white border border-slate-200 hover:border-indigo-300"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}

              <div className="p-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.popular ? "text-indigo-100" : "text-gray-600"}`}>
                  {plan.description}
                </p>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className={plan.popular ? "text-indigo-100" : "text-gray-600"}>{plan.period}</span>
                  )}
                </div>

                <button
                  className={`w-full py-3 rounded-lg font-bold mb-8 transition ${
                    plan.popular
                      ? "bg-white text-indigo-600 hover:bg-gray-100"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {plan.cta}
                </button>

                <div className="space-y-4">
                  {plan.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-center gap-3">
                      <Check size={20} className={plan.popular ? "text-yellow-300" : "text-teal-500"} />
                      <span className={plan.popular ? "text-indigo-50" : "text-gray-700"}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
