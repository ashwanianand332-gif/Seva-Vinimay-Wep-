"use client"

import { useRouter } from "next/navigation"
import { Bell, Settings, MessageSquare, LogOut, Menu } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface UserHeaderProps {
  onMenuClick: () => void
  userTier: "Starter" | "Professional" | "Premium"
}

const tierColors = {
  Starter: "from-blue-500 to-cyan-500",
  Professional: "from-purple-500 to-indigo-500",
  Premium: "from-amber-400 to-orange-500",
}

export default function UserHeader({ onMenuClick, userTier }: UserHeaderProps) {
  const router = useRouter()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="font-bold text-slate-900">Welcome Back!</h2>
          <p className={`text-xs font-semibold bg-gradient-to-r ${tierColors[userTier]} bg-clip-text text-transparent`}>
            {userTier} Member
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-lg relative">
          <Bell className="w-6 h-6 text-slate-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 hover:bg-slate-100 rounded-lg">
          <MessageSquare className="w-6 h-6 text-slate-600" />
        </button>
        <button className="p-2 hover:bg-slate-100 rounded-lg">
          <Settings className="w-6 h-6 text-slate-600" />
        </button>
        <button
          onClick={handleLogout}
          className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-red-600 transition-colors"
          title="Logout"
        >
          <LogOut className="w-6 h-6" />
        </button>
      </div>
    </header>
  )
}
