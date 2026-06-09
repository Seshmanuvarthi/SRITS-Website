import Link from "next/link";
import { ArrowRight, Globe, ExternalLink } from "lucide-react";

const sisterCompanies = [
  {
    name: "Sister Company 1",
    tagline: "Details Coming Soon",
    description: "More information about this company and its services will be available shortly. Stay tuned for updates.",
    domain: "Technology & IT Services",
    color: "from-blue-900 to-slate-900",
    placeholder: true,
  },
  {
    name: "Sister Company 2",
    tagline: "Details Coming Soon",
    description: "More information about this company and its services will be available shortly. Stay tuned for updates.",
    domain: "Infrastructure & Solutions",
    color: "from-purple-900 to-slate-900",
    placeholder: true,
  },
  {
    name: "Sister Company 3",
    tagline: "Details Coming Soon",
    description: "More information about this company and its services will be available shortly. Stay tuned for updates.",
    domain: "Business Services",
    color: "from-teal-900 to-slate-900",
    placeholder: true,
  },
  {
    name: "Sister Company 4",
    tagline: "Details Coming Soon",
    description: "More information about this company and its services will be available shortly. Stay tuned for updates.",
    domain: "Digital Solutions",
    color: "from-orange-900 to-slate-900",
    placeholder: true,
  },
];

export default function SisterCompanies() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">
            The Sravan Group
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Our Sister <span className="text-orange-500">Companies</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            The Sravan Group is home to a family of companies spanning technology, services, and innovation. Together, we deliver comprehensive solutions across industries.
          </p>
        </div>
      </section>

      {/* Companies Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
              Our Network
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Part of a Larger Family
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Full company details and websites will be listed here soon. Watch this space.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {sisterCompanies.map((company) => (
              <div
                key={company.name}
                className={`bg-gradient-to-br ${company.color} rounded-2xl p-8 border border-slate-700 hover:border-orange-500 transition-colors group`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Globe className="w-7 h-7 text-orange-400" />
                  </div>
                  {!company.placeholder && (
                    <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-orange-400 transition-colors" />
                  )}
                </div>
                <p className="text-xs text-orange-400 font-semibold uppercase tracking-widest mb-2">
                  {company.domain}
                </p>
                <h3 className="text-white font-bold text-2xl mb-2">{company.name}</h3>
                <p className="text-orange-300 text-sm font-medium mb-4">{company.tagline}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{company.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Interested in Working with the Sravan Group?
          </h2>
          <p className="text-orange-100 mb-8">
            Get in touch with us to learn how our group of companies can deliver end-to-end solutions for your business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors"
          >
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
