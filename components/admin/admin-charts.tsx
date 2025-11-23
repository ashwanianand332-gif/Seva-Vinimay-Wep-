"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const userGrowthData = [
  { month: "Jan", users: 400, revenue: 2400 },
  { month: "Feb", users: 600, revenue: 2210 },
  { month: "Mar", users: 800, revenue: 2290 },
  { month: "Apr", users: 1100, revenue: 2000 },
  { month: "May", users: 1500, revenue: 2181 },
  { month: "Jun", users: 2100, revenue: 2500 },
]

const serviceData = [
  { name: "Web Dev", count: 2340 },
  { name: "Design", count: 1890 },
  { name: "Marketing", count: 1456 },
  { name: "Content", count: 1098 },
  { name: "Consulting", count: 985 },
]

export default function AdminCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* User Growth */}
      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">User Growth & Revenue</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={userGrowthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="users" stroke="#4f46e5" strokeWidth={2} />
            <Line type="monotone" dataKey="revenue" stroke="#14b8a6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Services Distribution */}
      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Services Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={serviceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#4f46e5" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
