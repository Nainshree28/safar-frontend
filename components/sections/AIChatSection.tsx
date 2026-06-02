"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Send, Sparkles, MapPin, Train, UtensilsCrossed, Wallet, Building2, User, Bot } from "lucide-react";

const QUICK_PROMPTS = [
  { icon: MapPin,           label: "Goa 5 days ₹25k",   prompt: "Plan a 5-day Goa trip under ₹25,000" },
  { icon: Train,            label: "Best trains Goa",    prompt: "Best train routes from Delhi to Goa" },
  { icon: UtensilsCrossed,  label: "Local food Paris",   prompt: "Local food spots in Paris for Indians" },
  { icon: Wallet,           label: "Budget Europe",      prompt: "Budget Europe trip from India under ₹1.5L" },
  { icon: Building2,        label: "Hotels Tokyo",       prompt: "Budget hotels in Tokyo near Shibuya" },
];

const INITIAL_MESSAGES = [
  {
    role: "user",
    content: "Plan a 5-day Goa trip under ₹25,000 from Delhi",
  },
  {
    role: "assistant",
    content: `Here's your **5-Day Goa Trip** under ₹23,500 🌊\n\n**✈ Getting There**\n• Train: Delhi → Madgaon (Goa Express) — ₹1,850 sleeper (38h)\n• Flight option: IndiGo DEL→GOI — ₹3,200 return (1h 55m)\n\n**🏨 Stay** (₹800–900/night)\n• Zostel North Goa, Calangute — Great hostel, beach 5 min walk\n• Backpacker Panda, Arambol — ₹750/night, chilled vibe\n\n**📅 Quick Itinerary**\n• Day 1: Calangute + Baga Beach + sunset at Tito's Lane\n• Day 2: Old Goa churches + Spice Plantation tour (₹700)\n• Day 3: Dudhsagar Waterfall day trip (₹1,200 jeep safari)\n• Day 4: Anjuna flea market + Vagator cliffs + beach shacks\n• Day 5: Palolem Beach (south Goa) + dolphin spotting\n\n**💰 Budget Breakdown**\nTransport: ₹3,500 | Stay: ₹4,000 | Food: ₹8,000 | Activities: ₹4,000 | Misc: ₹2,000\n**Total: ~₹21,500** (₹3,500 buffer remaining)`,
  },
];

/* ── Inline markdown renderer (bold only) ── */
function RenderMessage({ text }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {text.split("\n").map((line, i) => {
        const parts = [];
        const regex = /\*\*(.*?)\*\*/g;
        let last = 0, m;
        while ((m = regex.exec(line)) !== null) {
          if (m.index > last) parts.push(line.slice(last, m.index));
          parts.push(
            <strong key={m.index} style={{ color: "#e8c547", fontWeight: 600 }}>
              {m[1]}
            </strong>
          );
          last = regex.lastIndex;
        }
        if (last < line.length) parts.push(line.slice(last));
        return (
          <span key={i} style={{ display: "block", minHeight: "1.15rem" }}>
            {parts.length ? parts : line}
          </span>
        );
      })}
    </div>
  );
}

