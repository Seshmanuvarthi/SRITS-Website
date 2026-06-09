import Link from "next/link";
import { ArrowRight, BarChart3, Smartphone, Globe, Cloud, Shield, Zap, Code2, TrendingUp } from "lucide-react";

const projects = [
  {
    title: "FinTrack Pro",
    category: "FinTech Web App",
    description: "A comprehensive financial tracking and analytics platform built for a leading NBFC. Features real-time dashboards, automated reporting, and multi-branch management.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    color: "from-blue-900 to-slate-900",
    icon: BarChart3,
    year: "2024",
  },
  {
    title: "MedConnect",
    category: "Healthcare Mobile App",
    description: "A telemedicine app connecting patients with doctors for video consultations, prescription management, and health record sharing across iOS and Android.",
    tags: ["Flutter", "Firebase", "WebRTC", "Node.js"],
    color: "from-green-900 to-slate-900",
    icon: Smartphone,
    year: "2024",
  },
  {
    title: "ShopSphere",
    category: "E-Commerce Platform",
    description: "A fully custom e-commerce platform for a fashion brand with advanced inventory management, AI-powered recommendations, and multi-vendor marketplace support.",
    tags: ["React", "Stripe", "MongoDB", "Redis"],
    color: "from-purple-900 to-slate-900",
    icon: Globe,
    year: "2023",
  },
  {
    title: "CloudOps Dashboard",
    category: "DevOps Internal Tool",
    description: "A centralized infrastructure monitoring and deployment dashboard for a logistics company, managing 200+ cloud resources across AWS and Azure.",
    tags: ["Kubernetes", "Terraform", "Grafana", "Python"],
    color: "from-orange-900 to-slate-900",
    icon: Cloud,
    year: "2023",
  },
  {
    title: "SecureVault",
    category: "Cybersecurity SaaS",
    description: "A SaaS platform providing SMEs with automated vulnerability scanning, compliance reporting, and real-time threat monitoring with zero configuration.",
    tags: ["Python", "React", "Docker", "PostgreSQL"],
    color: "from-red-900 to-slate-900",
    icon: Shield,
    year: "2023",
  },
  {
    title: "DataPulse",
    category: "Analytics Platform",
    description: "A self-service business intelligence platform enabling non-technical users to build custom dashboards and generate predictive reports from their data.",
    tags: ["Python", "Apache Spark", "React", "BigQuery"],
    color: "from-teal-900 to-slate-900",
    icon: Zap,
    year: "2022",
  },
  {
    title: "EduLeap LMS",
    category: "EdTech Platform",
    description: "A scalable learning management system for a national education chain, supporting 50,000+ students with live classes, assessments, and progress tracking.",
    tags: ["Next.js", "WebRTC", "Redis", "AWS"],
    color: "from-indigo-900 to-slate-900",
    icon: Globe,
    year: "2022",
  },
  {
    title: "RetailEdge POS",
    category: "Retail Software",
    description: "A modern point-of-sale system deployed across 100+ retail outlets, featuring offline-first operation, real-time inventory sync, and daily sales analytics.",
    tags: ["React Native", "SQLite", "Node.js", "Azure"],
    color: "from-cyan-900 to-slate-900",
    icon: Code2,
    year: "2022",
  },
  {
    title: "GrowthHive CRM",
    category: "Sales CRM",
    description: "A custom CRM for a B2B sales team with pipeline management, email automation, lead scoring, and deep integration with existing ERP and marketing tools.",
    tags: ["React", "Node.js", "PostgreSQL", "SendGrid"],
    color: "from-yellow-900 to-slate-900",
    icon: TrendingUp,
    year: "2021",
  },
];

export default function Portfolio() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-0 right-1/3 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">Our Work</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Projects We&apos;re <span className="text-orange-500">Proud Of</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            From startups to enterprises — here are some of the impactful digital products we&apos;ve built for clients across industries.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {projects.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className={`bg-gradient-to-br ${p.color} rounded-2xl p-7 border border-slate-700 hover:border-orange-500 transition-all card-hover group flex flex-col`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <span className="text-slate-500 text-xs font-medium">{p.year}</span>
                  </div>
                  <p className="text-xs text-orange-400 font-semibold uppercase tracking-widest mb-2">
                    {p.category}
                  </p>
                  <h3 className="text-white font-bold text-xl mb-3">{p.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-5 flex-1">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-white/10 text-slate-300 text-xs px-2.5 py-1 rounded-full border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 group-hover:text-orange-400 transition-colors text-sm font-medium">
                    View Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Let&apos;s Build Your Next Success Story</h2>
          <p className="text-orange-100 mb-8">Ready to see your project on this page? Let&apos;s talk about your idea.</p>
          <Link href="/get-quote" className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors">
            Start Your Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
