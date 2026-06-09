import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Code2, Smartphone, Cloud, Palette, Briefcase,
  Shield, BarChart3, TrendingUp, CheckCircle2, ArrowRight,
  Network, Camera, Router, Monitor, HardDrive, Car, Headphones, ScanFace, Wrench,
  Home, HardHat, Sofa, Building, Sun, ShoppingBag,
} from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Code2, Smartphone, Cloud, Palette, Briefcase, Shield, BarChart3, TrendingUp,
  Network, Camera, Router, Monitor, HardDrive, Car, Headphones, ScanFace, Wrench,
  Home, HardHat, Sofa, Building, Sun, ShoppingBag,
};

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} — Sravan IT Solutions`,
    description: service.description.slice(0, 155),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon] ?? Code2;

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">
                Our Services
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
                {service.title}
              </h1>
              <p className="text-orange-400 text-lg font-medium mb-6">{service.tagline}</p>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">{service.description}</p>
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-orange-500/25"
              >
                Get a Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Icon visual */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-72 h-72 bg-slate-800 border border-slate-700 rounded-3xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 hero-pattern opacity-40" />
                <Icon className="relative w-32 h-32 text-orange-500 opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">What&apos;s Included</p>
            <h2 className="text-3xl font-bold text-slate-900">What We Deliver</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.features.map((f) => (
              <div
                key={f}
                className="bg-orange-50 border border-orange-100 rounded-2xl p-5 flex items-start gap-3 card-hover"
              >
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
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Key Benefits</p>
            <h2 className="text-3xl font-bold text-white">Why Choose Our {service.title}?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.highlights.map((h) => (
              <div
                key={h.title}
                className="bg-slate-800 border border-slate-700 hover:border-orange-500 rounded-2xl p-6 transition-colors card-hover"
              >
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

      {/* Technologies used */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Tech Stack</p>
            <h2 className="text-3xl font-bold text-slate-900">Technologies We Use</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {service.technologies.map((t) => (
              <span
                key={t}
                className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium border border-slate-700 hover:border-orange-500 hover:text-orange-400 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Explore More</p>
            <h2 className="text-3xl font-bold text-slate-900">Other Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((s) => {
              const OtherIcon = iconMap[s.icon] ?? Code2;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="bg-white rounded-2xl p-6 flex flex-col gap-4 border border-gray-100 shadow-sm card-hover group"
                >
                  <OtherIcon className="w-8 h-8 text-orange-500" />
                  <div>
                    <p className="font-bold text-slate-900 mb-1">{s.title}</p>
                    <p className="text-slate-500 text-xs">{s.tagline}</p>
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
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started with {service.title}?
          </h2>
          <p className="text-orange-100 mb-8">
            Tell us about your project and we&apos;ll put together the perfect solution for your needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-quote" className="bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors">
              Get a Free Quote
            </Link>
            <Link href="/contact" className="border-2 border-white/40 hover:border-white text-white font-bold px-8 py-4 rounded-xl transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
