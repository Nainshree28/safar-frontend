"use client";

import Link from "next/link";
import { ArrowRight, Clock, TrendingUp } from "lucide-react";

const DESTINATIONS = [
  {
    id: "goa", name: "Goa", country: "India", emoji: "🏖",
    tagline: "Sun, sand & seafood", avgBudget: 18000,
    bestDays: "4–5 days", tags: ["Beach", "Nightlife", "Food"],
    img: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=600&q=75",
    trending: true,
  },
  {
    id: "paris", name: "Paris", country: "France", emoji: "🗼",
    tagline: "City of lights & love", avgBudget: 110000,
    bestDays: "6–7 days", tags: ["Romance", "Culture", "Food"],
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=75",
    trending: false,
  },
  {
    id: "tokyo", name: "Tokyo", country: "Japan", emoji: "🗾",
    tagline: "Tradition meets future", avgBudget: 95000,
    bestDays: "7–8 days", tags: ["Culture", "Tech", "Anime"],
    img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=75",
    trending: true,
  },
  {
    id: "manali", name: "Manali", country: "India", emoji: "🏔",
    tagline: "Mountains & adventure", avgBudget: 12000,
    bestDays: "5–6 days", tags: ["Adventure", "Snow", "Trek"],
    img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=75",
    trending: false,
  },
  {
    id: "bali", name: "Bali", country: "Indonesia", emoji: "🌺",
    tagline: "Island of gods", avgBudget: 65000,
    bestDays: "7 days", tags: ["Temples", "Beach", "Wellness"],
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=75",
    trending: true,
  },
  {
    id: "rajasthan", name: "Rajasthan", country: "India", emoji: "🏰",
    tagline: "Land of kings & forts", avgBudget: 22000,
    bestDays: "7–10 days", tags: ["History", "Culture", "Desert"],
    img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=75",
    trending: false,
  },
  {
    id: "maldives", name: "Maldives", country: "Maldives", emoji: "🐠",
    tagline: "Crystal clear paradise", avgBudget: 180000,
    bestDays: "5–7 days", tags: ["Luxury", "Dive", "Romance"],
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=75",
    trending: false,
  },
  {
    id: "dubai", name: "Dubai", country: "UAE", emoji: "🏙",
    tagline: "Where dreams are built", avgBudget: 85000,
    bestDays: "4–5 days", tags: ["Luxury", "Shopping", "Modern"],
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=75",
    trending: true,
  },
];

function formatBudget(n: number): string {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
}

function DestCard({ dest }: { dest: typeof DESTINATIONS[0] }) {
  return (
    <Link
      href={`/plan?destination=${dest.id}`}
      style={{
        display: "block", textDecoration: "none",
        background: "#0a0a0a", border: "1px solid #222",
        borderRadius: 18, overflow: "hidden",
        transition: "border-color 220ms, transform 220ms",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "rgba(232,197,71,0.35)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "#222";
        e.currentTarget.style.transform = "";
      }}
    >
      {/* Gradient image area */}
      {/* Gradient image area ki jagah: */}
      <div style={{
        height: 160, position: "relative", overflow: "hidden",
      }}>
        <img
          src={dest.img}
          alt={dest.name}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            display: "block",
            transition: "transform 320ms ease",
          }}
        />
        {/* Dark overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.05) 100%)",
        }} />
        {/* Trending badge */}
        {dest.trending && (
          <div style={{ position: "absolute", top: 12, left: 12, /* same badge style */ }}>
            {/* trending badge JSX */}
          </div>
        )}
        {/* Name + country */}
        <div style={{ position: "absolute", bottom: 12, left: 12 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: "#fff" }}>{dest.name}</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.52)" }}>{dest.country}</div>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "14px 14px 16px" }}>
        <p style={{ fontSize: 11.5, color: "#555", marginBottom: 10, fontFamily: "'DM Sans','Helvetica Neue',sans-serif" }}>
          {dest.tagline}
        </p>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 12 }}>
          {dest.tags.slice(0, 2).map(tag => (
            <span key={tag} style={{
              fontSize: 10, fontWeight: 600, color: "#555",
              background: "#161616", border: "1px solid #252525",
              padding: "3px 9px", borderRadius: 9999,
              fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
            }}>
              {tag}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: "#e8c547", fontFamily: "'DM Sans','Helvetica Neue',sans-serif" }}>
            {formatBudget(dest.avgBudget)}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#444" }}>
            <Clock size={10} />
            <span style={{ fontFamily: "'DM Sans','Helvetica Neue',sans-serif" }}>{dest.bestDays}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function DestinationsSection() {
  return (
    <section style={{
      padding: "96px 24px",
      background: "#141414",
      borderTop: "1px solid #222",
      fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,700;0,9..40,900&family=Cormorant+Garamond:ital,wght@1,700&display=swap');
      `}</style>

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header row */}
        <div style={{
          display: "flex", alignItems: "flex-end",
          justifyContent: "space-between", marginBottom: 48,
          flexWrap: "wrap", gap: 16,
        }}>
          <div>
            <div style={{
              fontSize: 10.5, fontWeight: 800, color: "#e8c547",
              letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10,
            }}>
              Top destinations
            </div>
            <h2 style={{
              fontSize: "clamp(34px,4.5vw,54px)", fontWeight: 900,
              letterSpacing: "-2px", lineHeight: 1.05, color: "#f0ede8", margin: 0,
            }}>
              Where will{" "}
              <span style={{
                fontFamily: "'Cormorant Garamond',Georgia,serif",
                fontStyle: "italic", fontWeight: 700, color: "#e8c547",
              }}>
                Safar
              </span>{" "}
              take you?
            </h2>
          </div>

          <Link href="/explore" style={{
            display: "inline-flex", alignItems: "center", gap: 7,
            fontSize: 13, fontWeight: 600, color: "#555",
            textDecoration: "none", transition: "color 180ms",
          }}
            onMouseEnter={e => e.currentTarget.style.color = "#f0ede8"}
            onMouseLeave={e => e.currentTarget.style.color = "#555"}
          >
            View all destinations
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}>
          {DESTINATIONS.map(dest => <DestCard key={dest.id} dest={dest} />)}
        </div>
      </div>
    </section>
  );
}