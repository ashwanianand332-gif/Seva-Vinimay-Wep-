import { Search, Eye, Edit, Trash2, Star } from "lucide-react"

const services = [
  { id: 1, name: "Web Development", category: "Development", providers: 234, rating: 4.8, status: "Active" },
  { id: 2, name: "UI/UX Design", category: "Design", providers: 189, rating: 4.9, status: "Active" },
  { id: 3, name: "Digital Marketing", category: "Marketing", providers: 156, rating: 4.7, status: "Active" },
  { id: 4, name: "Content Writing", category: "Content", providers: 143, rating: 4.6, status: "Active" },
  { id: 5, name: "Business Consulting", category: "Consulting", providers: 98, rating: 4.8, status: "Active" },
]

export default function AdminServices() {
  return (
    <div className="bg-white rounded-lg border border-slate-200">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-900">Services Management</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            Add Service
          </button>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Search className="w-5 h-5 text-slate-500" />
          <input type="text" placeholder="Search services..." className="bg-transparent outline-none flex-1" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Service Name</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Category</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Providers</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Rating</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Status</th>
              <th className="text-left px-6 py-3 font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{service.name}</td>
                <td className="px-6 py-4 text-slate-600">{service.category}</td>
                <td className="px-6 py-4 font-medium text-slate-900">{service.providers}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-slate-900">{service.rating}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {service.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                      <Eye className="w-4 h-4 text-slate-600" />
                    </button>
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
