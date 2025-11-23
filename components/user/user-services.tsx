import { Zap, Edit, Trash2, Eye, Plus } from "lucide-react"

interface UserServicesProps {
  userTier: "Starter" | "Professional" | "Premium"
}

const services = [
  { id: 1, name: "Web Development", category: "Development", price: "$500-$5000", rating: 4.9, bookings: 42 },
  { id: 2, name: "UI/UX Design", category: "Design", price: "$300-$2000", rating: 4.8, bookings: 28 },
  { id: 3, name: "Business Consulting", category: "Consulting", price: "$200-$1500", rating: 4.7, bookings: 15 },
]

export default function UserServices({ userTier }: UserServicesProps) {
  const maxServices = {
    Starter: 3,
    Professional: 10,
    Premium: 99,
  }

  const canAddMore = services.length < maxServices[userTier]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">My Services</h2>
          <p className="text-slate-600 text-sm mt-1">
            {services.length} of {maxServices[userTier]} services
          </p>
        </div>
        {canAddMore && (
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Service
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="h-32 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-slate-900">{service.name}</h3>
                <Zap className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="text-sm text-slate-600 mb-4">{service.category}</p>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Price Range:</span>
                  <span className="font-semibold text-slate-900">{service.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Rating:</span>
                  <span className="font-semibold text-slate-900">⭐ {service.rating}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Bookings:</span>
                  <span className="font-semibold text-slate-900">{service.bookings}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 p-2 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center gap-1">
                  <Eye className="w-4 h-4 text-slate-600" />
                  <span className="text-xs font-medium text-slate-600">View</span>
                </button>
                <button className="flex-1 p-2 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center gap-1">
                  <Edit className="w-4 h-4 text-slate-600" />
                  <span className="text-xs font-medium text-slate-600">Edit</span>
                </button>
                <button className="flex-1 p-2 hover:bg-red-100 rounded-lg transition-colors flex items-center justify-center gap-1">
                  <Trash2 className="w-4 h-4 text-red-600" />
                  <span className="text-xs font-medium text-red-600">Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
