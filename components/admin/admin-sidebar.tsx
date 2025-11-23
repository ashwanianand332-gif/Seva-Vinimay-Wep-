"use client"

import { LayoutDashboard, Users, Zap, BarChart3, CreditCard, SettingsIcon } from "lucide-react"

interface AdminSidebarProps {
  activeTab: string
  onTabChange: (tab: any) => void
  isOpen: boolean
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: Users },
  { id: "services", label: "Services", icon: Zap },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "settings", label: "Settings", icon: SettingsIcon },
]

export default function AdminSidebar({ activeTab, onTabChange, isOpen }: AdminSidebarProps) {
  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-0 md:w-64"
      } bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 overflow-hidden hidden md:flex flex-col`}
    >
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold bg-gradient-text">Seva-Vinimay</h1>
        <p className="text-xs text-slate-400 mt-1">Admin Panel</p>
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
        <div className="bg-indigo-600/20 border border-indigo-400/30 rounded-lg p-3 text-center">
          <p className="text-xs text-indigo-300">Premium Admin Account</p>
          <p className="text-sm font-semibold text-white mt-1">admin@seva.com</p>
        </div>
      </div>
    </aside>
  )
}
