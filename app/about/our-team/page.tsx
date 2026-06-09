import Link from "next/link";
import { ArrowRight } from "lucide-react";

const leadership = [
  { name: "Sravan Kumar Veldi", role: "Founder & CEO", bio: "Visionary entrepreneur with expertise across IT, infrastructure, automation, and construction. Driving Sravan IT Solutions as a complete business solutions provider under one roof.", initials: "SK", color: "bg-orange-500" },
  { name: "Co-Founder Name", role: "Co-Founder", bio: "Visionary leader with deep expertise in business strategy, operations, and scaling technology-driven ventures.", initials: "CF", color: "bg-orange-600" },
  { name: "Priya Reddy", role: "Chief Technology Officer", bio: "Full-stack architect with deep expertise in cloud-native systems and scalable API design.", initials: "PR", color: "bg-blue-600" },
  { name: "Arjun Sharma", role: "Head of Design", bio: "Award-winning UX designer with a focus on human-centered design and accessible digital experiences.", initials: "AS", color: "bg-purple-600" },
  { name: "Meena Iyer", role: "Head of Delivery", bio: "PMP-certified project manager ensuring every engagement is delivered on time and exceeds expectations.", initials: "MI", color: "bg-green-600" },
];

const team = [
  { name: "Rahul Verma",     role: "Senior Full-Stack Developer",   initials: "RV", color: "bg-teal-600" },
  { name: "Sanya Kapoor",    role: "Lead UI/UX Designer",           initials: "SK", color: "bg-pink-600" },
  { name: "Kiran Babu",      role: "Cloud Architect (AWS)",         initials: "KB", color: "bg-yellow-600" },
  { name: "Divya Nair",      role: "Data Scientist",                initials: "DN", color: "bg-indigo-600" },
  { name: "Aakash Patel",    role: "Mobile Developer (Flutter)",    initials: "AP", color: "bg-red-600" },
  { name: "Neha Singh",      role: "Cybersecurity Analyst",         initials: "NS", color: "bg-slate-600" },
  { name: "Vijay Rao",       role: "DevOps Engineer",               initials: "VR", color: "bg-cyan-600" },
  { name: "Lavanya Devi",    role: "Digital Marketing Strategist",  initials: "LD", color: "bg-rose-600" },
];

export default function OurTeam() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">Our People</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Meet the <span className="text-orange-500">Team</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Behind every great project is a talented, dedicated team. Meet the people who make Sravan IT Solutions extraordinary.
          </p>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Leadership</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Our Leadership Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((p) => (
              <div key={p.name} className="bg-white border border-gray-100 shadow-sm rounded-2xl p-7 card-hover text-center group">
                {/* Avatar placeholder */}
                <div className={`w-20 h-20 ${p.color} rounded-2xl flex items-center justify-center mx-auto mb-5 text-white text-2xl font-bold shadow-lg`}>
                  {p.initials}
                </div>
                <h3 className="text-slate-900 font-bold text-lg mb-1">{p.name}</h3>
                <p className="text-orange-500 text-sm font-semibold mb-3">{p.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{p.bio}</p>
                <div className="flex justify-center gap-3">
                  <a href="#" className="w-8 h-8 bg-slate-100 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors text-slate-500 hover:text-white text-xs font-bold">
                    in
                  </a>
                  <a href="#" className="w-8 h-8 bg-slate-100 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors text-slate-500 hover:text-white text-xs font-bold">
                    X
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Team */}
      <section className="bg-slate-900 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">Our Specialists</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">The People Behind the Code</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((p) => (
              <div
                key={p.name}
                className="bg-slate-800 border border-slate-700 hover:border-orange-500 rounded-2xl p-5 flex items-center gap-4 transition-colors card-hover"
              >
                <div className={`w-12 h-12 ${p.color} rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0`}>
                  {p.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{p.name}</p>
                  <p className="text-slate-400 text-xs">{p.role}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 mt-10 text-sm">
            + many more talented engineers, designers, and strategists on our growing team
          </p>
        </div>
      </section>

      {/* Join CTA */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Want to Join Our Team?</h2>
          <p className="text-orange-100 mb-8">We are always looking for passionate technologists who love solving hard problems and building great products.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
