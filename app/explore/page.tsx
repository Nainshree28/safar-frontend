"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Clock, TrendingUp, ArrowRight, Compass,
  LayoutDashboard, Map, List, BarChart2, Users,
  Settings, LogOut, Bell, Globe, ChevronRight,
  Zap, Star, Eye,
} from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

const ALL_DESTINATIONS = [
  { id: "goa",        name: "Goa",        country: "India",       emoji: "🏖", tagline: "Sun, sand & seafood",          avgBudget: 4200,   bestDays: "4–5 days",  tags: ["Beach","Food","Nightlife"],      trending: false, match: 89, tier: null,      bg: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80" },
  { id: "manali",     name: "Manali",     country: "India",       emoji: "🏔", tagline: "Mountains & adventure",        avgBudget: 3800,   bestDays: "5–6 days",  tags: ["Adventure","Snow","Trek"],       trending: false, match: 91, tier: null,      bg: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80" },
  { id: "bali",       name: "Bali",       country: "Indonesia",   emoji: "🌺", tagline: "Island of gods",               avgBudget: 8400,   bestDays: "7 days",    tags: ["Temples","Beach","Wellness"],    trending: true,  match: 98, tier: "premium", bg: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80" },
  { id: "paris",      name: "Paris",      country: "France",      emoji: "🗼", tagline: "City of lights & love",        avgBudget: 12200,  bestDays: "6–7 days",  tags: ["Romance","Culture","Food"],      trending: true,  match: 95, tier: null,      bg: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80" },
  { id: "tokyo",      name: "Tokyo",      country: "Japan",       emoji: "🗾", tagline: "Ancient traditions meet hyper-modern technology", avgBudget: 9800, bestDays: "7–8 days", tags: ["Culture","Tech","Food"], trending: false, match: 92, tier: null, bg: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80" },
  { id: "maldives",   name: "Maldives",   country: "Maldives",    emoji: "🐠", tagline: "Crystal clear paradise",       avgBudget: 25000,  bestDays: "5–7 days",  tags: ["Luxury","Dive","Romance"],       trending: false, match: 87, tier: "premium", bg: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80" },
  { id: "rajasthan",  name: "Rajasthan",  country: "India",       emoji: "🏰", tagline: "Land of kings & forts",        avgBudget: 5500,   bestDays: "7–10 days", tags: ["History","Culture","Desert"],    trending: false, match: 84, tier: null,      bg: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80" },
  { id: "dubai",      name: "Dubai",      country: "UAE",         emoji: "🏙", tagline: "Where dreams are built",       avgBudget: 15000,  bestDays: "4–5 days",  tags: ["Luxury","Shopping","Modern"],    trending: true,  match: 90, tier: null,      bg: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80" },
  { id: "kerala",     name: "Kerala",     country: "India",       emoji: "🌴", tagline: "God's own country",            avgBudget: 5000,   bestDays: "6–7 days",  tags: ["Nature","Backwaters","Ayurveda"], trending: false, match: 86, tier: null,   bg: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80" },
  { id: "singapore",  name: "Singapore",  country: "Singapore",   emoji: "🦁", tagline: "Garden city of Asia",          avgBudget: 11000,  bestDays: "4–5 days",  tags: ["Modern","Food","Shopping"],      trending: true,  match: 93, tier: null,      bg: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80" },
  { id: "ladakh",     name: "Ladakh",     country: "India",       emoji: "🏞", tagline: "Land of high passes",          avgBudget: 7500,   bestDays: "7–8 days",  tags: ["Adventure","Scenic","Trek"],     trending: true,  match: 88, tier: null,      bg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" },
  { id: "amsterdam",  name: "Amsterdam",  country: "Netherlands", emoji: "🚲", tagline: "Canals & culture",             avgBudget: 14000,  bestDays: "4–5 days",  tags: ["Culture","Art","History"],       trending: false, match: 82, tier: null,      bg: "https://images.unsplash.com/photo-1534351590666-13e3e96b5702?w=800&q=80" },
];

const TRENDING_INTEL = [
  { name: "St. Moritz", country: "Switzerland", badge: "HOT",    color: "#e8c547" },
  { name: "Banff",      country: "Canada",      badge: "NEW",    color: "#4ade80" },
  { name: "Jaipur",     country: "India",       badge: "STEADY", color: "#94a3b8" },
];

const ALL_TAGS = ["ALL DESTINATIONS", "BEACH", "ADVENTURE", "CULTURE", "LUXURY", "HISTORY"];

const SIDEBAR_NAV = [
  { icon: LayoutDashboard, label: "Dashboard",   active: false },
  { icon: Globe,           label: "Explorer",    active: true  },
  { icon: List,            label: "Itineraries", active: false },
  { icon: BarChart2,       label: "Insights",    active: false },
  { icon: Users,           label: "Concierge",   active: false },
];

function formatBudget(n: number) {
  if (n >= 10000) return `$${(n / 100).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  return `$${(n / 100).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

// ── Destination Card ──────────────────────────────────────────────────────────

function DestCard({ dest, size }: { dest: typeof ALL_DESTINATIONS[0]; size: "full" | "half" | "small" }) {
  const [hov, setHov] = useState(false);

  const btnLabel = size === "full" ? "CONFIGURE ITINERARY" : size === "half" ? (dest.match >= 95 ? "PLAN WITH AI" : "EXPLORE") : "PLAN";

  return (
    <Link
      href={`/plan?q=Plan a trip to ${dest.name}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "block", position: "relative", borderRadius: 16,
        overflow: "hidden", textDecoration: "none",
        transition: "transform 200ms, box-shadow 200ms",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
        boxShadow: hov ? "0 20px 60px rgba(0,0,0,0.6)" : "0 4px 20px rgba(0,0,0,0.3)",
        height: size === "full" ? 280 : size === "half" ? 300 : 240,
        flexShrink: 0,
      }}
    >
      {/* BG image */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${dest.bg})`, backgroundSize: "cover", backgroundPosition: "center", transition: "transform 400ms", transform: hov ? "scale(1.04)" : "scale(1)" }} />
      {/* Overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)" }} />

      {/* Top badges */}
      <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
        <div style={{ padding: "4px 10px", borderRadius: 999, background: "rgba(232,197,71,0.18)", border: "1px solid rgba(232,197,71,0.4)", fontSize: 10, fontWeight: 800, color: "#e8c547", letterSpacing: "0.06em" }}>
          {dest.match}% MATCH
        </div>
        {dest.tier === "premium" && (
          <div style={{ padding: "4px 10px", borderRadius: 999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", fontSize: 10, fontWeight: 700, color: "#fff", letterSpacing: "0.06em" }}>
            PREMIUM
          </div>
        )}
        {dest.trending && !dest.tier && (
          <div style={{ padding: "4px 10px", borderRadius: 999, background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", fontSize: 10, fontWeight: 700, color: "#4ade80", letterSpacing: "0.06em" }}>
            TRENDING
          </div>
        )}
      </div>

      {/* Bottom content */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: size === "small" ? "16px" : "20px" }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", margin: "0 0 4px", textTransform: "uppercase" }}>{dest.country}</p>
        <h3 style={{ fontSize: size === "full" ? 38 : size === "half" ? 30 : 24, fontWeight: 900, color: "#fff", margin: "0 0 6px", letterSpacing: "-0.5px", lineHeight: 1.1, fontFamily: "'DM Serif Display', serif" }}>
          {dest.name}
        </h3>
        {size !== "small" && (
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", margin: "0 0 14px", lineHeight: 1.5 }}>{dest.tagline}</p>
        )}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", margin: "0 0 2px", fontWeight: 700, letterSpacing: "0.1em" }}>AVG BUDGET</p>
            <p style={{ fontSize: 15, fontWeight: 900, color: "#e8c547", margin: 0 }}>
              ${dest.avgBudget.toLocaleString()} <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.4)" }}>/ wk</span>
            </p>
          </div>
          <button
            onClick={e => e.preventDefault()}
            style={{ padding: size === "small" ? "7px 14px" : "9px 18px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.3)", background: hov ? "rgba(232,197,71,0.9)" : "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)", color: hov ? "#0a0a0a" : "#fff", fontSize: 10, fontWeight: 800, cursor: "pointer", letterSpacing: "0.08em", transition: "all 200ms", fontFamily: "inherit" }}
          >
            {btnLabel}
          </button>
        </div>
      </div>
    </Link>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function ExplorePage() {
  const [search,    setSearch]    = useState("");
  const [activeTag, setActiveTag] = useState("ALL DESTINATIONS");
  const [searchFoc, setSearchFoc] = useState(false);

  const filtered = ALL_DESTINATIONS.filter((d) => {
    const q = search.toLowerCase();
    const matchSearch = !q || d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q);
    const matchTag = activeTag === "ALL DESTINATIONS" || d.tags.some(t => t.toUpperCase() === activeTag);
    return matchSearch && matchTag;
  });

  // Layout: first = full-width, second+third = half, rest = small grid
  const [first, second, third, ...rest] = filtered;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0a0a0a", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", color: "#f0ede8" }}>

      {/* ── SIDEBAR ── */}
      <aside style={{ width: 196, background: "#0d0d0d", borderRight: "1px solid #1a1a1a", display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 50 }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: "#e8c547", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Compass size={16} color="#0a0a0a" strokeWidth={2.5} />
            </div>
            <div>
              <p style={{ fontSize: 16, fontWeight: 900, color: "#f0ede8", margin: 0, letterSpacing: "-0.3px" }}>Safar</p>
              <p style={{ fontSize: 8, color: "#333", margin: 0, fontWeight: 700, letterSpacing: "0.12em" }}>AI</p>
            </div>
          </Link>
        </div>

        {/* User chip */}
        <div style={{ margin: "0 12px 20px", padding: "10px 12px", borderRadius: 10, background: "#141414", border: "1px solid #1f1f1f", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#1a1a1a", border: "2px solid #e8c547", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 10, fontWeight: 900, color: "#e8c547" }}>SA</span>
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#c8c0b5", margin: 0 }}>Safar AI</p>
            <p style={{ fontSize: 9, color: "#3a3a3a", margin: 0, letterSpacing: "0.08em", fontWeight: 600 }}>PREMIUM INTELLIGENCE</p>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: "0 8px", flex: 1 }}>
          {SIDEBAR_NAV.map(({ icon: Icon, label, active }) => (
            <button key={label}
              style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "10px 12px", borderRadius: 10, border: "none", background: active ? "#1a1a1a" : "transparent", color: active ? "#f0ede8" : "#404040", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: active ? 700 : 500, transition: "all 150ms", marginBottom: 2, borderLeft: active ? "2px solid #e8c547" : "2px solid transparent" }}
              onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.color = "#888"; (e.currentTarget as HTMLElement).style.background = "#141414"; } }}
              onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.color = "#404040"; (e.currentTarget as HTMLElement).style.background = "transparent"; } }}>
              <Icon size={15} color={active ? "#e8c547" : undefined} />
              {label}
            </button>
          ))}
        </nav>

        {/* Upgrade card */}
        <div style={{ margin: "12px", padding: "14px", borderRadius: 12, background: "linear-gradient(135deg, #1a1500, #0f0f00)", border: "1px solid #2a2200" }}>
          <p style={{ fontSize: 11, fontWeight: 800, color: "#e8c547", margin: "0 0 4px", letterSpacing: "0.04em" }}>UPGRADE TO ELITE</p>
          <p style={{ fontSize: 10, color: "#4a4020", margin: "0 0 10px", lineHeight: 1.5 }}>Private jet routing & concierge access.</p>
          <button style={{ width: "100%", padding: "7px", borderRadius: 8, border: "none", background: "#e8c547", color: "#0a0a0a", fontFamily: "inherit", fontSize: 10, fontWeight: 800, cursor: "pointer", letterSpacing: "0.06em" }}>
            UPGRADE →
          </button>
        </div>

        {/* Bottom */}
        <div style={{ padding: "10px 8px 16px", borderTop: "1px solid #161616" }}>
          {[{ icon: Settings, label: "Settings" }, { icon: LogOut, label: "Logout" }].map(({ icon: Icon, label }) => (
            <button key={label}
              style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 12px", borderRadius: 9, border: "none", background: "transparent", color: "#333", cursor: "pointer", fontFamily: "inherit", fontSize: 12, transition: "all 150ms" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#666"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#333"}>
              <Icon size={14} />{label}
            </button>
          ))}
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div style={{ marginLeft: 196, flex: 1, display: "flex", flexDirection: "column" }}>

        {/* Top navbar */}
        <header style={{ height: 56, display: "flex", alignItems: "center", gap: 16, padding: "0 28px", background: "#0d0d0d", borderBottom: "1px solid #1a1a1a", position: "sticky", top: 0, zIndex: 40 }}>
          {/* Logo text */}
          <span style={{ fontSize: 20, fontWeight: 900, color: "#e8c547", letterSpacing: "-0.5px", marginRight: 8, fontFamily: "'DM Serif Display', serif" }}>Safar</span>

          {/* Search */}
          <div style={{ flex: 1, position: "relative", maxWidth: 400 }}>
            <Search size={13} color="#444" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              placeholder="Search for 'Private Villas in Bali'..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onFocus={() => setSearchFoc(true)}
              onBlur={() => setSearchFoc(false)}
              style={{ width: "100%", padding: "8px 12px 8px 34px", borderRadius: 10, border: `1px solid ${searchFoc ? "rgba(232,197,71,0.3)" : "#1f1f1f"}`, background: "#111", color: "#c8c0b5", fontFamily: "inherit", fontSize: 12, outline: "none", transition: "border-color 180ms", boxSizing: "border-box" }}
            />
          </div>

          <div style={{ flex: 1 }} />

          {/* Nav links */}
          {["Explorer", "Market", "Concierge"].map((l, i) => (
            <button key={l} style={{ fontSize: 13, fontWeight: i === 0 ? 800 : 500, color: i === 0 ? "#f0ede8" : "#444", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", borderBottom: i === 0 ? "1px solid #e8c547" : "none", paddingBottom: i === 0 ? 2 : 0 }}>
              {l}
            </button>
          ))}

          <button style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid #1f1f1f", background: "#111", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#444" }}>
            <Bell size={13} />
          </button>
          <button style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid #1f1f1f", background: "#111", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#444" }}>
            <Globe size={13} />
          </button>
          <button style={{ padding: "7px 16px", borderRadius: 999, border: "none", background: "#e8c547", color: "#0a0a0a", fontFamily: "inherit", fontSize: 11, fontWeight: 800, cursor: "pointer", letterSpacing: "0.06em" }}>
            CREATE TRIP
          </button>
          {/* Avatar */}
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#1a1a1a", border: "2px solid #2a2a2a", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: "#e8c547" }}>SA</span>
          </div>
        </header>

        {/* Page content */}
        <div style={{ display: "flex", flex: 1 }}>

          {/* Center: main feed */}
          <div style={{ flex: 1, padding: "32px 28px", overflowY: "auto", maxHeight: "calc(100vh - 56px)" }}>

            {/* Heading */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 24, height: 1, background: "#e8c547" }} />
                <span style={{ fontSize: 10, fontWeight: 800, color: "#e8c547", letterSpacing: "0.2em" }}>CURATED INTELLIGENCE</span>
              </div>
              <h1 style={{ fontSize: 42, fontWeight: 900, color: "#f0ede8", margin: "0 0 10px", letterSpacing: "-1px", lineHeight: 1.1, fontFamily: "'DM Serif Display', serif" }}>
                Global Curation
              </h1>
              <p style={{ fontSize: 14, color: "#555", maxWidth: 520, lineHeight: 1.6, margin: "0 0 24px" }}>
                Discover your next destination through the lens of precision data and high-end editorial curation. Safar Intelligence maps the world's most exclusive experiences.
              </p>

              {/* Filter bar */}
              <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 12, padding: "12px 16px" }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                  {ALL_TAGS.map(tag => (
                    <button key={tag} onClick={() => setActiveTag(tag)}
                      style={{ padding: "6px 14px", borderRadius: 999, border: `1px solid ${activeTag === tag ? "#e8c547" : "#2a2a2a"}`, background: activeTag === tag ? "#e8c547" : "transparent", color: activeTag === tag ? "#0a0a0a" : "#555", cursor: "pointer", fontSize: 11, fontWeight: 700, fontFamily: "inherit", letterSpacing: "0.06em", transition: "all 150ms" }}>
                      {tag}
                    </button>
                  ))}
                </div>
                <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 8, border: "1px solid #2a2a2a", background: "transparent", color: "#444", cursor: "pointer", fontSize: 11, fontWeight: 700, fontFamily: "inherit", letterSpacing: "0.08em" }}>
                  <span style={{ fontSize: 13 }}>⊞</span> ADVANCED FILTERS
                </button>
              </div>
            </div>

            {/* Cards layout */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {/* Row 1: two half cards */}
              {filtered.length >= 2 && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <DestCard dest={filtered[0]} size="half" />
                  <DestCard dest={filtered[1]} size="half" />
                </div>
              )}
              {/* Row 2: full-width featured */}
              {filtered.length >= 3 && (
                <DestCard dest={filtered[2]} size="full" />
              )}
              {/* Row 3+: two cols */}
              {filtered.length > 3 && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {filtered.slice(3).map(dest => (
                    <DestCard key={dest.id} dest={dest} size="small" />
                  ))}
                </div>
              )}
              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "60px 20px", color: "#333" }}>
                  <p style={{ fontSize: 14 }}>No destinations found.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right panel */}
          <aside style={{ width: 240, flexShrink: 0, borderLeft: "1px solid #1a1a1a", padding: "28px 20px", overflowY: "auto", maxHeight: "calc(100vh - 56px)" }}>

            {/* Market Insight */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#f0ede8", letterSpacing: "0.06em" }}>MARKET INSIGHT</span>
                <TrendingUp size={13} color="#e8c547" />
              </div>
              {[
                { title: "Seasonal Pivot", body: "Luxury travel demand for Swiss Alps is up +24% this week due to early snowfall." },
                { title: "Currency Advantage", body: "Bali remains a high-value sector with local operational costs down 12%." },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 800, color: "#d4c8b8", margin: "0 0 4px" }}>{item.title}</p>
                  <p style={{ fontSize: 11, color: "#444", margin: "0 0 0", lineHeight: 1.55 }}>{item.body}</p>
                </div>
              ))}
              <button style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, fontWeight: 800, color: "#e8c547", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.06em", padding: 0 }}>
                FULL INTEL REPORT <ArrowRight size={11} />
              </button>
            </div>

            <div style={{ height: 1, background: "#1a1a1a", marginBottom: 24 }} />

            {/* Trending Intel */}
            <div style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#f0ede8", letterSpacing: "0.06em", marginBottom: 14 }}>TRENDING INTEL</p>
              {TRENDING_INTEL.map((item) => (
                <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: "#141414", border: "1px solid #1f1f1f", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                    🏔
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#c8c0b5" }}>{item.name}</span>
                      <span style={{ fontSize: 8, fontWeight: 800, color: item.color, letterSpacing: "0.08em" }}>{item.badge}</span>
                    </div>
                    <span style={{ fontSize: 10, color: "#3a3a3a" }}>{item.country}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ height: 1, background: "#1a1a1a", marginBottom: 24 }} />

            {/* Live Access */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#f0ede8", letterSpacing: "0.06em", marginBottom: 12 }}>LIVE ACCESS</p>
              <div style={{ display: "flex", alignItems: "center", gap: -4, marginBottom: 10 }}>
                {[...Array(4)].map((_, i) => (
                  <div key={i} style={{ width: 26, height: 26, borderRadius: "50%", background: i < 3 ? "#1a1a1a" : "#2a2a2a", border: "2px solid #0a0a0a", marginLeft: i > 0 ? -8 : 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#666", fontWeight: 700 }}>
                    {i < 3 ? "👤" : "+12"}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 11, color: "#3a3a3a", lineHeight: 1.5, marginBottom: 12 }}>
                Elite members are currently booking in <span style={{ color: "#e8c547", fontWeight: 700 }}>8 destinations.</span>
              </p>
              <button style={{ width: "100%", padding: "8px", borderRadius: 8, border: "1px solid #2a2a2a", background: "transparent", color: "#666", fontFamily: "inherit", fontSize: 10, fontWeight: 700, cursor: "pointer", letterSpacing: "0.06em", transition: "all 150ms" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#444"; (e.currentTarget as HTMLElement).style.color = "#aaa"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2a2a2a"; (e.currentTarget as HTMLElement).style.color = "#666"; }}>
                VIEW NETWORK
              </button>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,900&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #1f1f1f; border-radius: 3px; }
      `}</style>
    </div>
  );
}