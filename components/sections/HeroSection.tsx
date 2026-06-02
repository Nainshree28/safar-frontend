"use client";

import { useState, useEffect } from "react";
import { Bell, User, Search, Play, TrendingDown, Clock, ArrowRight, Plane } from "lucide-react";

const PHRASES = [
  "A romantic weekend in Tuscany...",
  "Private villa in Santorini...",
  "First class to Tokyo in December...",
  "Luxury safari in Kenya...",
  "Ski chalets in the Swiss Alps...",
];

/* ── Floating Card Shell ── */
function Card({ children, accent = "#e8c547", style = {} }: {
  children: React.ReactNode;
  accent?: string;
  style?: React.CSSProperties;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#111",
        border: `1px solid ${hovered ? accent + "44" : "#222"}`,
        borderRadius: 18,
        padding: "16px",
        boxShadow: "0 16px 48px rgba(0,0,0,0.65)",
        position: "relative",
        overflow: "hidden",
        transition: "border-color 280ms ease",
        cursor: "default",
        ...style,
      }}
    >
      {/* top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        borderRadius: "18px 18px 0 0",
        background: `linear-gradient(90deg, ${accent}, transparent)`,
      }} />
      {children}
    </div>
  );
}

/* ── Stat cell ── */
function Stat({ val, label, border }: { val: string; label: string; border: boolean }) {
  return (
    <div style={{
      flex: 1, textAlign: "center",
      borderRight: border ? "1px solid #1e1e1e" : "none",
      padding: "0 8px",
    }}>
      <div style={{ fontSize: 17, fontWeight: 800, color: "#f0ede8", lineHeight: 1 }}>{val}</div>
      <div style={{ fontSize: 10, color: "#555", marginTop: 4, fontWeight: 600, letterSpacing: "0.06em" }}>{label}</div>
    </div>
  );
}

export default function SafarHero() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      let i = 0;
      const iv = setInterval(() => {
        i++;
        setDisplayed(phrase.slice(0, i));
        if (i >= phrase.length) {
          clearInterval(iv);
          timeout = setTimeout(() => setTyping(false), 2400);
        }
      }, 48);
      return () => { clearInterval(iv); clearTimeout(timeout); };
    } else {
      let len = phrase.length;
      const iv = setInterval(() => {
        len--;
        setDisplayed(phrase.slice(0, len));
        if (len <= 0) {
          clearInterval(iv);
          setPhraseIdx(p => (p + 1) % PHRASES.length);
          setTyping(true);
        }
      }, 26);
      return () => clearInterval(iv);
    }
  }, [phraseIdx, typing]);

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      background: "#0a0a0a",
      minHeight: "100vh",
      color: "#f0ede8",
    }}>

      {/* ── Google Fonts + keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;0,9..40,900;1,9..40,400&family=Cormorant+Garamond:ital,wght@1,600;1,700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatA {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-9px); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-7px); }
        }
        @keyframes floatC {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-11px); }
        }
        @keyframes floatD {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0.3; }
        }

        .f1 { animation: fadeUp 0.55s ease 0.05s both; }
        .f2 { animation: fadeUp 0.55s ease 0.14s both; }
        .f3 { animation: fadeUp 0.55s ease 0.22s both; }
        .f4 { animation: fadeUp 0.55s ease 0.30s both; }
        .f5 { animation: fadeUp 0.55s ease 0.38s both; }
        .f6 { animation: fadeUp 0.65s ease 0.48s both; }

        .nav-a {
          font-size: 11.5px; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: #4a4a4a;
          text-decoration: none; cursor: pointer;
          transition: color 200ms ease;
          padding-bottom: 2px;
        }
        .nav-a:hover { color: #bbb; }
        .nav-a.active {
          color: #e8c547;
          border-bottom: 1.5px solid #e8c547;
        }

        .icon-btn {
          background: none; border: none; cursor: pointer;
          color: #4a4a4a; padding: 6px; border-radius: 8px;
          transition: color 180ms;
          display: flex; align-items: center; justify-content: center;
        }
        .icon-btn:hover { color: #bbb; }

        .cta-primary {
          background: #e8c547; color: #0a0a0a;
          border: none; border-radius: 9999px;
          padding: 15px 34px; font-size: 13px; font-weight: 800;
          letter-spacing: 0.09em; text-transform: uppercase;
          cursor: pointer; box-shadow: 0 6px 28px rgba(232,197,71,.22);
          transition: transform 180ms, box-shadow 180ms;
        }
        .cta-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 36px rgba(232,197,71,.3); }
        .cta-primary:active { transform: scale(0.97); }

        .cta-secondary {
          background: none; color: #4a4a4a;
          border: 1px solid #2a2a2a; border-radius: 9999px;
          padding: 14px 30px; font-size: 13px; font-weight: 700;
          letter-spacing: 0.09em; text-transform: uppercase;
          cursor: pointer; transition: color 180ms, border-color 180ms;
          display: flex; align-items: center; gap: 10px;
        }
        .cta-secondary:hover { color: #bbb; border-color: #444; }

        .play-circle {
          width: 38px; height: 38px; border-radius: 50%;
          border: 1px solid #2a2a2a;
          display: flex; align-items: center; justify-content: center;
          transition: border-color 180ms;
        }
        .cta-secondary:hover .play-circle { border-color: #555; }

        .search-bar {
          display: flex; align-items: center; gap: 12px;
          background: #111; border: 1px solid #242424;
          border-radius: 16px; padding: 11px 11px 11px 16px;
          box-shadow: 0 8px 36px rgba(0,0,0,0.45);
          transition: border-color 280ms ease;
        }
        .search-bar:hover { border-color: rgba(232,197,71,0.25); }

        .search-btn {
          background: #e8c547; border: none; border-radius: 11px;
          width: 40px; height: 40px; display: flex; align-items: center;
          justify-content: center; cursor: pointer; flex-shrink: 0;
          transition: transform 150ms;
        }
        .search-btn:hover { transform: scale(1.06); }
        .search-btn:active { transform: scale(0.95); }
      `}</style>

      {/* ═══════════════ HERO ═══════════════ */}
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "0 52px",
        paddingTop: 96, paddingBottom: 80,
        display: "flex", alignItems: "center",
        gap: 56, minHeight: "calc(100vh - 66px)",
      }}>

        {/* ── LEFT ── */}
        <div style={{ width: "47%", flexShrink: 0 }}>

          {/* Badge */}
          <div className="f1" style={{
            display: "inline-flex", alignItems: "center", gap: 7,
            fontSize: 10.5, fontWeight: 800, letterSpacing: "0.15em",
            textTransform: "uppercase", color: "#e8c547", marginBottom: 26,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "#e8c547", animation: "pulse 2.2s infinite",
              flexShrink: 0,
            }} />
            AI-Powered Travel
          </div>

          {/* Headline */}
          <h1 className="f2" style={{
            lineHeight: 0.91, letterSpacing: "-3.5px", marginBottom: 22,
          }}>
            <span style={{ display: "block", fontSize: "clamp(58px, 5.8vw, 86px)", fontWeight: 900, color: "#f0ede8" }}>
              Travel
            </span>
            <span style={{
              display: "block",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(62px, 6.2vw, 92px)",
              fontWeight: 700, fontStyle: "italic",
              color: "#e8c547", letterSpacing: "-2.5px",
            }}>
              differently.
            </span>
          </h1>

          {/* Subtext */}
          <p className="f3" style={{
            fontSize: 15, color: "#5a5a5a", lineHeight: 1.68,
            maxWidth: 450, marginBottom: 34,
          }}>
            Safar brings the world to you — AI-generated itineraries,
            real-time budgets, and elite local experiences.{" "}
            <strong style={{ color: "#c8c5bf", fontWeight: 600 }}>Plan in seconds.</strong>
          </p>

          {/* Search bar */}
          <div className="f4" style={{ marginBottom: 30 }}>
            <div className="search-bar">
              {/* Star icon */}
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: "rgba(232,197,71,0.09)",
                border: "1px solid rgba(232,197,71,0.18)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ color: "#e8c547", fontSize: 16, lineHeight: 1 }}>✦</span>
              </div>

              {/* Typewriter */}
              <div style={{ flex: 1, overflow: "hidden", display: "flex", alignItems: "center" }}>
                <span style={{ fontSize: 13.5, color: "#505050", display: "flex", alignItems: "center", width: "100%" }}>
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>
                    {displayed || <span style={{ color: "#2e2e2e" }}>Where do you want to go?</span>}
                  </span>
                  <span style={{
                    display: "inline-block", width: 1.5, height: 16, background: "#e8c547",
                    marginLeft: 2, flexShrink: 0, animation: "blink 1s step-end infinite",
                  }} />
                </span>
              </div>

              {/* Search button */}
              <button className="search-btn">
                <Search size={15} color="#0a0a0a" strokeWidth={2.6} />
              </button>
            </div>
          </div>

          {/* CTAs */}
          <div className="f5" style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button className="cta-primary">Start Your Journey</button>
            <button className="cta-secondary">
              <div className="play-circle">
                <Play size={11} fill="#4a4a4a" color="#4a4a4a" style={{ marginLeft: 1 }} />
              </div>
              View Demo
            </button>
          </div>
        </div>

        {/* ── RIGHT: Cards ── */}
        <div className="f6" style={{ flex: 1, position: "relative", height: 570, minWidth: 0 }}>

          {/* Main LIVE ITINERARY card */}
          <div style={{
            position: "absolute", top: 0, right: 0, width: 330,
            animation: "floatA 5.2s ease-in-out infinite", animationDelay: "0s",
          }}>
            <Card accent="#e8c547">
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 13 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <span style={{
                    width: 7, height: 7, borderRadius: "50%", background: "#4ade80",
                    display: "inline-block", animation: "pulse 2s infinite", flexShrink: 0,
                  }} />
                  <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.13em", textTransform: "uppercase", color: "#4a4a4a" }}>
                    Live Itinerary
                  </span>
                </div>
                <span style={{ color: "#333", fontSize: 18, letterSpacing: 2, lineHeight: 0.5 }}>•••</span>
              </div>

              {/* Paris photo */}
              <div style={{ borderRadius: 11, overflow: "hidden", marginBottom: 14, height: 162 }}>
                <img
                  src="https://images.unsplash.com/photo-1549144511-f099e773c147?w=660&q=80"
                  alt="Paris street"
                  style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(20%) brightness(0.78)" }}
                  onError={e => {
                    const t = e.target as HTMLImageElement;
                    t.style.display = "none";
                    (t.parentElement as HTMLDivElement).style.background = "linear-gradient(135deg,#1a1a1a,#0e0e0e)";
                    (t.parentElement as HTMLDivElement).innerHTML = '<div style="height:100%;display:flex;align-items:center;justify-content:center;font-size:36px">🗼</div>';
                  }}
                />
              </div>

              <h3 style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.6px", marginBottom: 4, color: "#f0ede8" }}>
                Parisian Escape
              </h3>
              <p style={{ fontSize: 12, color: "#4a4a4a", fontWeight: 600, marginBottom: 16, letterSpacing: "0.03em" }}>
                7 Days • Luxury Curated
              </p>

              {/* Stats */}
              <div style={{ display: "flex", borderTop: "1px solid #1c1c1c", paddingTop: 14 }}>
                <Stat val="14" label="Stops" border />
                <Stat val="Elite" label="Access" border />
                <Stat val="98%" label="Match" border={false} />
              </div>
            </Card>
          </div>

          {/* Flight card */}
          <div style={{
            position: "absolute", bottom: 88, left: 0, width: 218,
            animation: "floatB 4.4s ease-in-out infinite", animationDelay: "0.7s",
          }}>
            <Card accent="#60a5fa">
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.13em", textTransform: "uppercase", color: "#4a4a4a", marginBottom: 11 }}>
                Best Flight
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: "-0.8px", color: "#f0ede8" }}>DEL</div>
                  <div style={{ fontSize: 10, color: "#4a4a4a", marginTop: 1 }}>New Delhi</div>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, margin: "0 10px" }}>
                  <span style={{ color: "#60a5fa", fontSize: 14 }}>✈</span>
                  <div style={{ width: "100%", height: 1, background: "#1e1e1e" }} />
                  <span style={{ fontSize: 9.5, color: "#3a3a3a", fontWeight: 700, letterSpacing: "0.06em" }}>8H 45M</span>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: "-0.8px", color: "#f0ede8" }}>CDG</div>
                  <div style={{ fontSize: 10, color: "#4a4a4a", marginTop: 1 }}>Paris</div>
                </div>
              </div>
              <div style={{ borderTop: "1px solid #1c1c1c", paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, color: "#4a4a4a", fontWeight: 600 }}>First Class</span>
                <span style={{ fontSize: 13.5, fontWeight: 900, color: "#e8c547" }}>₹1.8L</span>
              </div>
            </Card>
          </div>

          {/* Budget card */}
          <div style={{
            position: "absolute", bottom: 0, left: 68, width: 172,
            animation: "floatC 5s ease-in-out infinite", animationDelay: "1.4s",
          }}>
            <Card accent="#4ade80">
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.11em", textTransform: "uppercase", color: "#4a4a4a", marginBottom: 10 }}>
                AI Optimized Budget
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                <TrendingDown size={13} color="#4ade80" />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#4ade80" }}>Saved ₹22k</span>
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#4ade80", lineHeight: 1.1, letterSpacing: "-1px" }}>
                ₹1.1L
              </div>
              <div style={{ fontSize: 10, color: "#4a4a4a", marginTop: 2, marginBottom: 10 }}>Total budget</div>
              <div style={{ height: 4, background: "#1a1a1a", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: "71%", height: "100%", background: "linear-gradient(90deg,#4ade80,#22c55e)", borderRadius: 999 }} />
              </div>
              <div style={{ fontSize: 10, color: "#4a4a4a", marginTop: 5 }}>71% allocated</div>
            </Card>
          </div>

          {/* Concierge card */}
          <div style={{
            position: "absolute", bottom: 14, right: 8, width: 204,
            animation: "floatD 4.7s ease-in-out infinite", animationDelay: "1s",
          }}>
            <Card accent="#a78bfa">
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                  background: "rgba(232,197,71,0.1)",
                  border: "1px solid rgba(232,197,71,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 17,
                }}>
                  🎩
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.11em", textTransform: "uppercase", color: "#4a4a4a", marginBottom: 5 }}>
                    Concierge
                  </div>
                  <p style={{ fontSize: 11.5, color: "#b8b4ac", lineHeight: 1.55 }}>
                    <em>"I've secured your reservation at{" "}
                      <strong style={{ color: "#e8c547" }}>Le Meurice</strong>..."</em>
                  </p>
                </div>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}