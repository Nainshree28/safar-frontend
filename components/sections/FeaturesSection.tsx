"use client";

import { Map, Wallet, Plane, Hotel, UtensilsCrossed, Receipt, Star, Shield } from "lucide-react";

const STATS = [
  { value: "50K+", label: "Trips Planned" },
  { value: "120+", label: "Countries Covered" },
  { value: "4.9★", label: "User Rating" },
  { value: "2min", label: "Avg Plan Time" },
];

const FEATURES = [
  {
    icon: Map,
    title: "AI Itinerary Builder",
    desc: "Tell us your vibe, budget, and dates. Get a full day-by-day itinerary with timings, routes, and local tips — in seconds.",
    accent: "#e8c547",
  },
  {
    icon: Wallet,
    title: "Smart Budget Planner",
    desc: "Set your budget and watch Safar optimize every expense — flights, hotels, food, activities — to keep you under limit.",
    accent: "#4ade80",
  },
  {
    icon: Plane,
    title: "Flight, Train & Bus Finder",
    desc: "Compare flights, trains, and buses across all providers. Get the best price with AI-recommended travel combos.",
    accent: "#60a5fa",
  },
  {
    icon: Hotel,
    title: "Hotel Suggestions",
    desc: "Curated stays based on your style — backpacker hostels, boutique hotels, or luxury resorts. All within your budget.",
    accent: "#f472b6",
  },
  {
    icon: UtensilsCrossed,
    title: "Local Food & Culture",
    desc: "Discover authentic local restaurants, street food spots, and cultural experiences that guidebooks miss.",
    accent: "#fb923c",
  },
  {
    icon: Receipt,
    title: "Receipt Organizer",
    desc: "Upload all your bookings and receipts. Access everything — flights, hotels, activities — in one organized place.",
    accent: "#a78bfa",
  },
];

const TRUST = [
  { icon: Shield, color: "#4ade80", text: "No credit card required" },
  { icon: Star,   color: "#e8c547", text: "4.9 / 5 from 12k+ users" },
  { icon: Plane,  color: "#60a5fa", text: "Domestic & international trips" },
];

export default function FeaturesSection() {
  return (
    <section style={{
      padding: "96px 24px",
      borderTop: "1px solid #222",
      background: "#0a0a0a",
      fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,700;0,9..40,900&family=Cormorant+Garamond:ital,wght@1,700&display=swap');
      `}</style>

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* ── Stats row ── */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4,1fr)",
          gap: 14, marginBottom: 80,
        }}>
          {STATS.map(({ value, label }) => (
            <div key={label} style={{
              background: "#141414", border: "1px solid #222",
              borderRadius: 18, padding: "28px 20px", textAlign: "center",
            }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#e8c547", letterSpacing: "-1px", lineHeight: 1 }}>
                {value}
              </div>
              <div style={{ fontSize: 12.5, color: "#555", fontWeight: 600, marginTop: 6 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* ── Section header ── */}
        <div style={{ marginBottom: 48 }}>
          <div style={{
            fontSize: 10.5, fontWeight: 800, color: "#e8c547",
            letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12,
          }}>
            Everything you need
          </div>
          <h2 style={{
            fontSize: "clamp(34px,4.5vw,54px)", fontWeight: 900,
            letterSpacing: "-2px", lineHeight: 1.05, color: "#f0ede8", margin: 0,
          }}>
            One platform.{" "}
            <span style={{
              fontFamily: "'Cormorant Garamond',Georgia,serif",
              fontStyle: "italic", fontWeight: 700, color: "#e8c547",
            }}>
              Infinite journeys.
            </span>
          </h2>
        </div>

        {/* ── Features grid ── */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          border: "1px solid #222", borderRadius: 20, overflow: "hidden",
        }}>
          {FEATURES.map(({ icon: Icon, title, desc, accent }, i) => (
            <div
              key={title}
              style={{
                background: "#141414",
                borderRight: (i % 3 !== 2) ? "1px solid #222" : "none",
                borderBottom: (i < 3) ? "1px solid #222" : "none",
                padding: "36px 30px",
                transition: "background 220ms",
                cursor: "default",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#1a1a1a"}
              onMouseLeave={e => e.currentTarget.style.background = "#141414"}
            >
              {/* Icon */}
              <div style={{
                width: 48, height: 48, borderRadius: 14, marginBottom: 20,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: `${accent}14`, border: `1px solid ${accent}22`,
                transition: "transform 220ms",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
                onMouseLeave={e => e.currentTarget.style.transform = ""}
              >
                <Icon size={21} style={{ color: accent }} strokeWidth={1.8} />
              </div>
              <h3 style={{
                fontSize: 16, fontWeight: 800, letterSpacing: "-0.4px",
                color: "#f0ede8", marginBottom: 10,
              }}>
                {title}
              </h3>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.65, margin: 0 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* ── Trust bar ── */}
        <div style={{
          marginTop: 60, display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "center", gap: 40,
        }}>
          {TRUST.map(({ icon: Icon, color, text }) => (
            <div key={text} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#555" }}>
              <Icon size={14} style={{ color }} />
              {text}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}