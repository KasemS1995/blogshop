"use client";

import Link from "next/link";

// Ad 1: Featured Banner Ad
export function FeaturedBannerAd() {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-1 shadow-xl">
      <div className="bg-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex-1">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-3">
            FEATURED
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Upgrade to Pro ✨
          </h3>
          <p className="text-gray-600 mb-4">
            Get unlimited posts, custom domains, and advanced analytics
          </p>
          <Link
            href="#"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all"
          >
            Start Free Trial
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
        <div className="flex-shrink-0">
          <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
            <svg className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// Ad 2: Newsletter Subscription Card
export function NewsletterAd() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">📧</span>
          <span className="text-sm font-medium text-blue-400">Weekly Newsletter</span>
        </div>

        <h3 className="text-2xl font-bold mb-2">Stay in the Loop</h3>
        <p className="text-gray-400 mb-6">
          Get the latest blog posts and tips delivered to your inbox every week.
        </p>

        <form className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition-colors whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-3">No spam, unsubscribe anytime. Join 5,000+ readers.</p>
      </div>
    </div>
  );
}

// Ad 3: Course/Resource Card
export function CourseAd() {
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative h-40 bg-gradient-to-br from-emerald-400 to-cyan-500">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-white/90 text-emerald-700 text-xs font-bold rounded-full">
            NEW
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Blogging Masterclass</h3>
        <p className="text-gray-600 text-sm mb-4">
          Learn how to grow your blog to 100K+ readers with our comprehensive course.
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-2xl font-bold text-gray-900">$49</span>
            <span className="text-gray-400 line-through">$99</span>
          </div>
          <Link
            href="#"
            className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors"
          >
            Enroll Now
          </Link>
        </div>
      </div>
    </div>
  );
}

// Ad 4: Sidebar Widget - Related Tools
export function ToolsWidgetAd() {
  const tools = [
    { name: "SEO Analyzer", icon: "🔍", desc: "Free tool" },
    { name: "Keyword Research", icon: "🎯", desc: "Find ideas" },
    { name: "Analytics", icon: "📊", desc: "Track growth" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-gray-900">Recommended Tools</h4>
        <span className="text-xs text-gray-400">Sponsored</span>
      </div>

      <div className="space-y-3">
        {tools.map((tool, index) => (
          <Link
            key={index}
            href="#"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
          >
            <span className="text-2xl">{tool.icon}</span>
            <div className="flex-1">
              <p className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                {tool.name}
              </p>
              <p className="text-xs text-gray-500">{tool.desc}</p>
            </div>
            <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>

      <Link
        href="#"
        className="mt-4 block text-center py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-colors"
      >
        View All Tools →
      </Link>
    </div>
  );
}

// Ad 5: Minimal Inline Banner
export function InlineBannerAd() {
  return (
    <Link
      href="#"
      className="block bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 hover:shadow-md transition-all group"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">☕</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-gray-900 group-hover:text-amber-700 transition-colors">
            Support Our Blog
          </p>
          <p className="text-sm text-gray-600">
            Buy us a coffee to keep the content coming ☕️
          </p>
        </div>
        <div className="hidden sm:block">
          <span className="px-4 py-2 bg-amber-500 text-white text-sm font-medium rounded-lg group-hover:bg-amber-600 transition-colors">
            Donate $5
          </span>
        </div>
      </div>
    </Link>
  );
}

// All Ads Container (for demo)
export default function AdsContainer() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Advertisement Components</h2>

      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">1. Featured Banner</p>
        <FeaturedBannerAd />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">2. Newsletter</p>
          <NewsletterAd />
        </div>

        <div className="space-y-4">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">3. Course/Resource</p>
          <CourseAd />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">4. Tools Widget</p>
          <ToolsWidgetAd />
        </div>

        <div className="md:col-span-2 space-y-4">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">5. Inline Banner</p>
          <InlineBannerAd />
        </div>
      </div>
    </div>
  );
}
