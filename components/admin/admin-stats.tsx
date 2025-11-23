import { TrendingUp, Users, Zap, DollarSign } from "lucide-react"

const stats = [
  {
    label: "Total Users",
    value: "12,543",
    change: "+15%",
    icon: Users,
    color: "from-blue-600 to-cyan-600",
  },
  {
    label: "Active Services",
    value: "3,821",
    change: "+8%",
    icon: Zap,
    color: "from-indigo-600 to-purple-600",
  },
  {
    label: "Revenue (30d)",
    value: "$45,230",
    change: "+23%",
    icon: DollarSign,
    color: "from-green-600 to-emerald-600",
  },
  {
    label: "Conversion Rate",
    value: "3.8%",
    change: "+2.1%",
    icon: TrendingUp,
    color: "from-pink-600 to-rose-600",
  },
]

export default function AdminStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={index}
            className="bg-white rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-green-600">{stat.change}</span>
            </div>
            <p className="text-slate-600 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
          </div>
        )
      })}
    </div>
  )
}
