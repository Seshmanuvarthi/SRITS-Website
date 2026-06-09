"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

type DropdownItem =
  | { label: string; href: string; separator?: false }
  | { separator: true; label: string };

type NavItem =
  | { label: string; href: string; dropdown?: never }
  | { label: string; href?: never; dropdown: DropdownItem[] };

const navConfig: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    dropdown: [
      { label: "Company History", href: "/about/company-history" },
      { label: "Our Team", href: "/about/our-team" },
    ],
  },
  {
    label: "Services",
    dropdown: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "Cloud Solutions", href: "/services/cloud-solutions" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "IT Consulting", href: "/services/it-consulting" },
      { label: "Cybersecurity", href: "/services/cybersecurity" },
      { label: "Data Analytics", href: "/services/data-analytics" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Networking", href: "/services/networking" },
      { label: "CCTV & Security Services", href: "/services/cctv-security" },
      { label: "Firewall & Switches", href: "/services/firewall-switches" },
      { label: "Laptop & Desktop Services", href: "/services/laptop-desktop" },
      { label: "Data Recovery", href: "/services/data-recovery" },
      { separator: true, label: "More" },
      { label: "Other Services", href: "/services/other-services" },
    ],
  },
  {
    label: "Technologies",
    dropdown: [
      { label: "React & Next.js", href: "/technologies/react-nextjs" },
      { label: "Python & AI/ML", href: "/technologies/python-ai" },
      { label: "Java & .NET", href: "/technologies/java-dotnet" },
      { label: "DevOps & Cloud", href: "/technologies/devops-cloud" },
      { label: "Node.js & APIs", href: "/technologies/nodejs-apis" },
      { label: "Flutter & React Native", href: "/technologies/flutter-react-native" },
      { label: "AWS & Azure", href: "/technologies/aws-azure" },
      { separator: true, label: "More" },
      { label: "Other Technologies", href: "/technologies/other-technologies" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Our Sister Companies", href: "/sister-companies" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMobileDropdown = (label: string) =>
    setOpenDropdown((prev) => (prev === label ? null : label));

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-slate-900 text-lg leading-tight">
              Sravan{" "}
              <span className="text-orange-500">IT</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navConfig.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="relative group">
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-orange-500 rounded-md transition-colors">
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                  </button>
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 pt-2 hidden group-hover:block nav-dropdown">
                    <div className="bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden min-w-[240px]">
                      {item.dropdown.map((sub, i) =>
                        sub.separator ? (
                          <div
                            key={`sep-${i}`}
                            className="px-4 pt-3 pb-1.5 text-[10px] font-bold text-orange-500 uppercase tracking-widest border-t border-gray-100 mt-1 bg-orange-50/60"
                          >
                            {sub.label}
                          </div>
                        ) : (
                          <Link
                            key={(sub as { href: string }).href}
                            href={(sub as { href: string }).href}
                            className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 border-l-2 border-transparent hover:border-orange-500 transition-all"
                          >
                            {sub.label}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-orange-500 rounded-md transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/get-quote"
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm shadow-orange-200"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-orange-50"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {navConfig.map((item) =>
              item.dropdown ? (
                <div key={item.label}>
                  <button
                    onClick={() => toggleMobileDropdown(item.label)}
                    className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-orange-50 rounded-lg"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openDropdown === item.label && (
                    <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-orange-200 pl-3">
                      {item.dropdown.map((sub, i) =>
                        sub.separator ? (
                          <p
                            key={`sep-${i}`}
                            className="text-[10px] font-bold text-orange-500 uppercase tracking-widest pt-2 pb-1 px-3"
                          >
                            {sub.label}
                          </p>
                        ) : (
                          <Link
                            key={(sub as { href: string }).href}
                            href={(sub as { href: string }).href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 text-sm text-slate-600 hover:text-orange-600 rounded-md"
                          >
                            {sub.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-orange-50 rounded-lg"
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="pt-2">
              <Link
                href="/get-quote"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
