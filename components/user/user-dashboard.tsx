"use client"

import { TrendingUp, Zap, DollarSign, Calendar } from "lucide-react"

interface UserDashboardProps {
  userTier: "Starter" | "Professional" | "Premium"
}

const tierColors = {
  Starter: "from-blue-600 to-cyan-600",
  Professional: "from-purple-600 to-indigo-600",
  Premium: "from-amber-500 to-orange-600",
}

export default function UserDashboard({ userTier }: UserDashboardProps) {
  const stats = [
    { label: "Active Services", value: "8", icon: Zap, color: "from-indigo-600 to-purple-600" },
    { label: "Earnings (30d)", value: "$2,340", icon: DollarSign, color: "from-green-600 to-emerald-600" },
    { label: "Bookings", value: "24", icon: Calendar, color: "from-blue-600 to-cyan-600" },
    { label: "Rating", value: "4.9", icon: TrendingUp, color: "from-pink-600 to-rose-600" },
  ]

  return (
    <div className="space-y-8">
      {/* Tier Banner */}
      <div className={`bg-gradient-to-r ${tierColors[userTier]} rounded-lg p-8 text-white shadow-lg`}>
        <h1 className="text-3xl font-bold mb-2">Welcome to {userTier} Plan!</h1>
        <p className="text-white/90 mb-4">
          {userTier === "Premium" && "Unlock unlimited potential with advanced features and priority support"}
          {userTier === "Professional" && "Scale your business with professional tools and analytics"}
          {userTier === "Starter" && "Get started with essential features for your services"}
        </p>
        <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
          Manage Subscription
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-white rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-shadow"
            >
              <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg w-fit mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-slate-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <h3 className="text-lg font-bold mb-3">Recent Bookings</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors">
                <p className="font-medium text-slate-900">Web Development Project</p>
                <p className="text-sm text-slate-600">In Progress</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <h3 className="text-lg font-bold mb-3">Premium Features</h3>
          <ul className="space-y-2 text-sm">
            {userTier === "Premium" && (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Unlimited Services</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Priority Support 24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Advanced Analytics</span>
                </li>
              </>
            )}
            {userTier === "Professional" && (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Up to 10 Services</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Email Support</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Basic Analytics</span>
                </li>
              </>
            )}
            {userTier === "Starter" && (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Up to 3 Services</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Email Support</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Community Access</span>
                </li>
              </>
            )}
          </ul>
        </div>

        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <h3 className="text-lg font-bold mb-3">Quick Stats</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Completion Rate</span>
              <span className="font-bold text-slate-900">98%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: "98%" }}></div>
            </div>
            <div className="flex justify-between mt-4">
              <span className="text-slate-600">Response Time</span>
              <span className="font-bold text-slate-900">&lt;2 hours</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: "85%" }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
