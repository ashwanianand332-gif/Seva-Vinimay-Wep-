"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import HeroCarousel from "@/components/hero-carousel"
import StatsSection from "@/components/stats-section"
import FeaturesSection from "@/components/features-section"
import ServicesSection from "@/components/services-section"
import PricingSection from "@/components/pricing-section"
import BlogSection from "@/components/blog-section"
import TeamSection from "@/components/team-section"
import TestimonialSection from "@/components/testimonial-section"
import MissionSection from "@/components/mission-section"
import NewsSection from "@/components/news-section"
import FAQSection from "@/components/faq-section"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"
import { useAuth } from "@/lib/auth-context"

export default function Home() {
  const [authModal, setAuthModal] = useState<"login" | "signup" | null>(null)
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const userLang = navigator.language.startsWith("hi") ? "hi" : "en"
    setLanguage(userLang)
  }, [])

  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        router.push("/admin")
      } else if (user.role === "user") {
        router.push("/user")
      }
    }
  }, [user, router])

  return (
    <main className="overflow-hidden">
      <Header onAuthClick={(type) => setAuthModal(type)} language={language} onLanguageChange={setLanguage} />
      <HeroCarousel onGetStarted={() => setAuthModal("signup")} language={language} />
      <StatsSection language={language} />
      <FeaturesSection language={language} />
      <ServicesSection language={language} />
      <PricingSection language={language} />
      <BlogSection language={language} />
      <TeamSection language={language} />
      <TestimonialSection language={language} />
      <MissionSection language={language} />
      <NewsSection language={language} />
      <FAQSection language={language} />
      <Footer language={language} onContactClick={() => setAuthModal("signup")} />
      <AuthModal type={authModal} onClose={() => setAuthModal(null)} language={language} />
    </main>
  )
}
