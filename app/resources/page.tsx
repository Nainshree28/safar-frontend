"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, BookOpen, Compass, Map, Wallet, Utensils, Plane, Search } from "lucide-react";

const CATEGORIES = ["All", "Destinations", "Budget Tips", "Food & Culture", "Flights & Trains", "AI Travel", "India Trips"];

const FEATURED = {
  title: "The Ultimate Guide to Planning a Budget Trip Across India in 2026",
  excerpt: "From Ladakh's high passes to Kerala's backwaters — a complete AI-powered roadmap for the Indian traveller with realistic budgets, train routes, and hidden gems.",
  category: "India Trips",
  readTime: "12 min read",
  date: "Jun 1, 2026",
  emoji: "🏔",
  gradient: "from-[#0f3460] to-[#533483]",
};

const ARTICLES = [
  {
    title: "Paris on ₹1.2L: The Indian Traveller's Complete Guide",
    excerpt: "Everything you need — flights from Delhi, best hostels near the Eiffel Tower, and the cheapest Michelin experiences.",
    category: "Destinations",
    readTime: "8 min",
    date: "May 28, 2026",
    emoji: "🗼",
    color: "#e8c547",
  },
  {
    title: "How AI is Changing the Way We Travel in 2026",
    excerpt: "From natural language itineraries to real-time budget optimization — the revolution that's saving travellers lakhs.",
    category: "AI Travel",
    readTime: "6 min",
    date: "May 24, 2026",
    emoji: "🤖",
    color: "#60a5fa",
  },
  {
    title: "Goa in ₹18,000: The Budget Blueprint",
    excerpt: "5 days in Goa from Delhi — train tickets, ₹800/night hostels, beach shacks, and Dudhsagar Falls. All under budget.",
    category: "Budget Tips",
    readTime: "7 min",
    date: "May 20, 2026",
    emoji: "🏖",
    color: "#4ade80",
  },
  {
    title: "Street Food Trail: India's 10 Cities Ranked by Flavour",
    excerpt: "From Amritsar's kulchas to Chennai's filter coffee — a data-driven guide to India's best street food cities.",
    category: "Food & Culture",
    readTime: "9 min",
    date: "May 16, 2026",
    emoji: "🍜",
    color: "#fb923c",
  },
  {
    title: "Delhi to Anywhere: Best Train Routes for Budget Travellers",
    excerpt: "IRCTC hacks, sleeper vs AC tiers, tatkal strategies, and the 15 most scenic rail journeys from New Delhi.",
    category: "Flights & Trains",
    readTime: "10 min",
    date: "May 12, 2026",
    emoji: "🚆",
    color: "#a78bfa",
  },
  {
    title: "Manali in December: Snow, Budget & Survival Guide",
    excerpt: "How to reach Manali in winter, what it costs, where to stay under ₹1,500/night, and how to beat altitude sickness.",
    category: "India Trips",
    readTime: "8 min",
    date: "May 8, 2026",
    emoji: "🏔",
    color: "#e8c547",
  },
  {
    title: "Tokyo Under ₹95,000: A 7-Day Itinerary Built by AI",
    excerpt: "We asked Safar AI to plan the perfect Tokyo trip. The result? A ₹94,200 itinerary with zero wasted hours.",
    category: "Destinations",
    readTime: "11 min",
    date: "May 4, 2026",
    emoji: "🗾",
    color: "#f472b6",
  },
  {
    title: "How to Find Cheap Flights from India: The Complete Playbook",
    excerpt: "Incognito mode myths, the best booking windows, credit card points, and 12 tools that actually work in 2026.",
    category: "Flights & Trains",
    readTime: "9 min",
    date: "Apr 30, 2026",
    emoji: "✈",
    color: "#60a5fa",
  },
  {
    title: "Bali for Indians: Visa, Budget & What Nobody Tells You",
    excerpt: "Visa-on-arrival tips, honest cost breakdown, Ubud vs Seminyak, and why April is the best month to go.",
    category: "Destinations",
    readTime: "10 min",
    date: "Apr 26, 2026",
    emoji: "🌺",
    color: "#4ade80",
  },
];

interface GuideItem {
  icon: React.ElementType;
  title: string;
  count: string;
  color: string;
}

