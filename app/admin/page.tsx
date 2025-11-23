"use client"

import { useState } from "react"
import AdminHeader from "@/components/admin/admin-header"
import AdminSidebar from "@/components/admin/admin-sidebar"
import AdminStats from "@/components/admin/admin-stats"
import AdminCharts from "@/components/admin/admin-charts"
import AdminUsers from "@/components/admin/admin-users"
import AdminServices from "@/components/admin/admin-services"

type AdminTab = "dashboard" | "users" | "services" | "analytics" | "payments" | "settings"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-slate-50">
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} isOpen={sidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto animate-fade-in">
          <div className="p-4 md:p-8">
            {activeTab === "dashboard" && (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                  <p className="text-slate-600 mt-1">Welcome back, Admin! Here's your platform overview.</p>
                </div>
                <AdminStats />
                <AdminCharts />
              </>
            )}

            {activeTab === "users" && <AdminUsers />}
            {activeTab === "services" && <AdminServices />}

            {activeTab === "analytics" && (
              <div className="bg-white rounded-lg p-8 border border-slate-200 animate-fade-in">
                <h2 className="text-2xl font-bold mb-4">Analytics & Reports</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="font-semibold text-slate-900 mb-2">Platform Growth</p>
                    <p className="text-3xl font-bold text-indigo-600">+45%</p>
                    <p className="text-sm text-slate-600 mt-1">Year over year growth</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="font-semibold text-slate-900 mb-2">User Retention</p>
                    <p className="text-3xl font-bold text-green-600">89%</p>
                    <p className="text-sm text-slate-600 mt-1">Monthly active users</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "payments" && (
              <div className="bg-white rounded-lg p-8 border border-slate-200 animate-fade-in">
                <h2 className="text-2xl font-bold mb-4">Payment Management</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                    <span className="font-semibold text-slate-900">Total Revenue (30d)</span>
                    <span className="text-2xl font-bold text-green-600">$156,820</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                    <span className="font-semibold text-slate-900">Pending Payouts</span>
                    <span className="text-2xl font-bold text-orange-600">$28,450</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="bg-white rounded-lg p-8 border border-slate-200 animate-fade-in">
                <h2 className="text-2xl font-bold mb-4">Platform Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">Platform Name</label>
                    <input
                      type="text"
                      defaultValue="Seva-Vinimay"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">Support Email</label>
                    <input
                      type="email"
                      defaultValue="support@seva.com"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                    Save Settings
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
