import Link from "next/link";
import {
  Code2, Smartphone, Cloud, Shield, BarChart3, TrendingUp,
  ArrowRight, CheckCircle2, Users, Briefcase, Award, Globe,
  Palette, Zap, Network, Camera, Router, Monitor, HardDrive,
  Home as HomeIcon, HardHat, Sofa, Building, Sun, ShoppingBag,
  Layers, Star, Car, Headphones, ScanFace, Wrench,
} from "lucide-react";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "200+", label: "Projects Delivered" },
  { value: "10,000+", label: "Satisfied Customers" },
  { value: "20+", label: "Technologies" },
];

const featuredServices = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "We craft responsive, high-performance websites and web applications tailored to your business goals. From dynamic e-commerce platforms to enterprise-grade portals, we deliver pixel-perfect results backed by robust code.",
    bullets: ["Custom Web Applications", "E-Commerce Platforms", "Progressive Web Apps", "API Development"],
    href: "/services/web-development",
    dark: true,
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    desc: "Harness the power of cloud computing to drive agility, reduce costs, and accelerate growth. We help businesses migrate, optimize, and build cloud-native applications on AWS, Azure, and GCP.",
    bullets: ["Cloud Migration", "Serverless Architecture", "Cost Optimization", "Auto Scaling"],
    href: "/services/cloud-solutions",
    dark: false,
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "We build native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences. Our mobile solutions keep your business in your customers' hands.",
    bullets: ["iOS & Android Apps", "Flutter & React Native", "UI/UX Prototyping", "App Store Optimization"],
    href: "/services/mobile-app-development",
    dark: true,
  },
];

const allServices = [
  { icon: Code2,       label: "Web Development",             href: "/services/web-development" },
  { icon: Smartphone,  label: "Mobile Apps",                  href: "/services/mobile-app-development" },
  { icon: Cloud,       label: "Cloud Solutions",              href: "/services/cloud-solutions" },
  { icon: Palette,     label: "UI/UX Design",                 href: "/services/ui-ux-design" },
  { icon: Briefcase,   label: "IT Consulting",                href: "/services/it-consulting" },
  { icon: Shield,      label: "Cybersecurity",                href: "/services/cybersecurity" },
  { icon: BarChart3,   label: "Data Analytics",               href: "/services/data-analytics" },
  { icon: TrendingUp,  label: "Digital Marketing",            href: "/services/digital-marketing" },
  { icon: Network,     label: "Networking",                   href: "/services/networking" },
  { icon: Camera,      label: "CCTV & Security",              href: "/services/cctv-security" },
  { icon: Router,      label: "Firewall & Switches",          href: "/services/firewall-switches" },
  { icon: Monitor,     label: "Laptop & Desktop Services",    href: "/services/laptop-desktop" },
  { icon: HardDrive,   label: "Data Recovery",                href: "/services/data-recovery" },
  { icon: HomeIcon,    label: "Smart Home & Automation",      href: "/services/smart-home-automation" },
  { icon: HardHat,     label: "Civil Construction Works",     href: "/services/civil-construction" },
  { icon: Sofa,        label: "Interior Fit-Out Solutions",   href: "/services/interior-fitout" },
  { icon: Building,    label: "Plug & Play Office",           href: "/services/plug-play-office" },
  { icon: Sun,         label: "Solar Services",               href: "/services/solar-services" },
  { icon: ShoppingBag, label: "Trading",                      href: "/services/trading" },
  { icon: Car,         label: "TMS Support & Services",       href: "/services/tms-support" },
  { icon: Headphones,  label: "Technical Support Services",   href: "/services/technical-support" },
  { icon: ScanFace,    label: "Biometric Services",           href: "/services/biometric-services" },
  { icon: Wrench,      label: "Customized IT Solutions",      href: "/services/customized-it" },
];

const portfolio = [
  { title: "FinTrack Pro",       category: "FinTech Web App",       color: "from-blue-900 to-slate-900",   icon: BarChart3 },
  { title: "MedConnect",         category: "Healthcare Mobile App", color: "from-green-900 to-slate-900",  icon: Smartphone },
  { title: "ShopSphere",         category: "E-Commerce Platform",   color: "from-purple-900 to-slate-900", icon: Globe },
  { title: "CloudOps Dashboard", category: "DevOps Tool",           color: "from-orange-900 to-slate-900", icon: Cloud },
  { title: "SecureVault",        category: "Cybersecurity SaaS",    color: "from-red-900 to-slate-900",    icon: Shield },
  { title: "DataPulse",          category: "Analytics Platform",    color: "from-teal-900 to-slate-900",   icon: Zap },
];

