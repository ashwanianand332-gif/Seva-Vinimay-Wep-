"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import UserHeader from "@/components/user/user-header"
import UserSidebar from "@/components/user/user-sidebar"
import UserDashboard from "@/components/user/user-dashboard"
import UserProfile from "@/components/user/user-profile"
import UserServices from "@/components/user/user-services"
import UserBookings from "@/components/user/user-bookings"
import UserPayments from "@/components/user/user-payments"

type UserTab = "dashboard" | "profile" | "services" | "bookings" | "payments" | "billing"

export default function UserPortal() {
  const [activeTab, setActiveTab] = useState<UserTab>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { user } = useAuth()
  const userTier = (user?.tier || "Premium") as "Starter" | "Professional" | "Premium"

  return (
    <div className="flex h-screen bg-slate-50">
      <UserSidebar activeTab={activeTab} onTabChange={setActiveTab} isOpen={sidebarOpen} userTier={userTier} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <UserHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} userTier={userTier} />

        <main className="flex-1 overflow-auto animate-fade-in">
          <div className="p-4 md:p-8">
            {activeTab === "dashboard" && <UserDashboard userTier={userTier} />}
            {activeTab === "profile" && <UserProfile userTier={userTier} />}
            {activeTab === "services" && <UserServices userTier={userTier} />}
            {activeTab === "bookings" && <UserBookings userTier={userTier} />}
            {activeTab === "payments" && <UserPayments userTier={userTier} />}
            {activeTab === "billing" && (
              <div className="bg-white rounded-lg p-8 border border-slate-200 animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">Billing & Subscription</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="font-semibold text-slate-900">Current Plan</p>
                    <p className="text-2xl font-bold text-indigo-600 mt-2">{userTier} - $49/month</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="font-semibold text-slate-900">Next Billing Date</p>
                    <p className="text-lg text-slate-700 mt-2">December 15, 2025</p>
                  </div>
                  <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                    Update Payment Method
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
