"use client";

import Link from "next/link";
import {
  ArrowRight, CheckCircle, Building2, Plane, Users,
  BarChart3, Zap, Globe, ShieldCheck, HeadphonesIcon,
  Star, ChevronRight,
} from "lucide-react";

const SOLUTIONS = [
  {
    icon: Building2,
    title: "Travel Agencies & Tour Operators",
    desc: "Supercharge your agency with AI. Auto-generate custom itineraries for clients in seconds, optimize budgets, and offer more destinations with less effort.",
    features: ["White-label AI planner", "Bulk itinerary generation", "Client portal access", "Custom branding"],
    color: "#e8c547",
    gradient: "from-[#1a1200] to-[#2a1e00]",
  },
  {
    icon: Users,
    title: "Corporate Travel Management",
    desc: "Streamline business travel for your entire team. Policy-compliant bookings, expense tracking, and AI-optimized routes for every employee.",
    features: ["Team dashboards", "Expense reports", "Policy enforcement", "Priority support"],
    color: "#60a5fa",
    gradient: "from-[#001428] to-[#001f3f]",
  },
  {
    icon: Plane,
    title: "Hotels & Hospitality",
    desc: "Integrate Safar AI into your booking flow. Offer guests personalized trip planning, upsell experiences, and drive direct bookings with AI recommendations.",
    features: ["Booking API integration", "Guest experience tools", "Upsell automation", "Analytics dashboard"],
    color: "#4ade80",
    gradient: "from-[#001a0d] to-[#002a14]",
  },
];

const FEATURES = [
  { icon: Zap,            title: "Instant AI responses",      desc: "Sub-3 second AI itineraries powered by Groq + Llama 3.3 70B" },
  { icon: Globe,          title: "120+ countries",            desc: "Domestic and international coverage with local expertise" },
  { icon: ShieldCheck,    title: "Enterprise security",       desc: "SOC2-ready infrastructure, data encryption, GDPR compliant" },
  { icon: BarChart3,      title: "Analytics & insights",      desc: "Real-time dashboards, booking trends, and traveller behaviour" },
  { icon: HeadphonesIcon, title: "Dedicated support",         desc: "24/7 account management and technical support for all plans" },
  { icon: ShieldCheck,    title: "Custom integrations",       desc: "REST API, webhooks, and white-label options for your stack" },
];

const PLANS = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "/mo",
    desc: "Perfect for small agencies and solo operators",
    features: ["500 AI trips/month", "1 team seat", "Basic analytics", "Email support", "Standard branding"],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹14,999",
    period: "/mo",
    desc: "For growing teams and mid-size businesses",
    features: ["5,000 AI trips/month", "10 team seats", "Advanced analytics", "Priority support", "White-label option", "API access"],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large agencies, hotels & corporates",
    features: ["Unlimited AI trips", "Unlimited seats", "Custom analytics", "Dedicated account manager", "Full white-label", "Custom API + SLA"],
    cta: "Contact sales",
    highlight: false,
  },
];

const TESTIMONIALS = [
  { name: "Rahul Mehta", role: "CEO, WanderLust Travels", quote: "Safar AI reduced our itinerary creation time from 3 hours to under 3 minutes. Our clients love the personalisation.", rating: 5 },
  { name: "Priya Sharma", role: "Travel Manager, TechCorp India", quote: "Managing 200+ business trips a month used to be a nightmare. Safar's corporate dashboard changed everything.", rating: 5 },
  { name: "Ankit Jain", role: "Founder, StayEasy Hotels", quote: "The booking API integration drove a 40% increase in direct bookings. ROI was clear within the first month.", rating: 5 },
];

