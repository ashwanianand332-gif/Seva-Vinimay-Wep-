"use client"

import { Star } from "lucide-react"

interface TestimonialSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "Success Stories",
    testimonials: [
      {
        name: "Sophia Patel",
        role: "Founder, TechStart AI",
        content:
          "Found the perfect CTO for our startup within 48 hours. The vetting process gave us confidence immediately.",
        rating: 5,
      },
      {
        name: "Marcus Johnson",
        role: "Lead Designer, CreativeFlow",
        content: "Amazing platform to showcase my skills globally. Earned 3x more than traditional freelance sites.",
        rating: 5,
      },
      {
        name: "Yuki Tanaka",
        role: "Startup Advisor",
        content: "Connected with incredible talent from 15 different countries. This is the future of work.",
        rating: 5,
      },
    ],
  },
  hi: {
    heading: "सफलता की कहानियां",
    testimonials: [
      {
        name: "सोफिया पटेल",
        role: "संस्थापक, TechStart AI",
        content: "48 घंटों में हमारे स्टार्टअप के लिए सही CTO मिल गया। जांच प्रक्रिया ने तुरंत आत्मविश्वास दिया।",
        rating: 5,
      },
      {
        name: "मार्कस जॉनसन",
        role: "लीड डिज़ाइनर, CreativeFlow",
        content:
          "अपने कौशल को वैश्विक स्तर पर प्रदर्शित करने के लिए अद्भुत प्लेटफॉर्म। पारंपरिक फ्रीलांस साइटों की तुलना में 3x अधिक कमाए।",
        rating: 5,
      },
      {
        name: "यूकी तनाका",
        role: "स्टार्टअप सलाहकार",
        content: "15 विभिन्न देशों से अद्भुत प्रतिभा से जुड़ा। यह काम का भविष्य है।",
        rating: 5,
      },
    ],
  },
}

export default function TestimonialSection({ language }: TestimonialSectionProps) {
  const t = translations[language]

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 text-center mb-16">{t.heading}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-slate-50 rounded-xl p-8 border border-slate-200">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
