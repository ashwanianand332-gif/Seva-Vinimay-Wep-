"use client"

import { Lock, Globe2, Zap, Users, TrendingUp, Award } from "lucide-react"

interface FeaturesSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "Why Choose Seva-Vinimay?",
    description: "Built for international startups and global professionals",
    features: [
      {
        icon: Lock,
        title: "Verified & Secure",
        description: "All providers undergo rigorous verification. Transactions protected by escrow system.",
      },
      {
        icon: Globe2,
        title: "Global Reach",
        description: "Connect with talent across 150+ countries, 5 continents, and 500+ service categories.",
      },
      {
        icon: Zap,
        title: "Fair Pricing",
        description: "Zero commission for providers. You keep 100% of your earnings. Transparent pricing.",
      },
      {
        icon: Users,
        title: "Community Driven",
        description: "Peer-to-peer ecosystem where skills are the primary currency. Direct connections.",
      },
      {
        icon: TrendingUp,
        title: "AI-Powered Matching",
        description: "Smart algorithm matches your needs with perfect service providers instantly.",
      },
      {
        icon: Award,
        title: "Quality Guaranteed",
        description: "5-star rating system and verified reviews. Build trust and reputation.",
      },
    ],
  },
  hi: {
    heading: "Seva-Vinimay को क्यों चुनें?",
    description: "अंतर्राष्ट्रीय स्टार्टअप और वैश्विक पेशेवरों के लिए निर्मित",
    features: [
      {
        icon: Lock,
        title: "सत्यापित और सुरक्षित",
        description: "सभी प्रदाता कठोर सत्यापन से गुजरते हैं। लेनदेन एस्क्रो द्वारा संरक्षित।",
      },
      {
        icon: Globe2,
        title: "वैश्विक पहुंच",
        description: "150+ देशों, 5 महाद्वीपों और 500+ सेवा श्रेणियों में प्रतिभा से जुड़ें।",
      },
      {
        icon: Zap,
        title: "न्यायसंगत मूल्य निर्धारण",
        description: "प्रदाताओं के लिए शून्य कमीशन। आपकी कमाई का 100% रखें।",
      },
      {
        icon: Users,
        title: "समुदाय संचालित",
        description: "पीयर-टू-पीयर इकोसिस्टम जहां कौशल प्राथमिक मुद्रा है।",
      },
      {
        icon: TrendingUp,
        title: "AI-संचालित मिलान",
        description: "स्मार्ट एल्गोरिदम आपकी जरूरतों को सेवा प्रदाताओं से मिलाता है।",
      },
      {
        icon: Award,
        title: "गुणवत्ता की गारंटी",
        description: "5-स्टार रेटिंग सिस्टम और सत्यापित समीक्षाएं।",
      },
    ],
  },
}

export default function FeaturesSection({ language }: FeaturesSectionProps) {
  const t = translations[language]

  return (
    <section id="features" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{t.heading}</h2>
          <p className="text-lg text-gray-600">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-teal-500 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
