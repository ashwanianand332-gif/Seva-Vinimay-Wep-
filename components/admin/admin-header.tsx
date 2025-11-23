"use client"

import { useRouter } from "next/navigation"
import { Menu, Bell, Search, Settings, LogOut } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface AdminHeaderProps {
  onMenuClick: () => void
}

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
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
        <div className="hidden md:flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Search className="w-5 h-5 text-slate-500" />
          <input type="text" placeholder="Search..." className="bg-transparent outline-none w-48 text-sm" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-lg relative">
          <Bell className="w-6 h-6 text-slate-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 hover:bg-slate-100 rounded-lg">
          <Settings className="w-6 h-6 text-slate-600" />
        </button>
        <div className="hidden md:flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full"></div>
          <span className="font-semibold text-slate-900">{user?.name || "Admin User"}</span>
        </div>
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
