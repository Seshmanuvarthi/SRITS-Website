import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";

const posts = [
  {
    title: "10 Key Trends Shaping Enterprise Software in 2025",
    excerpt: "From AI-native applications to composable architectures, we break down the technology shifts every CTO needs to know about this year.",
    category: "Technology Trends",
    author: "Sravan Kumar",
    date: "April 15, 2025",
    readTime: "6 min read",
    color: "bg-blue-50 border-blue-100",
    labelColor: "text-blue-600 bg-blue-100",
  },
  {
    title: "Why Your Business Needs a Mobile-First Strategy in 2025",
    excerpt: "With over 60% of web traffic now coming from mobile devices, ignoring mobile-first design is no longer an option — it's a competitive liability.",
    category: "Mobile Development",
    author: "Aakash Patel",
    date: "April 8, 2025",
    readTime: "5 min read",
    color: "bg-green-50 border-green-100",
    labelColor: "text-green-600 bg-green-100",
  },
  {
    title: "Cloud Cost Optimization: How We Saved a Client 40% on AWS Bills",
    excerpt: "A practical case study on how right-sizing instances, reserved capacity planning, and smart auto-scaling dramatically reduced cloud spend.",
    category: "Cloud Solutions",
    author: "Kiran Babu",
    date: "March 30, 2025",
    readTime: "8 min read",
    color: "bg-orange-50 border-orange-100",
    labelColor: "text-orange-600 bg-orange-100",
  },
  {
    title: "Building Secure APIs: Our Security-First Development Process",
    excerpt: "A deep dive into how we integrate security into every step of API development — from authentication design to penetration testing and monitoring.",
    category: "Cybersecurity",
    author: "Neha Singh",
    date: "March 20, 2025",
    readTime: "7 min read",
    color: "bg-red-50 border-red-100",
    labelColor: "text-red-600 bg-red-100",
  },
  {
    title: "From Idea to App Store: Our Flutter Development Process",
    excerpt: "We walk through the complete journey of building a cross-platform mobile app — from discovery and wireframing to deployment and post-launch support.",
    category: "Mobile Development",
    author: "Aakash Patel",
    date: "March 10, 2025",
    readTime: "9 min read",
    color: "bg-purple-50 border-purple-100",
    labelColor: "text-purple-600 bg-purple-100",
  },
  {
    title: "How AI is Transforming Business Operations in 2025",
    excerpt: "Practical AI use cases that are delivering real ROI for businesses — from intelligent document processing to predictive maintenance and customer service automation.",
    category: "AI & Data",
    author: "Divya Nair",
    date: "February 28, 2025",
    readTime: "6 min read",
    color: "bg-indigo-50 border-indigo-100",
    labelColor: "text-indigo-600 bg-indigo-100",
  },
];

const newsletters = [
  { title: "April 2025 Newsletter", date: "April 1, 2025", size: "PDF — 2.4 MB" },
  { title: "March 2025 Newsletter", date: "March 1, 2025", size: "PDF — 1.9 MB" },
  { title: "February 2025 Newsletter", date: "February 1, 2025", size: "PDF — 2.1 MB" },
];

export default function Blog() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">Insights</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Blog & <span className="text-orange-500">Newsletters</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Technology insights, case studies, and industry perspectives from the Sravan IT Solutions team.
          </p>
        </div>
      </section>

      {/* Blog posts */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Latest Posts</p>
            <h2 className="text-3xl font-bold text-slate-900">From Our Blog</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => (
              <div
                key={post.title}
                className={`bg-white border ${post.color} rounded-2xl overflow-hidden card-hover group`}
              >
                {/* Color accent bar */}
                <div className="h-1 bg-orange-500 w-full" />
                <div className="p-6">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${post.labelColor} mb-3 inline-block`}>
                    {post.category}
                  </span>
                  <h3 className="text-slate-900 font-bold text-lg mb-3 leading-tight group-hover:text-orange-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">{post.date}</span>
                    <span className="text-orange-500 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletters */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Monthly Updates</p>
            <h2 className="text-3xl font-bold text-white">Company Newsletters</h2>
          </div>
          <div className="space-y-4">
            {newsletters.map((n) => (
              <div
                key={n.title}
                className="bg-slate-800 border border-slate-700 hover:border-orange-500 rounded-2xl p-6 flex items-center justify-between transition-colors card-hover group"
              >
                <div>
                  <h3 className="text-white font-semibold">{n.title}</h3>
                  <p className="text-slate-400 text-sm mt-0.5">{n.date} · {n.size}</p>
                </div>
                <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2">
                  Download <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay in the Loop</h2>
          <p className="text-orange-100 mb-8">Get our monthly newsletter with the latest tech insights and company updates delivered to your inbox.</p>
          <div className="flex gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-orange-600 font-bold px-5 py-3 rounded-xl hover:bg-orange-50 transition-colors flex-shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
