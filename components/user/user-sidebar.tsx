"use client"

import { LayoutDashboard, User, Zap, Calendar, CreditCard, Settings } from "lucide-react"

interface UserSidebarProps {
  activeTab: string
  onTabChange: (tab: any) => void
  isOpen: boolean
  userTier: "Starter" | "Professional" | "Premium"
}

const tierColors = {
  Starter: "bg-blue-100 text-blue-700 border-blue-300",
  Professional: "bg-purple-100 text-purple-700 border-purple-300",
  Premium: "bg-amber-100 text-amber-700 border-amber-300",
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "Profile", icon: User },
  { id: "services", label: "My Services", icon: Zap },
  { id: "bookings", label: "Bookings", icon: Calendar },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "billing", label: "Billing", icon: Settings },
]

export default function UserSidebar({ activeTab, onTabChange, isOpen, userTier }: UserSidebarProps) {
  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-0 md:w-64"
      } bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 overflow-hidden hidden md:flex flex-col`}
    >
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold bg-gradient-text">Seva-Vinimay</h1>
        <p className="text-xs text-slate-400 mt-1">User Portal</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-700/50"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className={`border rounded-lg p-3 text-center ${tierColors[userTier]}`}>
          <p className="text-xs font-medium opacity-80">Your Plan</p>
          <p className="text-sm font-bold mt-1">{userTier}</p>
        </div>
      </div>
    </aside>
  )
}
