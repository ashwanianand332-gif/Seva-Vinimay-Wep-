"use client"

import { useEffect, useState } from "react"

interface StatsSectionProps {
  language: "en" | "hi"
}

const statsData = [
  { label: "Global Users", value: "50,000+", icon: "👥" },
  { label: "Services Available", value: "500+", icon: "⚙️" },
  { label: "Countries", value: "150+", icon: "🌍" },
  { label: "Success Rate", value: "98%", icon: "✅" },
]

export default function StatsSection({ language }: StatsSectionProps) {
  const [counts, setCounts] = useState(statsData.map(() => 0))

  useEffect(() => {
    const targets = [50000, 500, 150, 98]
    const intervals = targets.map((target, idx) =>
      setInterval(() => {
        setCounts((prev) => {
          const newCounts = [...prev]
          if (newCounts[idx] < target) {
            newCounts[idx] = Math.min(newCounts[idx] + Math.ceil(target / 50), target)
          }
          return newCounts
        })
      }, 30),
    )

    return () => intervals.forEach(clearInterval)
  }, [])

  return (
    <section className="py-16 bg-gradient-to-r from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, idx) => (
            <div key={idx} className="text-center animate-fade-in-slide" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="text-5xl md:text-6xl mb-4">{stat.icon}</div>
              <h3 className="text-4xl md:text-5xl font-bold text-indigo-600 mb-2">
                {counts[idx]}
                {idx === 3 ? "" : "+"}
              </h3>
              <p className="text-slate-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
