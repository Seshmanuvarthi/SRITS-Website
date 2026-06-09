import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Layers, Brain, Server, GitBranch, Zap, Smartphone, Cloud, LayoutGrid,
  CheckCircle2, ArrowRight,
} from "lucide-react";
import { technologies } from "@/data/technologies";

const iconMap: Record<string, React.ElementType> = {
  Layers, Brain, Server, GitBranch, Zap, Smartphone, Cloud, LayoutGrid,
};

export async function generateStaticParams() {
  return technologies.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tech = technologies.find((t) => t.slug === slug);
  if (!tech) return {};
  return {
    title: `${tech.title} — Sravan IT Solutions`,
    description: tech.description.slice(0, 155),
  };
}

export default async function TechPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tech = technologies.find((t) => t.slug === slug);
  if (!tech) notFound();

  const Icon = iconMap[tech.icon] ?? Layers;
  const otherTechs = technologies.filter((t) => t.slug !== slug).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">
                Technologies
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
                {tech.title}
              </h1>
              <p className="text-orange-400 text-lg font-medium mb-6">{tech.tagline}</p>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">{tech.description}</p>
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-orange-500/25"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="w-72 h-72 bg-slate-800 border border-slate-700 rounded-3xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 hero-pattern opacity-40" />
                <Icon className="relative w-32 h-32 text-orange-500 opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Capabilities</p>
            <h2 className="text-3xl font-bold text-slate-900">What We Build With {tech.title}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tech.features.map((f) => (
              <div key={f} className="bg-orange-50 border border-orange-100 rounded-2xl p-5 flex items-start gap-3 card-hover">
                <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Why This Tech</p>
            <h2 className="text-3xl font-bold text-white">Key Advantages</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tech.highlights.map((h) => (
              <div key={h.title} className="bg-slate-800 border border-slate-700 hover:border-orange-500 rounded-2xl p-6 transition-colors card-hover">
                <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="text-white font-bold mb-2">{h.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Applications</p>
            <h2 className="text-3xl font-bold text-slate-900">Common Use Cases</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {tech.useCases.map((uc) => (
              <span
                key={uc}
                className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium border border-slate-700 hover:border-orange-500 hover:text-orange-400 transition-colors"
              >
                {uc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Other techs */}
      <section className="bg-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Explore More</p>
            <h2 className="text-3xl font-bold text-slate-900">Other Technologies</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherTechs.map((t) => {
              const OtherIcon = iconMap[t.icon] ?? Layers;
              return (
                <Link key={t.slug} href={`/technologies/${t.slug}`} className="bg-white rounded-2xl p-6 flex flex-col gap-4 border border-gray-100 shadow-sm card-hover group">
                  <OtherIcon className="w-8 h-8 text-orange-500" />
                  <div>
                    <p className="font-bold text-slate-900 mb-1">{t.title}</p>
                    <p className="text-slate-500 text-xs">{t.tagline}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-orange-500 transition-colors" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Build with {tech.title}?</h2>
          <p className="text-orange-100 mb-8">Share your project requirements and our experts will craft the perfect solution for you.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-quote" className="bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors">
              Get a Free Quote
            </Link>
            <Link href="/contact" className="border-2 border-white/40 hover:border-white text-white font-bold px-8 py-4 rounded-xl transition-colors">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
