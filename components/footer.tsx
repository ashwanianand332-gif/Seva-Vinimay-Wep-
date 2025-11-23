"use client"

import { Mail, Linkedin, Twitter, Github } from "lucide-react"

interface FooterProps {
  language: "en" | "hi"
  onContactClick: () => void
}

const translations = {
  en: {
    tagline: "The decentralized platform for global skill exchange.",
    platform: "Platform",
    browse: "Browse Services",
    providers: "For Providers",
    clients: "For Clients",
    resources: "Resources",
    pricing: "Pricing",
    faq: "FAQ",
    blog: "Blog",
    company: "Company",
    about: "About Us",
    careers: "Careers",
    press: "Press",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookie Policy",
    contact: "Contact",
    email: "contact@seva-vinimay.com",
    copyright: "© 2025 Seva-Vinimay. All rights reserved.",
  },
  hi: {
    tagline: "वैश्विक कौशल विनिमय के लिए विकेंद्रीकृत मंच।",
    platform: "मंच",
    browse: "सेवाएं ब्राउज़ करें",
    providers: "प्रदाताओं के लिए",
    clients: "क्लाइंट्स के लिए",
    resources: "संसाधन",
    pricing: "मूल्य निर्धारण",
    faq: "FAQ",
    blog: "ब्लॉग",
    company: "कंपनी",
    about: "हमारे बारे में",
    careers: "कैरियर",
    press: "प्रेस",
    legal: "कानूनी",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
    cookies: "कुकी नीति",
    contact: "संपर्क करें",
    email: "contact@seva-vinimay.com",
    copyright: "© 2025 Seva-Vinimay। सर्वाधिकार सुरक्षित।",
  },
}

export default function Footer({ language, onContactClick }: FooterProps) {
  const t = translations[language]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-teal-500 rounded-lg" />
              <span className="font-bold text-lg">Seva-Vinimay</span>
            </div>
            <p className="text-gray-400 text-sm">{t.tagline}</p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold mb-4">{t.platform}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.browse}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.providers}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.clients}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4">{t.resources}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.pricing}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.faq}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.blog}
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">{t.company}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.about}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.careers}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {t.press}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">{t.contact}</h4>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
              <Mail size={16} />
              <a href={`mailto:${t.email}`} className="hover:text-white transition">
                {t.email}
              </a>
            </div>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-indigo-600 transition">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-indigo-600 transition">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-indigo-600 transition">
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-sm text-gray-400">{t.copyright}</p>
            <div className="flex gap-6 text-sm text-gray-400 justify-end">
              <a href="#" className="hover:text-white transition">
                {t.privacy}
              </a>
              <a href="#" className="hover:text-white transition">
                {t.terms}
              </a>
              <a href="#" className="hover:text-white transition">
                {t.cookies}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
