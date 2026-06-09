import Link from "next/link";
import {
  ArrowRight, CheckCircle2,
  HomeIcon, HardHat, Sofa, Building, Sun, ShoppingBag,
  Car, Headphones, ScanFace, Wrench,
} from "lucide-react";

const otherServices = [
  {
    icon: HomeIcon,
    title: "Smart Home & Building Automation",
    tagline: "Future Ready Automation Solutions",
    desc: "Transform your home or building into a smart, energy-efficient space. We install intelligent automation systems for lighting, climate, security, and energy — all controlled from a single app.",
    features: ["Smart Home Automation", "Lighting Control Systems", "IoT Integration", "Energy Management", "Access Control", "Commercial Building Automation"],
    href: "/services/smart-home-automation",
  },
  {
    icon: HardHat,
    title: "Civil Construction Works",
    tagline: "Commercial & Residential Infrastructure",
    desc: "High-quality civil construction for commercial and residential projects. From ground-breaking to handover, we manage every aspect with precision, quality materials, and strict timelines.",
    features: ["Commercial Building Construction", "Residential Projects", "Renovation Works", "Structural Works", "Project Management", "Quality Assurance"],
    href: "/services/civil-construction",
  },
  {
    icon: Sofa,
    title: "Interior Fit-Out Solutions",
    tagline: "Modern & Functional Spaces",
    desc: "Stunning, functional interiors for offices, restaurants, and retail outlets. Full turnkey execution from concept to completion — design, procurement, and build all under one roof.",
    features: ["Office Interior Design", "Restaurant & Hospitality Interiors", "Retail Fit-Outs", "Modular Furniture", "False Ceilings & Partitions", "Turnkey Execution"],
    href: "/services/interior-fitout",
  },
  {
    icon: Building,
    title: "Plug & Play Office Solutions",
    tagline: "Ready-to-Operate Workspaces",
    desc: "Move in and start working on day one. Fully-equipped office spaces with workstations, networking, cabins, conference rooms, and IT infrastructure — completely ready from day one.",
    features: ["Workstations & Furniture", "Networking & Power Setup", "Cabins & Conference Rooms", "Internet & Wi-Fi Installation", "CCTV & Access Control", "IT Infrastructure Setup"],
    href: "/services/plug-play-office",
  },
  {
    icon: Sun,
    title: "Solar Services",
    tagline: "Clean Energy for a Greener Future",
    desc: "Reduce electricity bills and your carbon footprint with rooftop solar systems for homes and businesses. We handle supply, installation, net metering, and government subsidy guidance.",
    features: ["Rooftop Solar Installation", "On-Grid & Off-Grid Systems", "Net Metering Setup", "Government Subsidy Assistance", "Solar Street Lighting", "AMC & Maintenance"],
    href: "/services/solar-services",
  },
  {
    icon: ShoppingBag,
    title: "Trading",
    tagline: "Quality Products, Trusted Supply",
    desc: "We supply IT hardware, networking gear, security systems, electrical equipment, and construction materials to businesses and contractors across Hyderabad and Telangana.",
    features: ["IT Hardware Supply", "Networking Equipment", "CCTV & Security Systems", "Solar Panels & Inverters", "Electrical Materials", "Bulk Procurement"],
    href: "/services/trading",
  },
  {
    icon: Car,
    title: "TMS Support & Services",
    tagline: "Powering Toll Management Operations",
    desc: "Specialized support for Toll Management Systems — RFID/FASTag integration, transaction processing, lane controller management, and 24/7 helpdesk for toll plaza operations.",
    features: ["TMS Software Support", "RFID / FASTag Integration", "Transaction Processing", "24/7 Helpdesk", "Hardware Maintenance", "NHAI Compliant Services"],
    href: "/services/tms-support",
  },
  {
    icon: Headphones,
    title: "Technical Support Services",
    tagline: "Expert Help When You Need It",
    desc: "L1/L2/L3 helpdesk, remote desktop assistance, on-site IT support, and SLA-based support contracts for businesses of all sizes.",
    features: ["L1 / L2 / L3 Helpdesk", "Remote Desktop Support", "On-Site Assistance", "Incident Management", "SLA-Based Contracts", "IT Asset Management"],
    href: "/services/technical-support",
  },
  {
    icon: ScanFace,
    title: "Biometric Services",
    tagline: "Secure Identity & Access Management",
    desc: "Fingerprint attendance, face recognition access control, and multi-site biometric management with seamless HRMS and payroll integration.",
    features: ["Fingerprint Attendance", "Face Recognition Access", "Multi-Site Management", "HRMS Integration", "Visitor Management", "AMC Support"],
    href: "/services/biometric-services",
  },
  {
    icon: Wrench,
    title: "Customized IT Solutions",
    tagline: "Technology Tailored to Your Needs",
    desc: "Bespoke software, system integrations, workflow automation, and end-to-end IT projects built specifically around your unique business requirements.",
    features: ["Custom Software Development", "System Integration & APIs", "Workflow Automation", "ERP & CRM Customization", "Legacy Modernisation", "Dedicated Project Teams"],
    href: "/services/customized-it",
  },
];

export default function OtherServices() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">
            Beyond Core IT
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Other <span className="text-orange-500">Services</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Sravan IT Solutions goes beyond software. We deliver smart automation, civil construction, interior fit-outs, solar energy, trading, and specialized support services — complete business solutions under one roof.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="bg-white border border-gray-100 shadow-sm rounded-2xl p-7 flex flex-col gap-5 card-hover group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-orange-50 group-hover:bg-orange-500 rounded-2xl flex items-center justify-center transition-colors flex-shrink-0">
                      <Icon className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg leading-snug mb-1">{svc.title}</h3>
                      <p className="text-orange-500 text-sm font-semibold">{svc.tagline}</p>
                    </div>
                  </div>

                  <p className="text-slate-500 text-sm leading-relaxed">{svc.desc}</p>

                  <ul className="space-y-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0" />
                        <span className="text-slate-600 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={svc.href}
                    className="mt-auto inline-flex items-center gap-2 text-orange-500 font-semibold text-sm hover:gap-3 transition-all group/link"
                  >
                    Learn More <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need Any of These Services?</h2>
          <p className="text-orange-100 mb-8">
            Get in touch and our team will tailor the right solution for your business.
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
