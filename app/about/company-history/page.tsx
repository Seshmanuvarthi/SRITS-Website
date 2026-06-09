import Link from "next/link";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";

const milestones = [
  { year: "2014", title: "Founded", desc: "Sravan IT Solutions was established in Hyderabad with a small team of passionate developers and a clear vision to empower businesses through technology." },
  { year: "2016", title: "First Major Enterprise Client", desc: "Secured our first large enterprise contract, delivering a custom ERP solution that transformed the client's operations." },
  { year: "2018", title: "Expanded to Mobile & Cloud", desc: "Launched dedicated mobile development and cloud services divisions to meet growing market demand." },
  { year: "2020", title: "50+ Team Members", desc: "Grew to over 50 specialists across development, design, and strategy — all working from our Hyderabad headquarters." },
  { year: "2022", title: "AI & Data Analytics Division", desc: "Established our AI/ML and Data Analytics practice to help clients harness the power of intelligent automation." },
  { year: "2024", title: "200+ Projects Delivered", desc: "Crossed the milestone of 200 successful projects delivered across 15+ industries, serving clients across India and internationally." },
];

const values = [
  { icon: Eye,    title: "Our Vision",  desc: "To become a leading integrated solutions company delivering reliable, scalable, and innovative services across technology, infrastructure, and construction." },
  { icon: Target, title: "Our Mission", desc: "To deliver innovative, reliable and cost-effective solutions that empower businesses to grow, operate efficiently, and succeed in a competitive world." },
  { icon: Heart,  title: "Our Values",  desc: "Customer-centric approach, multi-service expertise, end-to-end project execution, and a commitment to quality in everything we deliver." },
];

export default function CompanyHistory() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">About Us</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Our <span className="text-orange-500">Story</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            From a small startup in Hyderabad to a trusted technology partner for businesses across India — this is the journey of Sravan IT Solutions.
          </p>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-orange-50 rounded-2xl p-8 border border-orange-100 text-center">
                <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-slate-900 font-bold text-lg mb-3">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History text */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-4">
                How It All Began
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                Built on Passion,<br />Driven by Purpose
              </h2>
              <div className="space-y-5 text-slate-300 leading-relaxed">
                <p>
                  Sravan IT Solutions began in 2014 as a humble software consultancy in Hyderabad — a city that was fast becoming India's technology capital. Our founder, with over a decade of industry experience, saw a gap in the market: businesses needed technology partners who truly understood their goals, not just vendors who wrote code.
                </p>
                <p>
                  We started with a small team of five developers and a single client. Our philosophy was simple — deliver exceptional quality, communicate transparently, and build relationships that last. Word spread quickly, and within two years we had grown to serve clients across multiple industries.
                </p>
                <p>
                  Today, Sravan IT Solutions is home to 50+ technology professionals spanning software development, UI/UX design, cloud architecture, data science, and digital strategy. We have delivered over 200 projects and continue to grow with our clients every day.
                </p>
                <p>
                  Our roots are in Hyderabad, but our reach is global. We work with startups, SMEs, and enterprise clients across India and internationally, bringing the same dedication to every engagement regardless of scale.
                </p>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="bg-slate-800 rounded-2xl aspect-[4/3] flex items-center justify-center border border-slate-700 relative overflow-hidden">
              <div className="absolute inset-0 hero-pattern opacity-30" />
              <div className="relative text-center">
                <div className="text-6xl font-bold text-orange-500 mb-2">2014</div>
                <p className="text-slate-400 text-sm">[Replace with company photo]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Our Journey</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Key Milestones</h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-orange-100 -translate-x-1/2" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"} gap-8 items-start`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 sm:left-1/2 w-3 h-3 bg-orange-500 rounded-full -translate-x-1/2 mt-1.5 ring-4 ring-orange-100" />

                  {/* Year label — desktop */}
                  <div className={`hidden sm:flex sm:w-1/2 ${i % 2 === 0 ? "justify-end pr-10" : "justify-start pl-10"}`}>
                    <span className="text-2xl font-bold text-orange-500">{m.year}</span>
                  </div>

                  {/* Content */}
                  <div className={`ml-14 sm:ml-0 sm:w-1/2 ${i % 2 === 0 ? "sm:pl-10" : "sm:pr-10"}`}>
                    <span className="sm:hidden text-sm font-bold text-orange-500">{m.year}</span>
                    <h3 className="font-bold text-slate-900 text-lg mb-2">{m.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Be Part of Our Story?</h2>
          <p className="text-orange-100 mb-8">Join hundreds of businesses that trust Sravan IT Solutions to power their growth.</p>
          <Link href="/get-quote" className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors">
            Get a Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
