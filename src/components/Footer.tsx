import Link from "next/link";
import { Globe } from "lucide-react";

const services = [
  { href: "/services/air-freight", label: "Air Freight" },
  { href: "/services/ocean-freight", label: "Ocean Freight" },
  { href: "/services/customs-clearance", label: "Customs Clearance" },
  { href: "/services/warehousing", label: "Warehousing & 3PL" },
  { href: "/services/inland-transport", label: "Inland Transport" },
];

const tools = [
  { href: "/tools/volumetric-calculator", label: "Volumetric Calculator" },
  { href: "/tools/shipping-estimator", label: "Shipping Estimator" },
  { href: "/tools/transit-time", label: "Transit Time" },
  { href: "/hsn-checker", label: "HSN Checker" },
];

const guideGroups = [
  {
    heading: "Get Started",
    links: [
      { href: "/how-it-works", label: "How It Works" },
      { href: "/new-exporter", label: "New Exporter Guide" },
      { href: "/icegate-guide", label: "ICEGATE & AD Code" },
    ],
  },
  {
    heading: "Documents & Cargo",
    links: [
      { href: "/documents-guide", label: "Documents Guide" },
      { href: "/dg-guide", label: "DG Guide" },
      { href: "/fumigation-packing", label: "Fumigation & Packing" },
    ],
  },
  {
    heading: "Port & Ship",
    links: [
      { href: "/port-selector", label: "Port Selector" },
      { href: "/port-handover", label: "Port Handover Flow" },
    ],
  },
  {
    heading: "After Export",
    links: [
      { href: "/rodtep-drawback", label: "RoDTEP & Drawback" },
      { href: "/post-remittance", label: "Post-Remittance" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-5">

          {/* About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="h-6 w-6 text-[#185FA5]" />
              <span className="text-xl font-bold">Ambeza</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              End-to-end export logistics from India to 150+ countries. Air freight, ocean freight, customs clearance — one company, zero confusion.
            </p>
            <p className="text-[#185FA5] text-sm font-semibold mb-4">
              India → 150+ countries
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="X (Twitter)">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">Tools</h3>
            <ul className="space-y-2">
              {tools.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Export Guides — two mini-columns */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">Export Guides</h3>
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              {guideGroups.map(({ heading, links }) => (
                <div key={heading}>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{heading}</p>
                  <ul className="space-y-1.5">
                    {links.map(({ href, label }) => (
                      <li key={href}>
                        <Link href={href} className="text-sm text-slate-400 hover:text-white transition-colors">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Contact strip */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-400">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Ambeza
            </Link>
            <span>🕐 Mon–Sat, 9am–7pm IST</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Hyderabad · Mumbai · Chennai · Delhi · Mundra · Kolkata · Bangalore
          </p>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>© 2025 Ambeza. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