export default function AIChatSection() {
  const router = useRouter();
  const chatEndRef = useRef(null);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInputValue("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages([
        ...next,
        {
          role: "assistant",
          content: `Exciting choice! Building your custom plan for **"${text}"**. Redirecting you to the deep planner with live prices, premium stays & custom route maps...`,
        },
      ]);
      setTimeout(() => router.push(`/plan?q=${encodeURIComponent(text)}`), 1800);
    }, 1200);
  };

  return (
    <section style={{
      position: "relative",
      padding: "96px 24px",
      borderTop: "1px solid #1a1a1a",
      background: "linear-gradient(to bottom, #0a0a0a, #0d0d0d)",
      overflow: "hidden",
      fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
    }}>

      <style>{`
        @keyframes bounce3{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
        @keyframes pingOnce{0%{transform:scale(1);opacity:.75}100%{transform:scale(2);opacity:0}}
        .prompt-pill{
          display:inline-flex;align-items:center;gap:7px;
          background:#141414;border:1px solid #222;border-radius:12px;
          padding:8px 14px;font-size:12px;font-weight:600;color:#888;
          cursor:pointer;transition:all 200ms ease;white-space:nowrap;
        }
        .prompt-pill:hover{border-color:rgba(232,197,71,.45);color:#f0ede8;background:#1a1a1a}
        .prompt-pill:active{transform:scale(0.96)}
        .chat-input{
          flex:1;background:transparent;border:none;outline:none;
          font-size:13px;color:#f5f5f5;font-family:'DM Sans','Helvetica Neue',sans-serif;
        }
        .chat-input::placeholder{color:#444}
        .send-btn{
          background:#e8c547;border:none;border-radius:10px;
          width:38px;height:38px;display:flex;align-items:center;justify-content:center;
          cursor:pointer;transition:background 180ms,transform 150ms;flex-shrink:0;
        }
        .send-btn:hover{background:#f0d060}
        .send-btn:active{transform:scale(0.93)}
        .send-btn:disabled{opacity:.35;cursor:not-allowed}
        .chat-scroll::-webkit-scrollbar{width:4px}
        .chat-scroll::-webkit-scrollbar-track{background:transparent}
        .chat-scroll::-webkit-scrollbar-thumb{background:#222;border-radius:99px}
      `}</style>

      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: 500, height: 500, borderRadius: "50%",
        background: "rgba(232,197,71,0.04)",
        filter: "blur(120px)", pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 1280, margin: "0 auto",
        display: "grid", gridTemplateColumns: "5fr 7fr",
        gap: 64, alignItems: "center",
        position: "relative", zIndex: 1,
      }}>

        {/* ── LEFT ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 7, width: "fit-content",
            background: "rgba(232,197,71,0.08)", border: "1px solid rgba(232,197,71,0.18)",
            borderRadius: 9999, padding: "6px 14px",
            fontSize: 11, fontWeight: 800, color: "#e8c547", letterSpacing: "0.13em",
            textTransform: "uppercase",
          }}>
            <Sparkles size={12} style={{ animation: "pulse 2s infinite" }} />
            AI Travel Engine
          </div>

          {/* Headline */}
          <h2 style={{
            fontSize: "clamp(30px,4vw,48px)", fontWeight: 900,
            letterSpacing: "-2px", lineHeight: 1.08, color: "#f0ede8", margin: 0,
          }}>
            Plan with{" "}
            <span style={{
              fontFamily: "'Cormorant Garamond',Georgia,serif",
              fontStyle: "italic", fontWeight: 700,
              color: "#e8c547", letterSpacing: "-1px",
            }}>
              intelligence.
            </span>
          </h2>

          {/* Sub */}
          <p style={{ fontSize: 15, color: "#666", lineHeight: 1.68, maxWidth: 400, margin: 0 }}>
            Skip hours of opening 20 tabs. Ask Safar anything — budgets, vibes, hidden routes — and watch a perfect itinerary build instantly.
          </p>

          {/* Quick prompts */}
          <div>
            <span style={{
              display: "block", fontSize: 10.5, fontWeight: 700,
              color: "#444", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10,
            }}>
              Try clicking an idea:
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {QUICK_PROMPTS.map(({ icon: Icon, label, prompt }) => (
                <button key={label} className="prompt-pill" onClick={() => sendMessage(prompt)}>
                  <Icon size={12} style={{ color: "rgba(232,197,71,0.7)", flexShrink: 0 }} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div>
            <Link href="/plan" style={{
              display: "inline-flex", alignItems: "center", gap: 9,
              background: "#e8c547", color: "#0a0a0a",
              fontWeight: 800, fontSize: 13.5,
              padding: "14px 28px", borderRadius: 12,
              textDecoration: "none",
              boxShadow: "0 6px 28px rgba(232,197,71,0.15)",
              transition: "transform 180ms, box-shadow 180ms",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 36px rgba(232,197,71,.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 28px rgba(232,197,71,.15)"; }}
            >
              <Sparkles size={15} />
              Launch Premium Planner
            </Link>
          </div>
        </div>

        {/* ── RIGHT: Chat window ── */}
        <div style={{
          background: "#0f0f0f", border: "1px solid #1e1e1e",
          borderRadius: 20, overflow: "hidden",
          boxShadow: "0 24px 80px rgba(0,0,0,0.55)",
          display: "flex", flexDirection: "column", height: 520,
        }}>

          {/* Window header */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 20px",
            borderBottom: "1px solid #1e1e1e",
            background: "rgba(20,20,20,0.7)",
            backdropFilter: "blur(12px)",
            flexShrink: 0,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {/* Live dot */}
              <div style={{ position: "relative", width: 10, height: 10, flexShrink: 0 }}>
                <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#4ade80" }} />
                <span style={{
                  position: "absolute", inset: 0, borderRadius: "50%", background: "#4ade80",
                  animation: "pingOnce 1.4s ease-out infinite",
                }} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#f5f5f5" }}>Safar AI</div>
                <div style={{ fontSize: 9.5, color: "#444", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Active Session · Llama 3.3 Ultra
                </div>
              </div>
            </div>
            <div style={{
              padding: "5px 11px", borderRadius: 8,
              background: "#1a1a1a", border: "1px solid #2a2a2a",
              fontSize: 10, color: "#666", fontFamily: "monospace",
            }}>
              ⚡ Groq Powered
            </div>
          </div>

          {/* Messages */}
          <div className="chat-scroll" style={{ flex: 1, padding: "20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 18 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: "flex", gap: 10, alignItems: "flex-start",
                maxWidth: "85%",
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
              }}>
                {/* Avatar */}
                <div style={{
                  width: 28, height: 28, borderRadius: 9, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: msg.role === "user" ? "#1e1e1e" : "rgba(232,197,71,0.08)",
                  border: `1px solid ${msg.role === "user" ? "#2a2a2a" : "rgba(232,197,71,0.2)"}`,
                  color: msg.role === "user" ? "#666" : "#e8c547",
                }}>
                  {msg.role === "user" ? <User size={12} /> : <Bot size={12} />}
                </div>
                {/* Bubble */}
                <div style={{
                  borderRadius: 14, padding: "11px 14px",
                  fontSize: 12.5, lineHeight: 1.6,
                  background: msg.role === "user" ? "#161616" : "#131311",
                  border: `1px solid ${msg.role === "user" ? "#252525" : "#221f18"}`,
                  color: msg.role === "user" ? "#eaeaea" : "#ccc",
                }}>
                  {msg.role === "assistant"
                    ? <RenderMessage text={msg.content} />
                    : msg.content
                  }
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start", maxWidth: "85%", alignSelf: "flex-start" }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 9, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(232,197,71,0.08)", border: "1px solid rgba(232,197,71,0.2)",
                  color: "#e8c547",
                }}>
                  <Bot size={12} />
                </div>
                <div style={{
                  borderRadius: 14, padding: "13px 16px",
                  background: "#131311", border: "1px solid #221f18",
                  display: "flex", alignItems: "center", gap: 5,
                }}>
                  {[0, 150, 300].map((delay, i) => (
                    <span key={i} style={{
                      width: 6, height: 6, borderRadius: "50%", background: "#555",
                      display: "inline-block",
                      animation: `bounce3 1.1s ease infinite`,
                      animationDelay: `${delay}ms`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div style={{
            borderTop: "1px solid #1e1e1e", padding: "14px 16px",
            background: "rgba(20,20,20,0.5)", flexShrink: 0,
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "#141414", border: "1px solid #252525",
              borderRadius: 13, padding: "8px 8px 8px 14px",
              transition: "border-color 200ms",
            }}
              onFocus={e => e.currentTarget.style.borderColor = "rgba(232,197,71,0.35)"}
              onBlur={e => e.currentTarget.style.borderColor = "#252525"}
            >
              <input
                className="chat-input"
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage(inputValue)}
                placeholder="Ask Safar anything (e.g. 'Weekend trip from Mumbai under 10k')..."
              />
              <button
                className="send-btn"
                onClick={() => sendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                aria-label="Send"
              >
                <Send size={13} color="#0a0a0a" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}