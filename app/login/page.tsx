"use client"

import { useState } from "react"
import LoginPage from "@/components/login-page"

export default function LoginPortal() {
  const [userType, setUserType] = useState<"user" | "admin" | null>(null)
  const [language, setLanguage] = useState<"en" | "hi">("en")

  if (userType) {
    return <LoginPage userType={userType} language={language} onBack={() => setUserType(null)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Language Toggle */}
        <div className="absolute top-6 right-6 flex gap-2">
          <button
            onClick={() => setLanguage("en")}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              language === "en" ? "bg-indigo-600 text-white" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage("hi")}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              language === "hi" ? "bg-indigo-600 text-white" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            हिंदी
          </button>
        </div>

        {/* Main Portal */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {language === "en" ? "Seva-Vinimay" : "सेवा-विनिमय"}
          </h1>
          <p className="text-xl text-white/70">
            {language === "en" ? "Global Service Exchange Platform" : "वैश्विक सेवा विनिमय मंच"}
          </p>
        </div>

        {/* Login Options */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* User Login */}
          <button
            onClick={() => setUserType("user")}
            className="group bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 rounded-2xl p-8 transition-all hover:bg-white/20 hover:shadow-2xl"
          >
            <div className="text-5xl mb-4">👤</div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {language === "en" ? "User Login" : "उपयोगकर्ता लॉगिन"}
            </h2>
            <p className="text-white/70 mb-4">
              {language === "en" ? "Access your profile and services" : "अपनी प्रोफ़ाइल और सेवाओं तक पहुंचें"}
            </p>
            <div className="text-sm text-indigo-300 group-hover:text-indigo-200 transition-colors">
              {language === "en" ? "View Options →" : "विकल्प देखें →"}
            </div>
          </button>

          {/* Admin Login */}
          <button
            onClick={() => setUserType("admin")}
            className="group bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 rounded-2xl p-8 transition-all hover:bg-white/20 hover:shadow-2xl"
          >
            <div className="text-5xl mb-4">⚙️</div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {language === "en" ? "Admin Login" : "व्यवस्थापक लॉगिन"}
            </h2>
            <p className="text-white/70 mb-4">
              {language === "en" ? "Manage platform and analytics" : "प्लेटफॉर्म और विश्लेषण प्रबंधित करें"}
            </p>
            <div className="text-sm text-indigo-300 group-hover:text-indigo-200 transition-colors">
              {language === "en" ? "Admin Access →" : "प्रशासक पहुंच →"}
            </div>
          </button>
        </div>

        {/* Info Box */}
        <div className="bg-indigo-600/20 border border-indigo-400/30 rounded-xl p-6 text-center">
          <p className="text-white/80 text-sm">
            {language === "en"
              ? "Demo credentials are provided on each login page for testing."
              : "परीक्षण के लिए प्रत्येक लॉगिन पृष्ठ पर डेमो क्रेडेंशियल प्रदान किए गए हैं।"}
          </p>
        </div>
      </div>
    </div>
  )
}
