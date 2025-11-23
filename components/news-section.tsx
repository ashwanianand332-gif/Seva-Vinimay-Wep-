"use client"

interface NewsSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "📈 Latest Updates & News",
    news: [
      {
        date: "Nov 2025",
        title: "European Expansion Milestone",
        description: "Reached 5,000+ users across Europe. Growing 40% month-over-month.",
        image: "/europe-expansion-map.jpg",
      },
      {
        date: "Nov 2025",
        title: "Series A Funding Closed",
        description: "$5M raised to accelerate global growth and product development.",
        image: "/funding-investment-business.jpg",
      },
      {
        date: "Oct 2025",
        title: "Mobile App Launch",
        description: "iOS and Android apps now available in all major app stores.",
        image: "/mobile-app-technology.jpg",
      },
      {
        date: "Oct 2025",
        title: "Technology Partnership",
        description: "Partnered with leading AI company for intelligent matching.",
        image: "/ai-artificial-intelligence.jpg",
      },
    ],
  },
  hi: {
    heading: "📈 नवीनतम अपडेट और समाचार",
    news: [
      {
        date: "नवंबर 2025",
        title: "यूरोपीय विस्तार का मील का पत्थर",
        description: "पूरे यूरोप में 5,000+ उपयोगकर्ता पहुंचे। मासिक 40% वृद्धि हो रही है।",
        image: "/europe-expansion-map.jpg",
      },
      {
        date: "नवंबर 2025",
        title: "सीरीज ए फंडिंग बंद",
        description: "वैश्विक वृद्धि और उत्पाद विकास को तेज करने के लिए $5M एकत्र किए गए।",
        image: "/funding-investment-business.jpg",
      },
      {
        date: "अक्टूबर 2025",
        title: "मोबाइल ऐप लॉन्च",
        description: "iOS और Android ऐप अब सभी प्रमुख ऐप स्टोर में उपलब्ध हैं।",
        image: "/mobile-app-technology.jpg",
      },
      {
        date: "अक्टूबर 2025",
        title: "प्रौद्योगिकी साझेदारी",
        description: "बुद्धिमान मिलान के लिए अग्रणी AI कंपनी के साथ साझेदारी।",
        image: "/ai-artificial-intelligence.jpg",
      },
    ],
  },
}

export default function NewsSection({ language }: NewsSectionProps) {
  const t = translations[language]

  return (
    <section id="news" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 text-center mb-16">{t.heading}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.news.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all cursor-pointer overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-40 h-40 md:h-auto flex-shrink-0 bg-slate-200 overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1">
                  <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold mb-2">
                    {item.date}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
