"use client"

import { ArrowRight, Zap } from "lucide-react"

interface HeroSectionProps {
  onGetStarted: () => void
  language: "en" | "hi"
}

const translations = {
  en: {
    title: "Global Skills, Local Impact",
    subtitle:
      "Connect with verified service providers worldwide. Exchange expertise, not just currency. Build your startup without borders.",
    cta: "Get Started Now",
    secondary: "Explore Services",
    badge: "🚀 Join 10,000+ startup professionals",
  },
  hi: {
    title: "वैश्विक कौशल, स्थानीय प्रभाव",
    subtitle: "दुनिया भर में सत्यापित सेवा प्रदाताओं से जुड़ें। केवल मुद्रा नहीं, विशेषज्ञता का आदान-प्रदान करें।",
    cta: "अभी शुरुआत करें",
    secondary: "सेवाएं देखें",
    badge: "🚀 10,000+ स्टार्टअप पेशेवरों के साथ जुड़ें",
  },
}

export default function HeroSection({ onGetStarted, language }: HeroSectionProps) {
  const t = translations[language]

  return (
    <section id="home" className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-teal-50" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-indigo-100/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 rounded-full">
            <Zap size={16} className="text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-700">{t.badge}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
            <span className="bg-gradient-to-r from-indigo-600 via-teal-500 to-indigo-600 bg-clip-text text-transparent">
              {t.title}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">{t.subtitle}</p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStarted}
              className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
            >
              {t.cta}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
            </button>
            <a
              href="#services"
              className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
            >
              {t.secondary}
            </a>
          </div>

          {/* Trust Signals */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: "✓", label: "Verified Professionals", value: "10,000+" },
              { icon: "🌍", label: "Countries Covered", value: "150+" },
              { icon: "💼", label: "Services Available", value: "500+" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
                <div className="text-2xl font-bold text-indigo-600">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