export default function BusinessPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#2a2a2a]">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#e8c547] flex items-center justify-center text-[#0a0a0a] font-black text-xs">S</div>
          <span className="text-lg font-extrabold tracking-tight text-[#f0ede8]">safar<span className="text-[#e8c547]">.</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {[["Discover", "/explore"], ["Plan Trip", "/plan"], ["For Business", "/business"], ["Resources", "/resources"]].map(([label, href]) => (
            <Link key={label} href={href} className={`text-sm font-semibold transition-colors ${label === "For Business" ? "text-[#e8c547]" : "text-[#888] hover:text-[#f0ede8]"}`}>{label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm font-semibold text-[#888] hover:text-[#f0ede8] px-4 py-2 transition-colors">Log in</button>
          <Link href="/plan" className="bg-[#e8c547] hover:bg-[#f0d060] text-[#0a0a0a] text-sm font-bold px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5">Get started</Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-[#e8c547]/5 blur-[120px]" />
        </div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#1e1e1e] border border-[#2a2a2a] rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#e8c547] animate-pulse" />
            <span className="text-xs font-bold text-[#e8c547] tracking-widest uppercase">Safar for Business</span>
          </div>
          <h1 className="text-[clamp(44px,7vw,80px)] font-extrabold tracking-tight leading-[0.95] mb-6 text-[#f0ede8]">
            AI travel planning,<br />
            <span className="italic" style={{ fontFamily: "var(--font-serif, serif)", color: "#e8c547" }}>built for business.</span>
          </h1>
          <p className="text-lg text-[#888] max-w-2xl mx-auto leading-relaxed mb-10">
            Whether you run a travel agency, manage corporate travel, or operate hotels —
            Safar AI gives your team superpowers. Plan faster, serve better, earn more.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="#pricing" className="bg-[#e8c547] hover:bg-[#f0d060] text-[#0a0a0a] font-bold text-base px-8 py-4 rounded-full transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(232,197,71,0.25)]">
              View pricing
            </Link>
            <Link href="#solutions" className="flex items-center gap-2 text-sm font-semibold text-[#888] hover:text-[#f0ede8] transition-colors">
              See solutions <ArrowRight size={14} />
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {[["500+", "Business clients"], ["50K+", "Trips generated"], ["3 sec", "Avg AI response"], ["98%", "Client satisfaction"]].map(([val, lbl]) => (
              <div key={lbl} className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-5 text-center">
                <div className="text-3xl font-extrabold text-[#e8c547] mb-1">{val}</div>
                <div className="text-xs text-[#888] font-medium">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS ── */}
      <section id="solutions" className="py-20 px-6 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="text-xs font-bold text-[#e8c547] tracking-widest uppercase mb-3">Solutions</div>
            <h2 className="text-[clamp(32px,5vw,52px)] font-extrabold tracking-tight text-[#f0ede8]">
              Built for every kind of<br />
              <span className="italic" style={{ fontFamily: "var(--font-serif, serif)", color: "#e8c547" }}>travel business.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map(({ icon: Icon, title, desc, features, color, gradient }) => (
              <div key={title} className={`bg-gradient-to-br ${gradient} border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#444] transition-all group`}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                  <Icon size={22} style={{ color }} strokeWidth={1.8} />
                </div>
                <h3 className="text-xl font-bold text-[#f0ede8] mb-3 tracking-tight">{title}</h3>
                <p className="text-sm text-[#888] leading-relaxed mb-6">{desc}</p>
                <ul className="space-y-2.5">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-[#aaa]">
                      <CheckCircle size={14} style={{ color, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="#pricing" className="mt-8 flex items-center gap-2 text-sm font-bold transition-colors group-hover:gap-3" style={{ color }}>
                  Get started <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 px-6 bg-[#141414] border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="text-xs font-bold text-[#e8c547] tracking-widest uppercase mb-3">Platform</div>
            <h2 className="text-[clamp(32px,5vw,52px)] font-extrabold tracking-tight text-[#f0ede8]">
              Enterprise-grade,<br />
              <span className="italic" style={{ fontFamily: "var(--font-serif, serif)", color: "#e8c547" }}>startup-simple.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2a2a2a] rounded-2xl overflow-hidden border border-[#2a2a2a]">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-[#141414] p-8 hover:bg-[#1a1a1a] transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-[#e8c547]/10 border border-[#e8c547]/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon size={18} className="text-[#e8c547]" strokeWidth={1.8} />
                </div>
                <h3 className="text-base font-bold text-[#f0ede8] mb-2">{title}</h3>
                <p className="text-sm text-[#888] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 px-6 border-t border-[#2a2a2a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-bold text-[#e8c547] tracking-widest uppercase mb-3">Pricing</div>
            <h2 className="text-[clamp(32px,5vw,52px)] font-extrabold tracking-tight text-[#f0ede8] mb-4">
              Simple, transparent pricing.
            </h2>
            <p className="text-[#888] text-lg">Start free. Scale as you grow. No hidden fees.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map(({ name, price, period, desc, features, cta, highlight }) => (
              <div key={name} className={`relative rounded-2xl p-8 border transition-all ${highlight ? "bg-[#e8c547]/5 border-[#e8c547]/40 shadow-[0_0_40px_rgba(232,197,71,0.08)]" : "bg-[#141414] border-[#2a2a2a] hover:border-[#444]"}`}>
                {highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#e8c547] text-[#0a0a0a] text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-[#f0ede8] mb-1">{name}</h3>
                  <p className="text-xs text-[#888] mb-4">{desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-extrabold ${highlight ? "text-[#e8c547]" : "text-[#f0ede8]"}`}>{price}</span>
                    {period && <span className="text-[#888] text-sm">{period}</span>}
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-[#aaa]">
                      <CheckCircle size={14} className={highlight ? "text-[#e8c547]" : "text-[#4ade80]"} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/plan" className={`block text-center font-bold text-sm py-3 rounded-full transition-all hover:-translate-y-0.5 ${highlight ? "bg-[#e8c547] text-[#0a0a0a] hover:bg-[#f0d060]" : "bg-[#1e1e1e] text-[#f0ede8] border border-[#2a2a2a] hover:border-[#555]"}`}>
                  {cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-6 bg-[#141414] border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-bold text-[#e8c547] tracking-widest uppercase mb-3">Testimonials</div>
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-tight text-[#f0ede8] mb-12">
            Trusted by travel businesses<br />across India.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, quote, rating }) => (
              <div key={name} className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-2xl p-7 hover:border-[#444] transition-all">
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-[#e8c547] fill-[#e8c547]" />
                  ))}
                </div>
                <p className="text-[#ccc] text-sm leading-relaxed mb-6 italic">"{quote}"</p>
                <div>
                  <div className="font-bold text-sm text-[#f0ede8]">{name}</div>
                  <div className="text-xs text-[#888] mt-0.5">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-center border-t border-[#2a2a2a] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#e8c547]/5 blur-[80px]" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-[clamp(36px,6vw,64px)] font-extrabold tracking-tight leading-[0.95] text-[#f0ede8] mb-6">
            Ready to grow<br />
            <span className="italic" style={{ fontFamily: "var(--font-serif, serif)", color: "#e8c547" }}>your business?</span>
          </h2>
          <p className="text-[#888] text-lg mb-10">Join 500+ travel businesses already using Safar AI.</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="#pricing" className="bg-[#e8c547] hover:bg-[#f0d060] text-[#0a0a0a] font-bold text-base px-10 py-4 rounded-full transition-all hover:-translate-y-1">
              Start free trial →
            </Link>
            <Link href="mailto:business@safar.ai" className="text-sm font-semibold text-[#888] hover:text-[#f0ede8] transition-colors flex items-center gap-1">
              Talk to sales <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#2a2a2a] bg-[#141414] px-6 py-8 flex flex-wrap items-center justify-between gap-4">
        <span className="text-lg font-extrabold text-[#f0ede8]">safar<span className="text-[#e8c547]">.</span></span>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Contact"].map((l) => (
            <a key={l} href="#" className="text-xs text-[#888] hover:text-[#f0ede8] transition-colors">{l}</a>
          ))}
        </div>
        <p className="text-xs text-[#888]">© 2026 Safar AI. All rights reserved.</p>
      </footer>
    </main>
  );
}