const industries = [
  { icon: Briefcase, label: "Corporate Offices" },
  { icon: Shield,    label: "Hospitals & Healthcare" },
  { icon: Layers,    label: "Restaurants & Hospitality" },
  { icon: ShoppingBag, label: "Retail Stores" },
  { icon: Award,     label: "Educational Institutions" },
  { icon: HardHat,   label: "Construction Companies" },
];

const clients = [
  "SRK Constructions & Projects Infra",
  "DFI Hospitals",
  "WebFurther India Pvt Ltd",
  "Mahikaa Constructions",
  "Hotspot Bar & Restaurant",
  "Value Creed",
  "Edge Force",
  "Fly High Consultancy",
  "Spot Flock",
  "Sri Rama Broadband Services",
  "Will Ageis",
  "Zytel",
  "Fresh Desk",
  "Zero Eight",
  "Btech Tiffins",
  "Mr Cook",
  "CSK Enterprise",
  "Ashok Leyland",
  "Leads Skandha",
  "Rapinno Tech",
  "MicroGreen",
  "Kumbsatala",
  "SLN Properties",
  "TCCC Club",
  "MMCC Club",
  "FMCC Club",
  "Takshay Enterprises",
  "Srk Infra",
  "Vineeth Infra",
  "Devistri Bio Fuels",
  "CoreGreen Cold Storages",
];

const whyUs = [
  { icon: Layers,      title: "Multi-Service Expertise",       desc: "From IT and automation to construction and interiors — complete business solutions under one roof." },
  { icon: Users,       title: "Experienced Team",              desc: "Skilled professionals across technology, engineering, and design delivering excellence on every project." },
  { icon: CheckCircle2,title: "Cost Effective Solutions",      desc: "Competitive pricing without compromising quality, ensuring maximum value for your investment." },
  { icon: Award,       title: "End-to-End Execution",          desc: "We manage every aspect of your project from planning and procurement to delivery and support." },
  { icon: Globe,       title: "Customer-Centric Approach",     desc: "Your goals drive every decision we make. We measure success by the results we deliver for you." },
  { icon: Star,        title: "10,000+ Satisfied Customers",   desc: "A decade of trust built through consistent delivery, transparent communication, and real results." },
];

