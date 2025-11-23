"use client"

interface MissionSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "🌍 Our Global Mission",
    mission:
      "We are building a decentralized future of work where skills matter more than geography or credentials. Seva-Vinimay empowers professionals, artisans, and experts globally to build fulfilling careers on their own terms.",
    roadmap: "Our Roadmap",
    items: [
      {
        quarter: "Q4 2025",
        title: "AI-Powered Matching",
        desc: "Smart algorithm to match projects with perfect providers",
      },
      {
        quarter: "Q1 2026",
        title: "Blockchain Payments",
        desc: "Secure crypto payment integration for global transactions",
      },
      { quarter: "Q2 2026", title: "Skills Marketplace", desc: "Tokenized skills and digital credentials" },
      { quarter: "Q3 2026", title: "DAO Governance", desc: "Community-driven platform governance" },
    ],
  },
  hi: {
    heading: "🌍 हमारा वैश्विक मिशन",
    mission:
      "हम काम के विकेंद्रीकृत भविष्य का निर्माण कर रहे हैं जहां कौशल भूगोल या क्रेडेंशियल से अधिक महत्वपूर्ण है। सेवा-विनिमय पेशेवरों, कारीगरों और विशेषज्ञों को वैश्विक स्तर पर अपनी शर्तों पर फलदायी करियर बनाने के लिए सशक्त बनाता है।",
    roadmap: "हमारा रोडमैप",
    items: [
      { quarter: "Q4 2025", title: "AI-संचालित मिलान", desc: "परियोजनाओं को सही प्रदाताओं से मिलाने के लिए स्मार्ट एल्गोरिदम" },
      { quarter: "Q1 2026", title: "ब्लॉकचेन भुगतान", desc: "वैश्विक लेनदेन के लिए सुरक्षित क्रिप्टो भुगतान" },
      { quarter: "Q2 2026", title: "कौशल बाजार", desc: "टोकनाइजड कौशल और डिजिटल क्रेडेंशियल" },
      { quarter: "Q3 2026", title: "DAO शासन", desc: "सामुदायिक-संचालित मंच शासन" },
    ],
  },
}

export default function MissionSection({ language }: MissionSectionProps) {
  const t = translations[language]

  return (
    <section id="mission" className="py-20 md:py-32 bg-gradient-to-br from-indigo-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">{t.heading}</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">{t.mission}</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">{t.roadmap}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.items.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-indigo-200 hover:border-indigo-400 transition"
              >
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold mb-3">
                  {item.quarter}
                </span>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
