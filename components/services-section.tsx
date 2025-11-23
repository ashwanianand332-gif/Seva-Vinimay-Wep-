"use client"

import { Star, MapPin } from "lucide-react"

interface ServicesSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "Featured Global Services",
    addNew: "List Your Service",
    services: [
      {
        name: "UI/UX Design (Web & Mobile)",
        provider: "Emily Chen",
        location: "Singapore",
        rating: 4.9,
        reviews: 142,
        description: "Figma/Sketch expert with 5 years international experience.",
      },
      {
        name: "Senior Full-Stack Developer (MERN)",
        provider: "Rajesh Sharma",
        location: "Bangalore, India",
        rating: 4.8,
        reviews: 189,
        description: "React, Node.js, MongoDB specialist. 7+ years experience.",
      },
      {
        name: "Financial Modeling & Valuation",
        provider: "David Lee",
        location: "New York, USA",
        rating: 5.0,
        reviews: 67,
        description: "CFA certified. Expert in startup fundraising and valuations.",
      },
      {
        name: "Multilingual Translation",
        provider: "Sofia Moreau",
        location: "Paris, France",
        rating: 4.9,
        reviews: 234,
        description: "Professional translation in Spanish, Chinese, and French.",
      },
      {
        name: "Digital Marketing Strategy",
        provider: "Amara Okonkwo",
        location: "Lagos, Nigeria",
        rating: 4.7,
        reviews: 98,
        description: "Social media and growth strategy for startups.",
      },
      {
        name: "Cloud Infrastructure Setup",
        provider: "Alex Kowalski",
        location: "Warsaw, Poland",
        rating: 4.8,
        reviews: 156,
        description: "AWS, GCP, and Azure expert. 6+ years DevOps experience.",
      },
    ],
  },
  hi: {
    heading: "विशेषताप्राप्त वैश्विक सेवाएं",
    addNew: "अपनी सेवा लिस्ट करें",
    services: [
      {
        name: "UI/UX डिज़ाइन (वेब और मोबाइल)",
        provider: "एमिली चेन",
        location: "सिंगापुर",
        rating: 4.9,
        reviews: 142,
        description: "फिगमा/स्केच विशेषज्ञ। 5 वर्षों का अंतर्राष्ट्रीय अनुभव।",
      },
      {
        name: "सीनियर फुल-स्टैक डेवलपर (MERN)",
        provider: "राजेश शर्मा",
        location: "बेंगलुरु, भारत",
        rating: 4.8,
        reviews: 189,
        description: "React, Node.js, MongoDB विशेषज्ञ। 7+ वर्षों का अनुभव।",
      },
      {
        name: "वित्तीय मॉडलिंग और मूल्यांकन",
        provider: "डेविड ली",
        location: "न्यूयॉर्क, यूएसए",
        rating: 5.0,
        reviews: 67,
        description: "CFA प्रमाणित। स्टार्टअप फंड राइजिंग में विशेषज्ञ।",
      },
      {
        name: "बहुभाषी अनुवाद",
        provider: "सोफिया मोरेऊ",
        location: "पेरिस, फ्रांस",
        rating: 4.9,
        reviews: 234,
        description: "स्पेनिश, चीनी और फ्रेंच में पेशेवर अनुवाद।",
      },
      {
        name: "डिजिटल मार्केटिंग रणनीति",
        provider: "अमारा ओकोंक्वो",
        location: "लागोस, नाइजीरिया",
        rating: 4.7,
        reviews: 98,
        description: "स्टार्टअप के लिए सोशल मीडिया और विकास रणनीति।",
      },
      {
        name: "क्लाउड अवसंरचना सेटअप",
        provider: "एलेक्स कोवाल्स्की",
        location: "वारसॉ, पोलैंड",
        rating: 4.8,
        reviews: 156,
        description: "AWS, GCP और Azure विशेषज्ञ। 6+ वर्षों का DevOps अनुभव।",
      },
    ],
  },
}

export default function ServicesSection({ language }: ServicesSectionProps) {
  const t = translations[language]

  return (
    <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">{t.heading}</h2>
            <p className="text-gray-600">Connecting startups with global talent</p>
          </div>
          <button className="hidden md:block px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition">
            {t.addNew}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.map((service, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-xl hover:border-indigo-300 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">{service.name}</h3>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(service.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">
                      {service.rating} ({service.reviews})
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">{service.description}</p>

              {/* Provider Info */}
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="font-semibold text-gray-900">{service.provider}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={16} />
                  {service.location}
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg transition group-hover:scale-105 transform">
                Contact Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
