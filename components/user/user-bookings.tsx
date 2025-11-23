import { Calendar, Clock, Star } from "lucide-react"

interface UserBookingsProps {
  userTier: "Starter" | "Professional" | "Premium"
}

const bookings = [
  {
    id: 1,
    client: "John Doe",
    service: "Web Development",
    date: "2025-02-15",
    time: "2:00 PM",
    status: "Confirmed",
    rating: 5,
  },
  {
    id: 2,
    client: "Sarah Smith",
    service: "UI Design",
    date: "2025-02-20",
    time: "3:30 PM",
    status: "Pending",
    rating: null,
  },
  {
    id: 3,
    client: "Mike Johnson",
    service: "Consulting",
    date: "2025-02-25",
    time: "10:00 AM",
    status: "Completed",
    rating: 4.8,
  },
]

export default function UserBookings({ userTier }: UserBookingsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">My Bookings</h2>
        <p className="text-slate-600 text-sm mt-1">Manage your upcoming and past bookings</p>
      </div>

      <div className="space-y-4">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="bg-white rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 mb-2">{booking.service}</h3>
                <div className="space-y-1 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Client:</span>
                    <span>{booking.client}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{booking.time}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    booking.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : booking.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {booking.status}
                </span>
                {booking.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-slate-900">{booking.rating}</span>
                  </div>
                )}
                <button className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold">View Details →</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
