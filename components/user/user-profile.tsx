import { Shield } from "lucide-react"

interface UserProfileProps {
  userTier: "Starter" | "Professional" | "Premium"
}

export default function UserProfile({ userTier }: UserProfileProps) {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg p-8 border border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full"></div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Premium User</h2>
            <p className="text-slate-600 mt-1">premium@user.com</p>
            <div className="mt-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Verified & Trusted</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
            <input
              type="text"
              defaultValue="Premium User"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
            <input
              type="email"
              defaultValue="premium@user.com"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
            <input
              type="tel"
              defaultValue="+91 98765 43210"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
            <input
              type="text"
              defaultValue="New York, USA"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
        </div>

        <button className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
          Save Changes
        </button>
      </div>

      {/* Professional Info */}
      <div className="bg-white rounded-lg p-8 border border-slate-200">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Professional Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Bio</label>
            <textarea
              defaultValue="Experienced professional with 5+ years in web development and digital services."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 h-24"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Skills</label>
            <div className="flex flex-wrap gap-2">
              {["Web Dev", "Design", "Consulting", "Marketing"].map((skill) => (
                <span key={skill} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
