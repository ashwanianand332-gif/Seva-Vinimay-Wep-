"use client"

import { useState } from "react"
import { Menu, X, Globe } from "lucide-react"

interface HeaderProps {
  onAuthClick: (type: "login" | "signup") => void
  language: "en" | "hi"
  onLanguageChange: (lang: "en" | "hi") => void
}

const translations = {
  en: {
    home: "Home",
    services: "Services",
    features: "Features",
    mission: "Mission",
    pricing: "Pricing",
    news: "News",
    login: "Login",
    signup: "Get Started",
  },
  hi: {
    home: "होम",
    services: "सेवाएं",
    features: "विशेषताएं",
    mission: "मिशन",
    pricing: "मूल्य निर्धारण",
    news: "समाचार",
    login: "लॉगिन",
    signup: "शुरुआत करें",
  },
}

export default function Header({ onAuthClick, language, onLanguageChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const t = translations[language]

  const navLinks = [
    { label: t.home, href: "#home" },
    { label: t.features, href: "#features" },
    { label: t.services, href: "#services" },
    { label: t.pricing, href: "#pricing" },
    { label: t.mission, href: "#mission" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SV</span>
            </div>
            <span className="font-bold text-xl text-indigo-700 hidden sm:inline">Seva-Vinimay</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-indigo-600 transition font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
              <Globe size={16} className="text-gray-600" />
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as "en" | "hi")}
                className="bg-transparent text-sm font-medium text-gray-700 cursor-pointer border-0 focus:outline-none"
              >
                <option value="en">EN</option>
                <option value="hi">HI</option>
              </select>
            </div>

            {/* Auth Buttons */}
            <button
              onClick={() => onAuthClick("login")}
              className="hidden sm:block px-4 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition font-medium"
            >
              {t.login}
            </button>
            <button
              onClick={() => onAuthClick("signup")}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              {t.signup}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-200 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
