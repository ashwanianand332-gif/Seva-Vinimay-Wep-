"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface HeroCarouselProps {
  language: "en" | "hi"
  onGetStarted: () => void
}

export default function HeroCarousel({ language, onGetStarted }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: language === "en" ? "Connect Globally" : "विश्वव्यापी कनेक्ट करें",
      subtitle:
        language === "en"
          ? "Exchange expertise with verified professionals worldwide"
          : "विश्वव्यापी सत्यापित पेशेवरों के साथ विशेषज्ञता का आदान-प्रदान करें",
      color: "from-indigo-600 to-purple-600",
      image: "/global-network-professionals.jpg",
    },
    {
      id: 2,
      title: language === "en" ? "Start Your Startup" : "अपना स्टार्टअप शुरू करें",
      subtitle:
        language === "en"
          ? "Access premium resources for international businesses"
          : "अंतर्राष्ट्रीय व्यवसायों के लिए प्रीमियम संसाधन प्राप्त करें",
      color: "from-teal-500 to-cyan-500",
      image: "/startup-innovation-business.jpg",
    },
    {
      id: 3,
      title: language === "en" ? "Grow Together" : "एक साथ बढ़ें",
      subtitle:
        language === "en"
          ? "Join 50,000+ professionals in the global exchange network"
          : "वैश्विक विनिमय नेटवर्क में 50,000+ पेशेवरों के साथ शामिल हों",
      color: "from-pink-500 to-rose-500",
      image: "/team-collaboration-growth.jpg",
    },
    {
      id: 4,
      title: language === "en" ? "Secure & Verified" : "सुरक्षित और सत्यापित",
      subtitle:
        language === "en"
          ? "All transactions protected with enterprise-grade security"
          : "सभी लेनदेन एंटरप्राइज-ग्रेड सुरक्षा से सुरक्षित हैं",
      color: "from-blue-600 to-indigo-600",
      image: "/security-protection-verified.jpg",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
          }`}
        >
          <img
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-60`} />
          <div className="absolute inset-0 bg-black/30" />

          <div className="relative h-full flex items-center justify-center text-center px-4">
            <div className="max-w-3xl mx-auto animate-fade-in-slide">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-balance">{slide.title}</h1>
              <p className="text-lg md:text-2xl text-white/90 mb-8 text-balance">{slide.subtitle}</p>
              <button
                onClick={onGetStarted}
                className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-slate-100 transition-colors text-lg hover:scale-105 transform"
              >
                {language === "en" ? "Get Started Free" : "निःशुल्क शुरू करें"}
              </button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 p-3 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 p-3 rounded-full transition-colors"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-white w-8" : "bg-white/50 hover:bg-white/70 w-3"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
