"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

interface FAQSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "Frequently Asked Questions",
    faqs: [
      {
        q: "How does Seva-Vinimay work?",
        a: "Browse services, connect with providers, agree on terms, and complete the exchange. Our platform handles verification, communication, and secure transactions.",
      },
      {
        q: "Is there any commission?",
        a: "For providers: 0% commission - you keep 100% of your earnings. For clients: Only a small platform fee if using premium features.",
      },
      {
        q: "How are providers verified?",
        a: "We conduct background checks, verify credentials, and require portfolio proof. All providers have ratings and reviews from real clients.",
      },
      {
        q: "What payment methods are supported?",
        a: "We support credit cards, bank transfers, digital wallets, and crypto payments. All transactions are protected by escrow.",
      },
      {
        q: "Can I work globally?",
        a: "Yes! Our platform is available in 150+ countries. You can work with clients anywhere in the world.",
      },
      {
        q: "Is my data safe?",
        a: "We use bank-level encryption, secure servers, and follow GDPR compliance. Your data is never shared without consent.",
      },
    ],
  },
  hi: {
    heading: "अक्सर पूछे जाने वाले प्रश्न",
    faqs: [
      {
        q: "Seva-Vinimay कैसे काम करता है?",
        a: "सेवाएं ब्राउज़ करें, प्रदाताओं से जुड़ें, शर्तों पर सहमत हों, और विनिमय पूरा करें। हमारा प्लेटफॉर्म सत्यापन, संचार और सुरक्षित लेनदेन को संभालता है।",
      },
      {
        q: "क्या कोई कमीशन है?",
        a: "प्रदाताओं के लिए: 0% कमीशन - आप अपनी कमाई का 100% रखते हैं। क्लाइंट्स के लिए: केवल एक छोटी प्लेटफॉर्म फीस यदि प्रीमियम सुविधाओं का उपयोग कर रहे हैं।",
      },
      {
        q: "प्रदाताओं का सत्यापन कैसे होता है?",
        a: "हम पृष्ठभूमि की जांच करते हैं, क्रेडेंशियल को सत्यापित करते हैं, और पोर्टफोलियो प्रमाण की आवश्यकता होती है।",
      },
      {
        q: "कौन सी भुगतान विधियां समर्थित हैं?",
        a: "हम क्रेडिट कार्ड, बैंक हस्तांतरण, डिजिटल वॉलेट और क्रिप्टो भुगतान समर्थन करते हैं।",
      },
      {
        q: "क्या मैं विश्व स्तर पर काम कर सकता हूं?",
        a: "हां! हमारा प्लेटफॉर्म 150+ देशों में उपलब्ध है। आप दुनिया के किसी भी स्थान से क्लाइंट्स के साथ काम कर सकते हैं।",
      },
      {
        q: "क्या मेरा डेटा सुरक्षित है?",
        a: "हम बैंक-स्तरीय एनक्रिप्शन, सुरक्षित सर्वर और GDPR अनुपालन का पालन करते हैं।",
      },
    ],
  },
}

export default function FAQSection({ language }: FAQSectionProps) {
  const t = translations[language]
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <section className="py-20 md:py-32 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 text-center mb-16">{t.heading}</h2>

        <div className="space-y-4">
          {t.faqs.map((faq, idx) => (
            <button
              key={idx}
              onClick={() => setExpanded(expanded === idx ? null : idx)}
              className="w-full text-left bg-white border border-slate-200 rounded-lg p-6 hover:border-indigo-300 transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition">{faq.q}</h3>
                  {expanded === idx && <p className="text-gray-600 mt-4 leading-relaxed">{faq.a}</p>}
                </div>
                <ChevronDown
                  size={24}
                  className={`flex-shrink-0 text-gray-400 transition-transform ${expanded === idx ? "rotate-180" : ""}`}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
