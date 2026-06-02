"use client";

import { useState, useRef, useEffect, Suspense, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import LoginModal from "@/components/LoginModal";
import {
  Send, Compass, Plus, Trash2, MapPin, Sparkles,
  Train, Plane, Hotel, UtensilsCrossed, Wallet,
  Download, Bookmark, BookmarkCheck, LogOut, User,
  Bell, History, BarChart2, Map, Heart, Settings,
  HelpCircle, ChevronRight, Shield, Search,
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────

interface BudgetBreakdown {
  stay: number; travel: number; food: number; activities: number;
}
interface AIPlan {
  destination: string; totalBudget: string; days: number;
  budgetBreakdown?: BudgetBreakdown;
  plan: { day: number; title: string; activities: { title: string; desc: string; icon?: string }[]; food: string[] }[];
}
interface Message {
  id: string; role: "user" | "assistant"; content: string | AIPlan; timestamp: Date;
}
interface AuthUser { userId: number; email: string; }
type Persona = "backpacker" | "family" | "luxury";

// ── Constants ─────────────────────────────────────────────────────────────────

const SUGGESTIONS = [
  "Plan a 5-day Goa trip under ₹25,000 from Delhi",
  "7 days Paris itinerary with flights from Mumbai",
  "Budget Manali trip in December under ₹15,000",
  "Honeymoon in Maldives for 6 days",
  "Rajasthan heritage tour 10 days from Jaipur",
  "Tokyo 8 days under ₹1L — what to see?",
  "Weekend getaway from Mumbai under ₹8,000",
  "Best train route Delhi to Goa with stops",
];

const QUICK_ACTIONS = [
  { icon: MapPin,          label: "Itinerary", prompt: "Create a detailed day-by-day itinerary for my trip" },
  { icon: Wallet,          label: "Budget",    prompt: "Help me plan a budget breakdown for my trip" },
  { icon: Plane,           label: "Flights",   prompt: "Find best flight options for my trip" },
  { icon: Train,           label: "Trains",    prompt: "Best train routes for my trip" },
  { icon: Hotel,           label: "Hotels",    prompt: "Recommend hotels for my trip" },
  { icon: UtensilsCrossed, label: "Food",      prompt: "Must-try food and restaurants for my destination" },
];

const PERSONAS: { key: Persona; label: string }[] = [
  { key: "backpacker", label: "Backpacker" },
  { key: "family",     label: "Family"     },
  { key: "luxury",     label: "Luxury"     },
];

const BUDGET_COLORS: Record<keyof BudgetBreakdown, string> = {
  stay: "#c9a227", travel: "#4ade80", food: "#60a5fa", activities: "#f97316",
};

const NAV_ITEMS = [
  { icon: Plus,      label: "New Chat",      active: true  },
  { icon: Compass,   label: "Discover",      active: false },
  { icon: Heart,     label: "Saved Trips",   active: false },
  { icon: Map,       label: "Itineraries",   active: false },
  { icon: BarChart2, label: "Analytics",     active: false },
];

const BOTTOM_NAV = [
  { icon: Settings,   label: "Settings" },
  { icon: HelpCircle, label: "Support"  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatTime(d: Date) {
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}
const isAIPlan = (c: string | AIPlan): c is AIPlan =>
  typeof c === "object" && c !== null && "plan" in c;

function renderText(content: string | AIPlan): string {
  const text = typeof content === "string" ? content : JSON.stringify(content, null, 2);
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong style='color:#c9a227'>$1</strong>")
    .replace(/^### (.*?)$/gm, "<h3 style='font-size:11px;font-weight:800;margin:14px 0 5px;color:#a0998e;letter-spacing:0.1em;text-transform:uppercase'>$1</h3>")
    .replace(/^## (.*?)$/gm,  "<h2 style='font-size:15px;font-weight:800;margin:14px 0 6px;color:#c9a227'>$1</h2>")
    .replace(/^• (.*?)$/gm,   "<div style='display:flex;gap:10px;margin:5px 0;line-height:1.6'><span style='color:#c9a227;flex-shrink:0;margin-top:2px'>▸</span><span style='color:#9a9388'>$1</span></div>")
    .replace(/^- (.*?)$/gm,   "<div style='display:flex;gap:10px;margin:4px 0;line-height:1.6'><span style='color:#3a3530;flex-shrink:0'>–</span><span style='color:#9a9388'>$1</span></div>")
    .replace(/\n\n/g, "<div style='height:12px'></div>")
    .replace(/\n/g, "<br/>");
}

// ── Donut Chart ───────────────────────────────────────────────────────────────

function DonutChart({ breakdown, total }: { breakdown: BudgetBreakdown; total: string }) {
  const entries = Object.entries(breakdown) as [keyof BudgetBreakdown, number][];
  const sum = entries.reduce((a, [, v]) => a + v, 0);
  let offset = 0;
  const r = 54, cx = 64, cy = 64, strokeW = 10;
  const circ = 2 * Math.PI * r;

  return (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <div style={{ position: "relative", width: 128, height: 128, flexShrink: 0 }}>
        <svg width={128} height={128} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e1c18" strokeWidth={strokeW} />
          {entries.map(([k, v]) => {
            const dash = (v / sum) * circ;
            const gap  = circ - dash;
            const el = (
              <circle key={k} cx={cx} cy={cy} r={r} fill="none"
                stroke={BUDGET_COLORS[k]} strokeWidth={strokeW}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={-offset}
                strokeLinecap="round"
                style={{ transition: "stroke-dasharray 0.6s ease" }}
              />
            );
            offset += dash;
            return el;
          })}
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 900, color: "#e8e0d5", letterSpacing: "-0.5px" }}>{total}</span>
          <span style={{ fontSize: 9, color: "#4a4540", fontWeight: 700, letterSpacing: "0.08em", marginTop: 1 }}>TOTAL</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {entries.map(([k, v]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: BUDGET_COLORS[k], flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: "#6a6560", textTransform: "capitalize", minWidth: 80 }}>
              {k === "stay" ? "Lodging" : k.charAt(0).toUpperCase() + k.slice(1)}
            </span>
            <span style={{ fontSize: 11, color: "#9a9388", fontWeight: 700 }}>
              {Math.round((v / sum) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Activity Row ──────────────────────────────────────────────────────────────

const ACTIVITY_ICONS: Record<string, string> = {
  hotel: "🏨", food: "🍽", boat: "⛵", hike: "🥾", museum: "🏛",
  train: "🚂", flight: "✈️", beach: "🏖", temple: "⛩", market: "🛍",
};

function ActivityRow({ act }: { act: { title: string; desc: string; icon?: string } }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: "1px solid #1e1c18", transition: "all 150ms", cursor: "default" }}
    >
      <div style={{ width: 40, height: 40, borderRadius: 10, background: hov ? "#252118" : "#1a1815", border: "1px solid #2a2820", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 18, transition: "all 150ms" }}>
        {act.icon && ACTIVITY_ICONS[act.icon] ? ACTIVITY_ICONS[act.icon] : "📍"}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: hov ? "#e8e0d5" : "#c8c0b5", margin: "0 0 3px", transition: "color 150ms" }}>{act.title}</p>
        <p style={{ fontSize: 11, color: "#5a5550", margin: 0, lineHeight: 1.5 }}>{act.desc}</p>
      </div>
    </div>
  );
}

// ── Plan Card ─────────────────────────────────────────────────────────────────

function AIPlanCard({ plan, onSave, saved }: { plan: AIPlan; onSave: () => void; saved: boolean }) {
  const [activeDay, setActiveDay] = useState(0);

  const exportPDF = () => {
    const el = document.getElementById(`plan-pdf-${plan.destination.replace(/\s/g, "-")}`);
    if (!el) return;
    // @ts-ignore
    import("html2pdf.js").then((mod) => {
      mod.default().set({
        margin: 0.5, filename: `safar-${plan.destination.toLowerCase().replace(/\s/g, "-")}.pdf`,
        image: { type: "jpeg", quality: 0.98 }, html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4" },
      }).from(el).save();
    });
  };

  const day = plan.plan[activeDay];

  // Normalise activities — backend may send strings or objects
  const normaliseActs = (raw: any[]) =>
    raw.map((a) =>
      typeof a === "string"
        ? { title: a, desc: "", icon: "hotel" }
        : { title: a.title ?? a, desc: a.desc ?? a.description ?? "", icon: a.icon ?? "hotel" }
    );

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Destination hero strip */}
      <div style={{ padding: "16px 20px", background: "linear-gradient(135deg,#1a1710 0%,#141210 100%)", borderBottom: "1px solid #252118", borderRadius: "12px 12px 0 0" }}>
        <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.18em", color: "#5a5240", margin: "0 0 6px", textTransform: "uppercase" }}>Trip Plan</p>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: "#e8e0d5", margin: "0 0 10px", letterSpacing: "-0.5px" }}>{plan.destination}</h2>
        {/* Stats row */}
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { label: "DAYS",  value: String(plan.days) },
            { label: "STYLE", value: "ELITE" },
            { label: "MATCH", value: "98%" },
          ].map((s) => (
            <div key={s.label} style={{ padding: "8px 14px", borderRadius: 8, background: "#1e1c18", border: "1px solid #2a2720", textAlign: "center" }}>
              <p style={{ fontSize: 16, fontWeight: 900, color: "#c9a227", margin: 0 }}>{s.value}</p>
              <p style={{ fontSize: 9, fontWeight: 800, color: "#4a4540", letterSpacing: "0.12em", margin: "2px 0 0" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main content — two column */}
      <div style={{ display: "flex", gap: 0 }}>
        {/* Left: budget donut */}
        <div style={{ width: 240, flexShrink: 0, padding: "20px", borderRight: "1px solid #1e1c18", background: "#0e0d0b" }}>
          <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: "0.16em", color: "#3a3530", textTransform: "uppercase", marginBottom: 16 }}>Estimated Allocation</p>
          {plan.budgetBreakdown
            ? <DonutChart breakdown={plan.budgetBreakdown} total={plan.totalBudget} />
            : <div style={{ fontSize: 22, fontWeight: 900, color: "#c9a227" }}>{plan.totalBudget}</div>
          }
        </div>

        {/* Right: day content */}
        <div style={{ flex: 1, background: "#0e0d0b", minWidth: 0 }}>
          {/* Day tabs */}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #1a1815", overflowX: "auto", scrollbarWidth: "none" }}>
            {plan.plan.map((d, i) => (
              <button key={d.day} onClick={() => setActiveDay(i)}
                style={{ padding: "12px 18px", border: "none", borderBottom: `2px solid ${activeDay === i ? "#c9a227" : "transparent"}`, background: "transparent", color: activeDay === i ? "#c9a227" : "#4a4540", fontFamily: "inherit", fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", transition: "all 150ms", letterSpacing: "0.02em" }}>
                Day {d.day}: {d.title.split(" ").slice(0,2).join(" ")}
              </button>
            ))}
          </div>
          {/* Progress bar */}
          <div style={{ height: 2, background: "#1a1815" }}>
            <div style={{ height: "100%", width: `${((activeDay + 1) / plan.plan.length) * 100}%`, background: "linear-gradient(90deg,#c9a227,#e8c547)", transition: "width 300ms ease", borderRadius: 1 }} />
          </div>
          {/* Activities */}
          <div style={{ padding: "4px 20px 8px", maxHeight: 280, overflowY: "auto", scrollbarWidth: "thin", scrollbarColor: "#2a2820 transparent" }}>
            {day && normaliseActs(day.activities as any).map((act, i) => (
              <ActivityRow key={i} act={act} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div style={{ padding: "12px 20px", background: "#0c0b09", borderTop: "1px solid #1a1815", borderRadius: "0 0 12px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#5a5240" }}>
          <Shield size={12} color="#c9a227" />
          <span style={{ fontStyle: "italic" }}>Full booking coverage &amp; 24/7 concierge included.</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={exportPDF}
            style={{ padding: "7px 14px", borderRadius: 8, border: "1px solid #2a2820", background: "transparent", color: "#6a6560", fontFamily: "inherit", fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all 150ms" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#4a4540"; (e.currentTarget as HTMLElement).style.color = "#9a9388"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2a2820"; (e.currentTarget as HTMLElement).style.color = "#6a6560"; }}>
            Export PDF
          </button>
          <button onClick={onSave}
            style={{ padding: "7px 18px", borderRadius: 8, border: "none", background: saved ? "rgba(201,162,39,0.15)" : "#c9a227", color: saved ? "#c9a227" : "#0c0b09", fontFamily: "inherit", fontSize: 11, fontWeight: 800, cursor: "pointer", transition: "all 150ms", display: "flex", alignItems: "center", gap: 6 }}>
            {saved ? <><BookmarkCheck size={12} /> Saved</> : <><Bookmark size={12} /> Save Trip</>}
          </button>
        </div>
      </div>

      {/* Hidden PDF */}
      <div id={`plan-pdf-${plan.destination.replace(/\s/g, "-")}`}
        style={{ position: "absolute", left: "-9999px", top: 0, background: "#fff", color: "#1a1a1a", padding: 32, width: 700, fontFamily: "serif" }}>
        <div style={{ borderBottom: "3px solid #c9a227", paddingBottom: 12, marginBottom: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 900 }}>✦ Safar — {plan.destination} Trip Plan</div>
          <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>{plan.days} Days · {plan.totalBudget}</div>
        </div>
        {plan.plan.map((d) => (
          <div key={d.day} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, background: "#f5f5f0", padding: "6px 12px", borderRadius: 6, borderLeft: "3px solid #c9a227", marginBottom: 8 }}>
              Day {d.day} — {d.title}
            </div>
            {(d.activities as any[]).map((a, i) => (
              <div key={i} style={{ fontSize: 12, color: "#555", paddingLeft: 16, marginBottom: 3 }}>
                ▸ {typeof a === "string" ? a : a.title}
              </div>
            ))}
            <div style={{ fontSize: 11, color: "#c87941", paddingLeft: 16, marginTop: 4 }}>🍽 {d.food.join(" · ")}</div>
          </div>
        ))}
        <div style={{ textAlign: "center", fontSize: 10, color: "#aaa", marginTop: 24, borderTop: "1px solid #eee", paddingTop: 12 }}>
          Generated by Safar.AI · safar.ai
        </div>
      </div>
    </div>
  );
}

// ── Message Bubble ────────────────────────────────────────────────────────────

function MessageBubble({ message, onSavePlan, savedPlanIds }: {
  message: Message; onSavePlan: (plan: AIPlan) => void; savedPlanIds: Set<string>;
}) {
  const isUser = message.role === "user";
  const isPlan = !isUser && isAIPlan(message.content);
  const saved  = isPlan && savedPlanIds.has(message.id);

  return (
    <div style={{ display: "flex", gap: 12, flexDirection: isUser ? "row-reverse" : "row", marginBottom: 24, animation: "msgIn 300ms ease" }}>
      {!isUser && (
        <div style={{ width: 34, height: 34, borderRadius: 10, flexShrink: 0, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(201,162,39,0.08)", border: "1px solid rgba(201,162,39,0.18)" }}>
          <Sparkles size={13} color="#c9a227" />
        </div>
      )}
      <div style={{ maxWidth: isPlan ? "96%" : "72%", width: isPlan ? "96%" : "auto", alignSelf: "flex-start" }}>
        {isPlan ? (
          <div style={{ border: "1px solid #252118", borderRadius: 14, overflow: "hidden", background: "#0e0d0b" }}>
            <AIPlanCard plan={message.content as AIPlan} onSave={() => onSavePlan(message.content as AIPlan)} saved={saved} />
          </div>
        ) : isUser ? (
          <div style={{ padding: "10px 16px", background: "#1a1815", border: "1px solid #252118", borderRadius: "14px 14px 4px 14px", color: "#c8c0b5", fontSize: 13, lineHeight: 1.6 }}>
            <p style={{ margin: 0 }}>{message.content as string}</p>
          </div>
        ) : (
          <div style={{ padding: "12px 16px", background: "#0f0e0c", border: "1px solid #1e1c18", borderRadius: "14px 14px 14px 4px", fontSize: 13, lineHeight: 1.65 }}>
            <div dangerouslySetInnerHTML={{ __html: renderText(message.content) }} />
          </div>
        )}
        <p style={{ fontSize: 10, color: "#2e2c28", margin: "4px 0 0", paddingLeft: isUser ? 0 : 2, textAlign: isUser ? "right" : "left" }}>
          {formatTime(new Date(message.timestamp))}
        </p>
      </div>
    </div>
  );
}

// ── Typing Indicator ──────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
      <div style={{ width: 34, height: 34, borderRadius: 10, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(201,162,39,0.08)", border: "1px solid rgba(201,162,39,0.18)" }}>
        <Sparkles size={13} color="#c9a227" />
      </div>
      <div style={{ padding: "12px 16px", background: "#0f0e0c", border: "1px solid #1e1c18", borderRadius: "14px 14px 14px 4px", display: "flex", gap: 5, alignItems: "center" }}>
        {[0,1,2].map((i) => (
          <span key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "#3a3530", display: "block", animation: `typingBounce 1.2s ease-in-out ${i*0.18}s infinite` }} />
        ))}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

function PlanPageInner() {
  const searchParams = useSearchParams();

  const [user,          setUser]          = useState<AuthUser | null>(null);
  const [authLoading,   setAuthLoading]   = useState(true);
  const [persona,       setPersona]       = useState<Persona>("luxury");
  const [savedPlanIds,  setSavedPlanIds]  = useState<Set<string>>(new Set());
  const [messages,      setMessages]      = useState<Message[]>([{
    id: "welcome", role: "assistant",
    content: `Namaste! 🙏 I'm **Safar AI**, your personal travel intelligence.\n\nI can help you with:\n• **Itinerary planning** — curated day-by-day trip plans\n• **Budget optimization** — best value for your money\n• **Flights & Trains** — compare prices and routes\n• **Hotels** — handpicked stays for every style\n• **Local food & experiences** — hidden gems only locals know\n\nWhere would you like to go?`,
    timestamp: new Date(),
  }]);
  const [input,          setInput]          = useState(searchParams.get("q") || "");
  const [loading,        setLoading]        = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const bottomRef    = useRef<HTMLDivElement>(null);
  const textareaRef  = useRef<HTMLTextAreaElement>(null);
  const sessionIdRef = useRef<string>("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`, { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) setShowLoginModal(true);
        else { setUser(data); sessionIdRef.current = crypto.randomUUID(); }
      })
      .finally(() => setAuthLoading(false));
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);
  useEffect(() => { const q = searchParams.get("q"); if (q) setInput(q); }, [searchParams]);

  const sendMessage = useCallback(async (text?: string) => {
    const content = (text || input).trim();
    if (!content || loading) return;
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: "user", content, timestamp: new Date() }]);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setLoading(true);
    try {
      const res  = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat/trip`, {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include",
        body: JSON.stringify({ prompt: content, sessionId: sessionIdRef.current, persona }),
      });
      const data = await res.json();
      if (res.status === 401) { setShowLoginModal(true); return; }
      setMessages((prev) => [...prev, { id: (Date.now()+1).toString(), role: "assistant", content: data, timestamp: new Date() }]);
    } catch {
      setMessages((prev) => [...prev, { id: (Date.now()+1).toString(), role: "assistant", content: "Sorry, kuch problem aayi. Please dobara try karo! 🙏", timestamp: new Date() }]);
    } finally { setLoading(false); }
  }, [input, loading, persona]);

  const savePlan = useCallback(async (plan: AIPlan, msgId: string) => {
    if (savedPlanIds.has(msgId)) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/trips`, {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include",
        body: JSON.stringify({ destination: plan.destination, days: plan.days, budget: plan.totalBudget, travelStyle: persona, itinerary: plan.plan, isPublic: false }),
      });
      if (res.ok) setSavedPlanIds((prev) => new Set([...prev, msgId]));
    } catch {}
  }, [savedPlanIds, persona]);

  const logout = async () => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`, { method: "POST", credentials: "include" });
    setUser(null); setShowLoginModal(true);
  };

  const clearChat = () => {
    sessionIdRef.current = crypto.randomUUID();
    setMessages([{ id: "welcome-new", role: "assistant", content: "New session started! Kahan jaana hai aapko? 🌍", timestamp: new Date() }]);
  };

  if (authLoading) {
    return (
      <div style={{ height: "100vh", background: "#090807", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 44, height: 44, background: "#c9a227", borderRadius: 12, margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Compass size={22} color="#090807" strokeWidth={2.5} />
          </div>
          <p style={{ color: "#3a3530", fontSize: 11, letterSpacing: "0.2em", fontWeight: 700 }}>LOADING…</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#090807", color: "#e8e0d5", height: "100vh", display: "flex", overflow: "hidden" }}>
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => { if (user) setShowLoginModal(false); }}
        onSuccess={(u) => { setUser(u); sessionIdRef.current = crypto.randomUUID(); setShowLoginModal(false); }}
      />

      {/* ── SIDEBAR ── */}
      <aside style={{ width: 268, background: "#0c0b09", borderRight: "1px solid #161410", display: "flex", flexDirection: "column", flexShrink: 0 }} className="hidden lg:flex">

        {/* Logo */}
        <div style={{ padding: "22px 20px 20px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: "#c9a227", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Compass size={16} color="#090807" strokeWidth={2.6} />
            </div>
            <div>
              <p style={{ fontSize: 17, fontWeight: 900, color: "#e8e0d5", margin: 0, letterSpacing: "-0.4px" }}>
                Safar <span style={{ color: "#c9a227" }}>AI</span>
              </p>
              <p style={{ fontSize: 9, color: "#3a3530", margin: 0, fontWeight: 700, letterSpacing: "0.1em" }}>GLOBAL TRAVEL INTELLIGENCE</p>
            </div>
          </Link>
        </div>

        {/* Main nav */}
        <nav style={{ padding: "0 10px", display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
            <button key={label}
              onClick={label === "New Chat" ? clearChat : undefined}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, border: "none", background: active ? "#1a1710" : "transparent", color: active ? "#e8e0d5" : "#3a3530", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: active ? 700 : 500, textAlign: "left", transition: "all 150ms" }}
              onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = "#141210"; (e.currentTarget as HTMLElement).style.color = "#6a6560"; } }}
              onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#3a3530"; } }}>
              <Icon size={16} color={active ? "#c9a227" : undefined} />
              {label}
            </button>
          ))}
        </nav>

        <div style={{ margin: "16px 20px", height: 1, background: "#161410" }} />

        {/* Travel Style */}
        <div style={{ padding: "0 20px" }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "#3a3530", letterSpacing: "0.1em", marginBottom: 10 }}>Travel Style</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {(["Luxury","Adventure","Solo","Family"] as const).map((label) => {
              const key = label.toLowerCase() as any;
              const act = persona === (key === "adventure" ? "backpacker" : key === "solo" ? "backpacker" : key === "family" ? "family" : "luxury");
              return (
                <button key={label}
                  onClick={() => setPersona(label === "Luxury" ? "luxury" : label === "Family" ? "family" : "backpacker")}
                  style={{ padding: "8px 12px", borderRadius: 8, border: `1px solid ${act ? "#c9a227" : "#1e1c18"}`, background: act ? "rgba(201,162,39,0.08)" : "#111009", color: act ? "#c9a227" : "#4a4540", cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 700, transition: "all 150ms" }}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ margin: "16px 20px", height: 1, background: "#161410" }} />

        {/* Popular trips */}
        <div style={{ flex: 1, overflow: "hidden auto", padding: "0 10px", scrollbarWidth: "none" }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "#3a3530", letterSpacing: "0.1em", padding: "0 10px", marginBottom: 6 }}>Popular Routes</p>
          {SUGGESTIONS.map((s, i) => (
            <button key={i} onClick={() => sendMessage(s)}
              style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 14px", borderRadius: 9, border: "none", background: "transparent", color: "#3a3530", cursor: "pointer", fontSize: 11, lineHeight: 1.5, fontFamily: "inherit", transition: "all 150ms" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#141210"; (e.currentTarget as HTMLElement).style.color = "#7a7570"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#3a3530"; }}>
              {s}
            </button>
          ))}
        </div>

        {/* Elite upsell card */}
        <div style={{ margin: "12px 16px", padding: "14px 16px", borderRadius: 12, background: "#111009", border: "1px solid #2a2516" }}>
          <p style={{ fontSize: 11, fontWeight: 800, color: "#c9a227", margin: "0 0 4px", letterSpacing: "0.04em" }}>Elite Status</p>
          <p style={{ fontSize: 10, color: "#5a5240", margin: "0 0 10px", lineHeight: 1.5 }}>Unlock dedicated concierge &amp; private jet routing.</p>
          <button style={{ width: "100%", padding: "8px", borderRadius: 8, border: "none", background: "#c9a227", color: "#090807", fontFamily: "inherit", fontSize: 11, fontWeight: 800, cursor: "pointer" }}>
            Upgrade to Elite
          </button>
        </div>

        {/* Bottom nav */}
        <div style={{ padding: "10px 10px 16px", borderTop: "1px solid #161410" }}>
          {BOTTOM_NAV.map(({ icon: Icon, label }) => (
            <button key={label}
              style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "9px 14px", borderRadius: 9, border: "none", background: "transparent", color: "#3a3530", cursor: "pointer", fontFamily: "inherit", fontSize: 13, transition: "all 150ms" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#6a6560"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#3a3530"; }}>
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Top bar */}
        <header style={{ height: 60, display: "flex", alignItems: "center", gap: 16, padding: "0 24px", background: "#0c0b09", borderBottom: "1px solid #161410", flexShrink: 0 }}>
          {/* Search bar */}
          <div style={{ flex: 1, position: "relative", maxWidth: 500 }}>
            <Search size={14} color="#3a3530" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input
              placeholder="Search destinations, itineraries or data insights..."
              style={{ width: "100%", padding: "9px 14px 9px 38px", borderRadius: 10, border: "1px solid #1e1c18", background: "#111009", color: "#6a6560", fontFamily: "inherit", fontSize: 12, outline: "none", boxSizing: "border-box" }}
              onFocus={e => (e.currentTarget.style.borderColor = "#c9a227")}
              onBlur={e  => (e.currentTarget.style.borderColor = "#1e1c18")}
            />
          </div>

          <div style={{ flex: 1 }} />

          {/* Right cluster */}
          <button style={{ width: 34, height: 34, borderRadius: 9, border: "1px solid #1e1c18", background: "#111009", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#4a4540" }}>
            <Bell size={14} />
          </button>
          <button style={{ width: 34, height: 34, borderRadius: 9, border: "1px solid #1e1c18", background: "#111009", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#4a4540" }}>
            <History size={14} />
          </button>

          {/* Plan new trip CTA */}
          <button onClick={clearChat}
            style={{ padding: "8px 18px", borderRadius: 9, border: "none", background: "#c9a227", color: "#090807", fontFamily: "inherit", fontSize: 12, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <Plus size={13} strokeWidth={2.5} /> Plan New Trip
          </button>

          {/* User chip */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 14px 6px 6px", borderRadius: 40, border: "1px solid #1e1c18", background: "#111009", cursor: "pointer" }} onClick={logout}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#1e1c18", border: "2px solid #c9a227", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <User size={13} color="#c9a227" />
            </div>
            <div className="hidden md:block">
              <p style={{ fontSize: 12, fontWeight: 700, color: "#c8c0b5", margin: 0 }}>
                {user?.email?.split("@")[0] ?? "Guest"}
              </p>
              <p style={{ fontSize: 9, color: "#4a4540", margin: 0, letterSpacing: "0.06em" }}>PLATINUM MEMBER</p>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "28px 24px", scrollbarWidth: "thin", scrollbarColor: "#1e1c18 transparent" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg}
                onSavePlan={(plan) => savePlan(plan, msg.id)}
                savedPlanIds={savedPlanIds} />
            ))}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Quick actions strip (show when first message only) */}
        {messages.length <= 1 && (
          <div style={{ padding: "0 24px 10px", overflowX: "auto", scrollbarWidth: "none", flexShrink: 0 }}>
            <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", gap: 6 }}>
              {QUICK_ACTIONS.map(({ icon: Icon, label, prompt }) => (
                <button key={label} onClick={() => sendMessage(prompt)}
                  style={{ padding: "7px 14px", borderRadius: 999, border: "1px solid #1e1c18", background: "#111009", color: "#4a4540", cursor: "pointer", fontSize: 11, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontWeight: 600, transition: "all 150ms" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#c9a227"; (e.currentTarget as HTMLElement).style.color = "#c9a227"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#1e1c18"; (e.currentTarget as HTMLElement).style.color = "#4a4540"; }}>
                  <Icon size={12} /> {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div style={{ padding: "12px 24px 14px", background: "#0c0b09", borderTop: "1px solid #161410", flexShrink: 0 }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, background: "#111009", border: "1px solid #1e1c18", borderRadius: 14, padding: "10px 10px 10px 18px", transition: "border-color 200ms" }}
              onFocusCapture={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,162,39,0.35)"}
              onBlurCapture={e  => (e.currentTarget as HTMLElement).style.borderColor = "#1e1c18"}>
              {/* Attachment placeholder */}
              <button style={{ width: 30, height: 30, borderRadius: 8, border: "none", background: "transparent", color: "#3a3530", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.47"/></svg>
              </button>
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="Tell Safar AI your next destination..."
                rows={1}
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#c8c0b5", fontFamily: "inherit", fontSize: 13, resize: "none", minHeight: 22, maxHeight: 120, lineHeight: 1.6, caretColor: "#c9a227" }}
                onInput={(e) => { const el = e.target as HTMLTextAreaElement; el.style.height = "auto"; el.style.height = Math.min(el.scrollHeight, 120) + "px"; }}
              />
              <button onClick={() => sendMessage()} disabled={!input.trim() || loading}
                style={{ width: 36, height: 36, borderRadius: 10, border: "none", background: input.trim() && !loading ? "#c9a227" : "#1a1815", color: input.trim() && !loading ? "#090807" : "#2a2820", cursor: input.trim() && !loading ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 150ms" }}>
                <Send size={15} />
              </button>
            </div>
            {/* Status bar */}
            <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 8, fontSize: 9, color: "#2a2520", fontWeight: 700, letterSpacing: "0.1em" }}>
              <span>AI ASSISTANT: SAFAR INTELLIGENCE V4.2</span>
              <span>•</span>
              <span>REAL-TIME ELITE AVAILABILITY ENABLED</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,900&display=swap');
        @keyframes typingBounce { 0%,100%{opacity:.2;transform:scale(.8)} 50%{opacity:1;transform:scale(1)} }
        @keyframes msgIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .hidden{display:none!important}
        @media(min-width:768px){.md\\:block{display:block!important}}
        @media(min-width:1024px){.lg\\:flex{display:flex!important}}
        ::-webkit-scrollbar{width:3px;height:3px}
        ::-webkit-scrollbar-thumb{background:#1e1c18;border-radius:3px}
        textarea::placeholder{color:#2a2520}
        input::placeholder{color:#3a3530}
      `}</style>
    </div>
  );
}

export default function PlanPage() {
  return (
    <Suspense fallback={
      <div style={{ height: "100vh", background: "#090807", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Compass size={20} color="#c9a227" />
      </div>
    }>
      <PlanPageInner />
    </Suspense>
  );
}