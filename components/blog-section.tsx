interface BlogSectionProps {
  language: "en" | "hi"
}

const blogPosts = [
  {
    id: 1,
    title: {
      en: "How to Start Your Service Exchange Journey",
      hi: "अपनी सेवा विनिमय यात्रा कैसे शुरू करें",
    },
    excerpt: {
      en: "Learn the best practices for launching your services on Seva-Vinimay platform.",
      hi: "Seva-Vinimay प्लेटफॉर्म पर अपनी सेवाओं को लॉन्च करने के लिए सर्वोत्तम प्रथाएं जानें।",
    },
    date: "Feb 15, 2025",
    category: "Guide",
    image: "/business-guide-tutorial.jpg",
  },
  {
    id: 2,
    title: {
      en: "Success Stories from Global Entrepreneurs",
      hi: "वैश्विक उद्यमियों से सफलता की कहानियां",
    },
    excerpt: {
      en: "Discover how businesses are scaling globally using Seva-Vinimay.",
      hi: "खोजें कि कैसे व्यवसाय Seva-Vinimay का उपयोग करके विश्वव्यापी स्तर पर बढ़ रहे हैं।",
    },
    date: "Feb 10, 2025",
    category: "Success",
    image: "/success-startup-growth.jpg",
  },
  {
    id: 3,
    title: {
      en: "Maximizing Your Earnings on the Platform",
      hi: "प्लेटफॉर्म पर अपनी कमाई को अधिकतम करना",
    },
    excerpt: {
      en: "Tips and tricks to increase your service bookings and revenue.",
      hi: "अपनी सेवा बुकिंग और राजस्व बढ़ाने के लिए सुझाव और तरकीबें।",
    },
    date: "Feb 5, 2025",
    category: "Tips",
    image: "/revenue-earning-money.jpg",
  },
]

export default function BlogSection({ language }: BlogSectionProps) {
  const title = language === "en" ? "Latest Blog Posts" : "नवीनतम ब्लॉग पोस्ट"
  const subtitle =
    language === "en"
      ? "Learn from our expert guides and success stories"
      : "हमारे विशेषज्ञ गाइड और सफलता की कहानियों से सीखें"

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-lg text-slate-600">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-slate-50 rounded-lg overflow-hidden hover:shadow-lg transition-all hover:scale-105 cursor-pointer group"
            >
              <div className="h-40 bg-slate-200 overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title[language]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-500">{post.date}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {post.title[language]}
                </h3>
                <p className="text-slate-600 text-sm mb-4">{post.excerpt[language]}</p>
                <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm">
                  {language === "en" ? "Read More →" : "और पढ़ें →"}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
