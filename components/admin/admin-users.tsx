import { Search, Edit, Trash2, CheckCircle } from "lucide-react"

const users = [
  { id: 1, name: "John Premium", email: "premium@user.com", tier: "Premium", status: "Active", joined: "2025-01-15" },
  {
    id: 2,
    name: "Sarah Professional",
    email: "professional@user.com",
    tier: "Professional",
    status: "Active",
    joined: "2025-01-10",
  },
  { id: 3, name: "Mike Starter", email: "starter@user.com", tier: "Starter", status: "Active", joined: "2025-01-20" },
  { id: 4, name: "Emily Gold", email: "emily@example.com", tier: "Premium", status: "Inactive", joined: "2024-12-01" },
  {
    id: 5,
    name: "David Silver",
    email: "david@example.com",
    tier: "Professional",
    status: "Active",
    joined: "2025-01-05",
  },
]

export default function AdminUsers() {
  return (
    <div className="bg-white rounded-lg border border-slate-200">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-900">User Management</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            Add User
          </button>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Search className="w-5 h-5 text-slate-500" />
          <input type="text" placeholder="Search users..." className="bg-transparent outline-none flex-1" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Name</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Email</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Tier</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Status</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Joined</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{user.name}</td>
                <td className="px-6 py-4 text-slate-600">{user.email}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                    {user.tier}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className={user.status === "Active" ? "text-green-600" : "text-slate-600"}>
                      {user.status}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600 text-sm">{user.joined}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                      <Edit className="w-4 h-4 text-slate-600" />
                    </button>
                    <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
