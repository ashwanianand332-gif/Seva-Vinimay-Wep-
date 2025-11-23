"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface LoginPageProps {
  userType: "user" | "admin"
  language: "en" | "hi"
  onBack: () => void
}

export default function LoginPage({ userType, language, onBack }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  const demoUsers = {
    user: [
      { email: "premium@user.com", password: "Premium@123", tier: "Premium" },
      { email: "professional@user.com", password: "Prof@123", tier: "Professional" },
      { email: "starter@user.com", password: "Start@123", tier: "Starter" },
    ],
    admin: [{ email: "admin@seva.com", password: "Admin@2025", role: "Super Admin" }],
  }

  const credentials = demoUsers[userType]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (login(email, password, userType)) {
      setTimeout(() => {
        if (userType === "admin") {
          router.push("/admin")
        } else {
          router.push("/user")
        }
      }, 500)
    } else {
      setError(language === "en" ? "Invalid credentials. Please try again." : "अमान्य क्रेडेंशियल्स। कृपया फिर से प्रयास करें।")
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = (index: number) => {
    const user = credentials[index]
    setEmail(user.email)
    setPassword(user.password)
    setError("")
  }

  const title =
    userType === "admin"
      ? language === "en"
        ? "Admin Dashboard Login"
        : "व्यवस्थापक डैशबोर्ड लॉगिन"
      : language === "en"
        ? "User Login"
        : "उपयोगकर्ता लॉगिन"

  const subtitle =
    userType === "admin"
      ? language === "en"
        ? "Access your admin control panel"
        : "अपने व्यवस्थापक नियंत्रण पैनल तक पहुंचें"
      : language === "en"
        ? "Access your account and dashboard"
        : "अपने खाते और डैशबोर्ड तक पहुंचें"

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <button
        onClick={onBack}
        className="absolute top-6 left-6 flex items-center gap-2 text-white hover:text-slate-200 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>{language === "en" ? "Back" : "वापस"}</span>
      </button>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fade-in">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{title}</h1>
            <p className="text-slate-600">{subtitle}</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-800 text-sm">{error}</div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm font-semibold text-blue-900 mb-3">
              {language === "en" ? "Demo Credentials:" : "डेमो क्रेडेंशियल्स:"}
            </p>
            <div className="space-y-2">
              {credentials.map((cred, index) => (
                <div key={index} className="text-xs">
                  <p className="text-blue-800">
                    <span className="font-semibold">{cred.email}</span> / {cred.password}
                  </p>
                  <button
                    type="button"
                    onClick={() => fillDemoCredentials(index)}
                    className="text-blue-600 hover:text-blue-800 underline text-xs mt-1"
                  >
                    {language === "en" ? "Use this demo" : "इस डेमो का उपयोग करें"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {language === "en" ? "Email Address" : "ईमेल पता"}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={language === "en" ? "your@email.com" : "आपका@ईमेल.com"}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {language === "en" ? "Password" : "पासवर्ड"}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={language === "en" ? "Enter your password" : "अपना पासवर्ड दर्ज करें"}
                  className="w-full pl-10 pr-10 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-slate-700">
                {language === "en" ? "Remember me" : "मुझे याद रखें"}
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
            >
              {isLoading
                ? language === "en"
                  ? "Signing in..."
                  : "साइन इन हो रहा है..."
                : language === "en"
                  ? "Sign In"
                  : "साइन इन करें"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-slate-300"></div>
            <span className="text-sm text-slate-500">or</span>
            <div className="flex-1 h-px bg-slate-300"></div>
          </div>

          <div className="space-y-3 text-center text-sm">
            <p className="text-slate-600">
              {language === "en" ? "New to Seva-Vinimay?" : "Seva-Vinimay के लिए नया?"}{" "}
              <Link href="#" className="text-indigo-600 font-semibold hover:underline">
                {language === "en" ? "Create account" : "खाता बनाएं"}
              </Link>
            </p>
            <Link href="#" className="text-slate-600 hover:text-indigo-600">
              {language === "en" ? "Forgot password?" : "पासवर्ड भूल गए?"}
            </Link>
          </div>
        </div>

        <div className="text-center text-white/80 text-sm mt-6">
          <p>{language === "en" ? "Need help?" : "सहायता की आवश्यकता है?"} support@seva.com</p>
        </div>
      </div>
    </div>
  )
}