const GUIDES: GuideItem[] = [
  { icon: Map,      title: "Destination guides", count: "48 guides",   color: "#e8c547" },
  { icon: Wallet,   title: "Budget planning",    count: "24 articles", color: "#4ade80" },
  { icon: Utensils, title: "Food & culture",     count: "31 articles", color: "#fb923c" },
  { icon: Plane,    title: "Flights & trains",   count: "19 articles", color: "#60a5fa" },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = ARTICLES.filter((a) => {
    const matchCat = activeCategory === "All" || a.category === activeCategory;
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="min-h-screen bg-[#0a0a0a]">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#2a2a2a]">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#e8c547] flex items-center justify-center text-[#0a0a0a] font-black text-xs">
            S
          </div>
          <span className="text-lg font-extrabold tracking-tight text-[#f0ede8]">
            safar<span className="text-[#e8c547]">.</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {(
            [
              ["Discover",     "/explore"],
              ["Plan Trip",    "/plan"],
              ["For Business", "/business"],
              ["Resources",    "/resources"],
            ] as [string, string][]
          ).map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className={`text-sm font-semibold transition-colors ${
                label === "Resources"
                  ? "text-[#e8c547]"
                  : "text-[#888] hover:text-[#f0ede8]"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="text-sm font-semibold text-[#888] hover:text-[#f0ede8] px-4 py-2 transition-colors">
            Log in
          </button>
          <Link
            href="/plan"
            className="bg-[#e8c547] hover:bg-[#f0d060] text-[#0a0a0a] text-sm font-bold px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="pt-32 pb-16 px-6 border-b border-[#2a2a2a] bg-[#141414]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={14} className="text-[#e8c547]" />
            <span className="text-xs font-bold text-[#e8c547] tracking-widest uppercase">
              Resources &amp; Travel Guides
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-[clamp(36px,6vw,64px)] font-extrabold tracking-tight leading-[0.95] text-[#f0ede8] mb-4">
                Travel smarter.
                <br />
                <span
                  className="italic"
                  style={{ fontFamily: "var(--font-serif, serif)", color: "#e8c547" }}
                >
                  Know more.
                </span>
              </h1>
              <p className="text-[#888] text-lg max-w-lg leading-relaxed">
                AI-powered guides, budget breakdowns, destination deep-dives, and travel hacks —
                all written for Indian travellers.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl pl-10 pr-4 py-3 text-sm text-[#f0ede8] placeholder:text-[#555] outline-none focus:border-[#e8c547]/40 transition-colors"
              />
            </div>
          </div>

          {/* Category quick links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
            {GUIDES.map(({ icon: Icon, title, count, color }) => (
              <button
                key={title}
                onClick={() => setActiveCategory(title)}
                className="flex items-center gap-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-4 hover:border-[#444] transition-all text-left group"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                >
                  <Icon size={16} style={{ color }} strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#f0ede8] group-hover:text-[#e8c547] transition-colors">
                    {title}
                  </div>
                  <div className="text-xs text-[#888]">{count}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section className="py-12 px-6 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-bold text-[#888] tracking-widest uppercase mb-6">
            Featured guide
          </div>
          <Link
            href="#"
            className={`group block bg-gradient-to-br ${FEATURED.gradient} border border-[#2a2a2a] rounded-2xl p-10 hover:border-[#555] transition-all`}
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="text-6xl">{FEATURED.emoji}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold bg-[#e8c547]/15 text-[#e8c547] border border-[#e8c547]/25 px-3 py-1 rounded-full">
                    {FEATURED.category}
                  </span>
                  <span className="text-xs text-[#888] flex items-center gap-1">
                    <Clock size={11} /> {FEATURED.readTime}
                  </span>
                  <span className="text-xs text-[#888]">{FEATURED.date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#f0ede8] leading-tight mb-4 tracking-tight group-hover:text-[#e8c547] transition-colors">
                  {FEATURED.title}
                </h2>
                <p className="text-[#888] leading-relaxed mb-6 max-w-2xl">{FEATURED.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#e8c547] group-hover:gap-3 transition-all">
                  Read full guide <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── ARTICLES GRID ── */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Filter tabs */}
          <div className="flex gap-2 flex-wrap mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeCategory === cat
                    ? "bg-[#e8c547] text-[#0a0a0a] border-[#e8c547]"
                    : "bg-transparent text-[#888] border-[#2a2a2a] hover:border-[#444] hover:text-[#f0ede8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#555] font-medium mb-6">
            {filtered.length} article{filtered.length !== 1 ? "s" : ""}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(({ title, excerpt, category, readTime, date, emoji, color }) => (
              <Link
                href="#"
                key={title}
                className="group bg-[#141414] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-[#444] transition-all"
              >
                {/* Card top */}
                <div
                  className="h-36 flex items-center justify-center relative"
                  style={{ background: `${color}08` }}
                >
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {emoji}
                  </span>
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[10px] font-bold px-2 py-1 rounded-full border"
                      style={{
                        color,
                        background: `${color}12`,
                        borderColor: `${color}25`,
                      }}
                    >
                      {category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs text-[#888] flex items-center gap-1">
                      <Clock size={10} /> {readTime}
                    </span>
                    <span className="text-xs text-[#888]">{date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#f0ede8] leading-snug mb-2 group-hover:text-[#e8c547] transition-colors line-clamp-2">
                    {title}
                  </h3>
                  <p className="text-xs text-[#888] leading-relaxed line-clamp-2">{excerpt}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#888] group-hover:text-[#e8c547] group-hover:gap-2 transition-all">
                    Read more <ArrowRight size={11} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Compass size={40} className="text-[#333] mx-auto mb-4" />
              <p className="text-[#888] font-medium">No articles found for &quot;{search}&quot;</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-4 text-sm text-[#e8c547] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="py-20 px-6 bg-[#141414] border-t border-[#2a2a2a]">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-3xl mb-6">✉️</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#f0ede8] mb-3">
            Get travel guides in your inbox.
          </h2>
          <p className="text-[#888] mb-8">
            Weekly destination guides, budget tips, and AI travel hacks — free forever.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-[#f0ede8] placeholder:text-[#555] outline-none focus:border-[#e8c547]/40 transition-colors"
            />
            <button className="bg-[#e8c547] hover:bg-[#f0d060] text-[#0a0a0a] font-bold text-sm px-6 py-3 rounded-xl transition-all hover:-translate-y-0.5 whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-[#555] mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#2a2a2a] bg-[#141414] px-6 py-8 flex flex-wrap items-center justify-between gap-4">
        <span className="text-lg font-extrabold text-[#f0ede8]">
          safar<span className="text-[#e8c547]">.</span>
        </span>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Contact"].map((l) => (
            <a key={l} href="#" className="text-xs text-[#888] hover:text-[#f0ede8] transition-colors">
              {l}
            </a>
          ))}
        </div>
        <p className="text-xs text-[#888]">© 2026 Safar AI. All rights reserved.</p>
      </footer>
    </main>
  );
}