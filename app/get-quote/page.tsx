"use client";

import { useState } from "react";
import { CheckCircle2, Send, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX";

const services = [
  "Web Development",
  "Mobile App Development",
  "Cloud Solutions",
  "UI/UX Design",
  "IT Consulting",
  "Cybersecurity",
  "Data Analytics",
  "Digital Marketing",
  "Networking",
  "CCTV & Security Services",
  "Firewall & Switches",
  "Laptop & Desktop Services",
  "Data Recovery",
  "TMS Support & Services",
  "Technical Support Services",
  "Biometric Services",
  "Customized IT Solutions",
  "Other",
];

const budgets = [
  "Under ₹2 Lakh",
  "₹2 – 5 Lakh",
  "₹5 – 10 Lakh",
  "₹10 – 25 Lakh",
  "₹25 Lakh+",
  "Not sure yet",
];

const timelines = ["ASAP", "1 – 2 months", "3 – 6 months", "6+ months", "Just exploring"];

const perks = [
  "Free consultation call within 24 hours",
  "Detailed technical proposal at no cost",
  "Fixed-price or time & material options",
  "Dedicated project manager from day one",
  "NDA available upon request",
];

export default function GetQuote() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", budget: "", timeline: "", description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleService = (s: string) =>
    setSelectedServices((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, services: selectedServices }),
      });
      if (!res.ok) throw new Error("Server error");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const buildWhatsAppUrl = () => {
    const msg = `Hello! I just submitted a quote request on your website.\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nServices: ${selectedServices.join(", ")}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\nDescription: ${form.description}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-pattern" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-orange-400 font-semibold uppercase tracking-widest text-sm mb-4">Start Your Project</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Get a <span className="text-orange-500">Free Quote</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Tell us about your project and we&apos;ll send you a detailed proposal within 24 hours — no commitment required.
          </p>
        </div>
      </section>

      {/* Form + Perks */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Perks */}
            <div className="bg-slate-900 rounded-2xl p-8 relative overflow-hidden h-fit">
              <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500 rounded-full blur-3xl opacity-10" />
              <h3 className="text-white font-bold text-xl mb-2 relative">What You&apos;ll Get</h3>
              <p className="text-slate-400 text-sm mb-6 relative">Zero-risk, high-value engagement from day one.</p>
              <ul className="space-y-4 relative">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-8 border-t border-slate-800 relative">
                <p className="text-orange-400 font-semibold text-sm">Trusted by 10,000+ satisfied customers</p>
                <p className="text-slate-500 text-xs mt-1">Across fintech, healthcare, retail, and more.</p>
              </div>
            </div>

            {/* Multi-step form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-orange-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Quote Request Received!</h2>
                  <p className="text-slate-500 max-w-sm mx-auto mb-8">
                    Thank you! Our team will review your requirements and send a detailed proposal within 24 hours.
                  </p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Also notify us on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  {/* Step indicator */}
                  <div className="flex items-center gap-3 mb-8">
                    {[1, 2].map((s) => (
                      <div key={s} className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                            step >= s ? "bg-orange-500 text-white" : "bg-gray-100 text-slate-400"
                          }`}
                        >
                          {s}
                        </div>
                        <span className={`text-sm ${step >= s ? "text-slate-900 font-medium" : "text-slate-400"}`}>
                          {s === 1 ? "Services & Budget" : "Your Details"}
                        </span>
                        {s < 2 && <div className="w-8 h-0.5 bg-gray-200 mx-1" />}
                      </div>
                    ))}
                  </div>

                  {step === 1 && (
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 mb-1">What do you need?</h2>
                      <p className="text-slate-500 text-sm mb-6">Select all services that apply to your project.</p>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                        {services.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => toggleService(s)}
                            className={`px-4 py-3 rounded-xl text-sm font-medium text-left border-2 transition-colors ${
                              selectedServices.includes(s)
                                ? "bg-orange-500 border-orange-500 text-white"
                                : "bg-white border-gray-200 text-slate-700 hover:border-orange-300"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5 mb-8">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Budget Range</label>
                          <select
                            name="budget"
                            value={form.budget}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                          >
                            <option value="">Select budget…</option>
                            {budgets.map((b) => <option key={b}>{b}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Timeline</label>
                          <select
                            name="timeline"
                            value={form.timeline}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                          >
                            <option value="">When do you need it?</option>
                            {timelines.map((t) => <option key={t}>{t}</option>)}
                          </select>
                        </div>
                      </div>

                      <div className="mb-8">
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Project Description</label>
                        <textarea
                          name="description"
                          rows={4}
                          value={form.description}
                          onChange={handleChange}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                          placeholder="Describe your project goals, features, or any specific requirements…"
                        />
                      </div>

                      <button
                        onClick={() => setStep(2)}
                        disabled={selectedServices.length === 0}
                        className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors"
                      >
                        Next: Your Details →
                      </button>
                    </div>
                  )}

                  {step === 2 && (
                    <form onSubmit={handleSubmit}>
                      <h2 className="text-xl font-bold text-slate-900 mb-1">Tell us about yourself</h2>
                      <p className="text-slate-500 text-sm mb-6">We&apos;ll use this to send your proposal.</p>

                      <div className="grid sm:grid-cols-2 gap-5 mb-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                          <input
                            name="name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Company (optional)</label>
                          <input
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                            placeholder="Acme Corp"
                          />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5 mb-8">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                          <input
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
                          <input
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                      </div>

                      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 border-2 border-gray-200 hover:border-orange-500 text-slate-700 hover:text-orange-500 font-semibold py-3.5 rounded-xl transition-colors"
                        >
                          ← Back
                        </button>
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                        >
                          {loading ? "Submitting…" : <><Send className="w-4 h-4" /> Submit Request</>}
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
