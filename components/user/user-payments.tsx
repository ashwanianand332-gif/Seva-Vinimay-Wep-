import { DollarSign, TrendingUp, Download } from "lucide-react"

interface UserPaymentsProps {
  userTier: "Starter" | "Professional" | "Premium"
}

const transactions = [
  { id: 1, type: "Earning", amount: "$450", service: "Web Development", date: "2025-02-10", status: "Completed" },
  { id: 2, type: "Earning", amount: "$320", service: "UI Design", date: "2025-02-08", status: "Completed" },
  { id: 3, type: "Earning", amount: "$180", service: "Consulting", date: "2025-02-05", status: "Completed" },
]

export default function UserPayments({ userTier }: UserPaymentsProps) {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm mb-1">Total Earnings</p>
              <p className="text-3xl font-bold text-slate-900">$2,340</p>
            </div>
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-xs text-slate-600">Last 30 days</p>
        </div>

        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm mb-1">Pending Payments</p>
              <p className="text-3xl font-bold text-slate-900">$450</p>
            </div>
            <TrendingUp className="w-6 h-6 text-yellow-600" />
          </div>
          <p className="text-xs text-slate-600">Will be credited soon</p>
        </div>

        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm mb-1">Bank Account</p>
              <p className="text-lg font-bold text-slate-900">Connected</p>
            </div>
            <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-xs text-slate-600">Auto-payout enabled</p>
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-900">Recent Transactions</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-3 font-semibold text-slate-700">Type</th>
                <th className="text-left px-6 py-3 font-semibold text-slate-700">Service</th>
                <th className="text-left px-6 py-3 font-semibold text-slate-700">Amount</th>
                <th className="text-left px-6 py-3 font-semibold text-slate-700">Date</th>
                <th className="text-left px-6 py-3 font-semibold text-slate-700">Status</th>
                <th className="text-left px-6 py-3 font-semibold text-slate-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((trans) => (
                <tr key={trans.id} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      {trans.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">{trans.service}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">{trans.amount}</td>
                  <td className="px-6 py-4 text-slate-600">{trans.date}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      {trans.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      <span className="text-xs font-semibold">Invoice</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
