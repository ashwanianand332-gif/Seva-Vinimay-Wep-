"use client"

import type React from "react"

import { X } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

interface AuthModalProps {
  type: "login" | "signup" | null
  onClose: () => void
  language: "en" | "hi"
}

const translations = {
  en: {
    roleSelect: {
      title: "Select Login Type",
      user: "User Login",
      userDesc: "Access your dashboard and manage services",
      admin: "Admin Login",
      adminDesc: "Manage platform and view analytics",
    },
    login: {
      title: "Welcome Back",
      email: "Email Address",
      password: "Password",
      remember: "Remember me",
      submit: "Sign In",
      signup_link: "Don't have an account? Sign up",
    },
    signup: {
      title: "Join Global Network",
      name: "Full Name",
      email: "Email Address",
      password: "Password (Min 8 chars)",
      confirm: "Confirm Password",
      terms: "I agree to Terms & Privacy",
      submit: "Create Account",
      login_link: "Already have an account? Sign in",
    },
  },
  hi: {
    roleSelect: {
      title: "लॉगिन प्रकार चुनें",
      user: "उपयोगकर्ता लॉगिन",
      userDesc: "अपने डैशबोर्ड तक पहुंचें और सेवाओं का प्रबंधन करें",
      admin: "व्यवस्थापक लॉगिन",
      adminDesc: "प्लेटफॉर्म का प्रबंधन करें और विश्लेषण देखें",
    },
    login: {
      title: "वापसी करें",
      email: "ईमेल पता",
      password: "पासवर्ड",
      remember: "मुझे याद रखें",
      submit: "साइन इन करें",
      signup_link: "खाता नहीं है? साइन अप करें",
    },
    signup: {
      title: "वैश्विक नेटवर्क से जुड़ें",
      name: "पूरा नाम",
      email: "ईमेल पता",
      password: "पासवर्ड (न्यूनतम 8 वर्ण)",
      confirm: "पासवर्ड की पुष्टि करें",
      terms: "मैं शर्तों और गोपनीयता से सहमत हूं",
      submit: "खाता बनाएं",
      login_link: "पहले से खाता है? साइन इन करें",
    },
  },
}

export default function AuthModal({ type, onClose, language }: AuthModalProps) {
  const [selectedRole, setSelectedRole] = useState<"user" | "admin" | null>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  if (!type) return null

  const t = translations[language][type]
  const isLogin = type === "login"

  if (isLogin && !selectedRole) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 relative shadow-2xl animate-fade-in">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition">
            <X size={24} />
          </button>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">{translations[language].roleSelect.title}</h2>

          <div className="space-y-4">
            <button
              onClick={() => setSelectedRole("user")}
              className="w-full p-4 border-2 border-slate-200 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-all group"
            >
              <h3 className="text-lg font-bold text-slate-900 text-left group-hover:text-indigo-600 transition">
                {translations[language].roleSelect.user}
              </h3>
              <p className="text-sm text-slate-600 text-left mt-1">{translations[language].roleSelect.userDesc}</p>
            </button>

            <button
              onClick={() => setSelectedRole("admin")}
              className="w-full p-4 border-2 border-slate-200 rounded-lg hover:border-purple-600 hover:bg-purple-50 transition-all group"
            >
              <h3 className="text-lg font-bold text-slate-900 text-left group-hover:text-purple-600 transition">
                {translations[language].roleSelect.admin}
              </h3>
              <p className="text-sm text-slate-600 text-left mt-1">{translations[language].roleSelect.adminDesc}</p>
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!selectedRole) {
      setError("Please select a role")
      setIsLoading(false)
      return
    }

    if (login(email, password, selectedRole)) {
      setTimeout(() => {
        if (selectedRole === "admin") {
          router.push("/admin")
        } else {
          router.push("/user")
        }
        onClose()
      }, 500)
    } else {
      setError(
        language === "en"
          ? "Invalid credentials. Check demo credentials in login page."
          : "अमान्य क्रेडेंशियल्स। लॉगिन पेज पर डेमो क्रेडेंशियल्स देखें।",
      )
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 relative shadow-2xl animate-fade-in">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition">
          <X size={24} />
        </button>

        <button
          onClick={() => {
            setSelectedRole(null)
            setEmail("")
            setPassword("")
            setError("")
          }}
          className="text-sm text-slate-600 hover:text-slate-900 mb-4"
        >
          ← {language === "en" ? "Back" : "वापस"}
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.title}</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 text-red-800 text-sm">{error}</div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t.email}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t.password}</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-200"
            />
            <label htmlFor="remember" className="ml-2 text-sm text-gray-700">
              {t.remember}
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition disabled:opacity-50 mt-6"
          >
            {isLoading ? (language === "en" ? "Signing in..." : "साइन इन हो रहा है...") : t.submit}
          </button>
        </form>
      </div>
    </div>
  )
}