export default function Home() {
  return (
    <>
      {/* -- HERO ------------------------------------------- */}
      <section className="relative min-h-screen bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600 rounded-full blur-3xl opacity-5 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-32 pt-36">
          <p className="text-orange-400 font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2">
            Welcome to Sravan IT Solutions
          </p>
          <p className="text-orange-300/70 font-medium text-xs sm:text-sm mb-5 tracking-wide">
            Complete Business Solutions Under One Roof
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transforming Ideas<br />
            into{" "}
            <span className="text-orange-500">Digital Reality</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed">
            Your trusted technology partner for IT solutions, smart automation, civil construction, interior fit-outs, and solar services — everything your business needs, from one team.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services/web-development"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-orange-500/25"
            >
              Explore Services <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-orange-500 text-white hover:text-orange-400 font-semibold px-7 py-3.5 rounded-xl transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 pt-10 border-t border-white/10">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl sm:text-4xl font-bold text-orange-500 mb-1">{s.value}</p>
                <p className="text-slate-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- ABOUT PREVIEW ---------------------------------- */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
                Who We Are
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Complete Business Solutions{" "}
                <span className="text-orange-500">Under One Roof</span>
              </h2>
              <p className="text-slate-600 text-lg mb-5 leading-relaxed">
                Sravan IT Solutions is a full-service company headquartered in Hyderabad, India. We combine deep technical expertise with hands-on experience in IT, automation, construction, and interiors to help businesses build, grow, and thrive.
              </p>
              <p className="text-slate-500 mb-8 leading-relaxed">
                From cloud infrastructure and networking to civil construction and solar services — we are the single partner that covers everything your business needs. One team, end-to-end execution, measurable results.
              </p>
              <Link
                href="/about/company-history"
                className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:gap-3 transition-all"
              >
                Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="bg-slate-900 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500 rounded-full blur-3xl opacity-10" />
                <div className="grid grid-cols-2 gap-4">
                  {allServices.slice(0, 4).map(({ icon: Icon, label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-orange-500 rounded-xl p-4 flex flex-col gap-3 transition-all group"
                    >
                      <Icon className="w-6 h-6 text-orange-500" />
                      <span className="text-white text-sm font-medium">{label}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-4 bg-orange-500 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold">10,000+ Satisfied Customers</p>
                    <p className="text-orange-100 text-xs">Trusted across industries since 2014</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- FEATURED SERVICES (alternating dark / white) -- */}
      {featuredServices.map((svc) => {
        const Icon = svc.icon;
        return (
          <section
            key={svc.title}
            className={`py-20 sm:py-28 ${svc.dark ? "bg-slate-900" : "bg-white"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className={`grid lg:grid-cols-2 gap-14 items-center`}>
                <div className={svc.dark ? "" : "lg:order-2"}>
                  <div
                    className={`aspect-[4/3] rounded-2xl flex items-center justify-center relative overflow-hidden border ${
                      svc.dark
                        ? "bg-slate-800 border-slate-700"
                        : "bg-orange-50 border-orange-100"
                    }`}
                  >
                    <div className="absolute inset-0 hero-pattern opacity-40" />
                    <div className="relative flex flex-col items-center gap-4">
                      <div className="w-24 h-24 bg-orange-500/10 rounded-2xl flex items-center justify-center ring-1 ring-orange-500/20">
                        <Icon className="w-12 h-12 text-orange-500" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={svc.dark ? "" : "lg:order-1"}>
                  <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
                    Our Services
                  </p>
                  <h2
                    className={`text-3xl sm:text-4xl font-bold mb-5 leading-tight ${
                      svc.dark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {svc.title}
                  </h2>
                  <p
                    className={`text-lg mb-6 leading-relaxed ${
                      svc.dark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {svc.desc}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
                        <span className={svc.dark ? "text-slate-300" : "text-slate-600"}>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={svc.href}
                    className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:gap-3 transition-all group"
                  >
                    Learn More{" "}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* -- ALL SERVICES GRID ------------------------------ */}
      <section className="bg-orange-50 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
              What We Offer
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Complete Technology & Business Services
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {allServices.map(({ icon: Icon, label, href }) => (
              <Link
                key={href}
                href={href}
                className="bg-white rounded-2xl p-6 flex flex-col gap-4 border border-gray-100 shadow-sm card-hover group"
              >
                <div className="w-12 h-12 bg-orange-50 group-hover:bg-orange-500 rounded-xl flex items-center justify-center transition-colors">
                  <Icon className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <p className="font-semibold text-slate-800 text-sm leading-snug">{label}</p>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-orange-500 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -- PORTFOLIO PREVIEW ------------------------------ */}
      <section className="bg-slate-900 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
                Our Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Featured Projects</h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-orange-400 font-semibold hover:gap-3 transition-all"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className={`bg-gradient-to-br ${p.color} rounded-2xl p-6 border border-slate-700 hover:border-orange-500 transition-colors card-hover group cursor-pointer`}
                >
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-orange-400" />
                  </div>
                  <p className="text-xs text-orange-400 font-semibold uppercase tracking-widest mb-2">
                    {p.category}
                  </p>
                  <h3 className="text-white font-bold text-lg">{p.title}</h3>
                  <div className="mt-4 flex items-center gap-2 text-slate-400 group-hover:text-orange-400 transition-colors text-sm">
                    View Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* -- INDUSTRIES WE SERVE ---------------------------- */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
              Industries We Serve
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Serving Multiple Business Segments
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              From corporate offices and hospitals to restaurants, retail stores, and construction companies — we deliver tailored solutions across every industry.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {industries.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-orange-50 border border-orange-100 rounded-2xl p-6 flex flex-col items-center gap-3 text-center card-hover group"
              >
                <div className="w-12 h-12 bg-orange-500/10 group-hover:bg-orange-500 rounded-xl flex items-center justify-center transition-colors">
                  <Icon className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <p className="font-semibold text-slate-700 text-sm leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- OUR CLIENTS ------------------------------------ */}
      <section className="bg-slate-900 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
              Our Clients
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Trusted by Businesses Across Industries
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              From hospitals and construction firms to restaurants, tech companies, and clubs — our clients trust us to deliver.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {clients.map((client) => (
              <span
                key={client}
                className="bg-slate-800 border border-slate-700 hover:border-orange-500 text-slate-300 hover:text-orange-400 px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                {client}
              </span>
            ))}
            <span className="bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-full text-sm font-medium">
              + many more residential & commercial clients
            </span>
          </div>
        </div>
      </section>

      {/* -- WHY CHOOSE US ---------------------------------- */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
              Why Sravan IT
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Integrated Solutions Provider
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white border border-gray-100 shadow-sm rounded-2xl p-7 card-hover text-center group"
              >
                <div className="w-14 h-14 bg-orange-50 group-hover:bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors">
                  <Icon className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-slate-900 font-bold mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA BANNER ------------------------------------- */}
      <section className="bg-orange-500 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-5">
            Ready to Transform Your Business?
          </h2>
          <p className="text-orange-100 text-lg mb-10 max-w-2xl mx-auto">
            Let&apos;s build something remarkable together. Tell us your vision and we&apos;ll bring it to life with technology that scales.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/get-quote"
              className="bg-white hover:bg-orange-50 text-orange-600 font-bold px-8 py-4 rounded-xl transition-colors shadow-lg"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white/40 hover:border-white text-white font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
