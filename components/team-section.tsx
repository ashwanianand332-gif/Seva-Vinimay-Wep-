"use client"

import { Linkedin, Twitter, Mail } from "lucide-react"

interface TeamSectionProps {
  language: "en" | "hi"
}

const translations = {
  en: {
    heading: "Meet Our Global Team",
    description: "Leadership from across the world",
    team: [
      {
        name: "Priya Verma",
        title: "Founder & CEO",
        location: "India",
        bio: "Former McKinsey consultant, 10+ years in fintech",
      },
      {
        name: "Chen Wei",
        title: "CTO",
        location: "Singapore",
        bio: "Built platforms for 5M+ users, ex-Google engineer",
      },
      {
        name: "María García",
        title: "Head of Growth",
        location: "Spain",
        bio: "Growth expert, scaled 3 startups to $10M ARR",
      },
      {
        name: "Amara Nwosu",
        title: "Head of Community",
        location: "Nigeria",
        bio: "Community builder with 50K+ engaged members",
      },
    ],
  },
  hi: {
    heading: "हमारी वैश्विक टीम से मिलें",
    description: "दुनिया भर से नेतृत्व",
    team: [
      {
        name: "प्रिया वर्मा",
        title: "संस्थापक और सीईओ",
        location: "भारत",
        bio: "McKinsey के पूर्व सलाहकार, 10+ वर्ष फिनटेक में",
      },
      {
        name: "चेन वी",
        title: "सीटीओ",
        location: "सिंगापुर",
        bio: "5M+ उपयोगकर्ताओं के लिए प्लेटफॉर्म निर्मित, पूर्व Google इंजीनियर",
      },
      {
        name: "मारिया गार्सिया",
        title: "विकास प्रमुख",
        location: "स्पेन",
        bio: "विकास विशेषज्ञ, 3 स्टार्टअप को $10M ARR तक बढ़ाया",
      },
      {
        name: "अमारा न्वोसु",
        title: "सामुदायिक प्रमुख",
        location: "नाइजीरिया",
        bio: "50K+ सदस्यों के साथ समुदाय निर्माता",
      },
    ],
  },
}

export default function TeamSection({ language }: TeamSectionProps) {
  const t = translations[language]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{t.heading}</h2>
          <p className="text-lg text-gray-600">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.team.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 text-center border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl text-white font-bold">{member.name.charAt(0)}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-sm font-semibold text-indigo-600 mb-2">{member.title}</p>
              <p className="text-xs text-gray-500 mb-3">📍 {member.location}</p>
              <p className="text-sm text-gray-600 mb-4">{member.bio}</p>
              <div className="flex justify-center gap-3">
                <a href="#" className="p-2 text-gray-400 hover:text-indigo-600 transition">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="p-2 text-gray-400 hover:text-indigo-600 transition">
                  <Twitter size={18} />
                </a>
                <a href="#" className="p-2 text-gray-400 hover:text-indigo-600 transition">
                  <Mail size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
