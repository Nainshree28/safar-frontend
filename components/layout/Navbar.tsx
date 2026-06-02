"use client";

import { useState, useEffect, useCallback, CSSProperties } from "react";
import Link from "next/link";
import { Menu, X, Compass, Eye, EyeOff, User } from "lucide-react";

// ─── tokens ───────────────────────────────────────────────────────────────────
const font = "'DM Sans','Helvetica Neue',sans-serif";

const C = {
  bg:       "#0a0a0a",
  bgBlur:   "rgba(10,10,10,0.90)",
  border:   "#1f1f1f",
  border2:  "#2a2a2a",
  border3:  "#444",
  gold:     "#e8c547",
  text:     "#f0ede8",
  muted:    "#777",
  muted2:   "#444",
  surface:  "#111",
  surface2: "#141414",
  surface3: "#1a1a1a",
};

const NAV_LINKS = [
  { label: "Discover",     href: "/explore" },
  { label: "Plan Trip",    href: "/plan"    },
  { label: "For Business", href: "/business"        },
  { label: "Resources",    href: "/resources"        },
];

// ─── Types ────────────────────────────────────────────────────────────────────
type Tab  = "login" | "signup";
type User = { name: string; email: string } | null;

// ─── LoginModal ───────────────────────────────────────────────────────────────
function LoginModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: { email: string; password: string; name?: string }) => void;
}) {
  const [tab,        setTab]        = useState<Tab>("login");
  const [name,       setName]       = useState("");
  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [showPass,   setShowPass]   = useState(false);
  const [nameFocus,  setNameFocus]  = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [passFocus,  setPassFocus]  = useState(false);
  const [ctaHov,     setCtaHov]     = useState(false);
  const [gHov,       setGHov]       = useState(false);
  const [ghHov,      setGhHov]      = useState(false);
  const [closeHov,   setCloseHov]   = useState(false);

  const handleKey = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKey]);

  if (!isOpen) return null;

  const switchTab = (t: Tab) => {
    setTab(t);
    setName(""); setEmail(""); setPassword(""); setShowPass(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ email, password, ...(tab === "signup" ? { name } : {}) });
  };

  const isLogin = tab === "login";

  const inputStyle = (focused: boolean): CSSProperties => ({
    width: "100%", background: C.surface3,
    border: `1px solid ${focused ? C.gold : C.border2}`,
    borderRadius: 12, padding: "13px 16px",
    fontSize: 14, fontFamily: font, color: C.text,
    outline: "none", transition: "border-color 180ms",
  });

  const tabBtnStyle = (active: boolean): CSSProperties => ({
    flex: 1, padding: "10px", border: "none",
    background: active ? C.gold : "transparent",
    borderRadius: 10, fontSize: 13.5, fontWeight: 700,
    fontFamily: font, color: active ? C.bg : C.muted,
    cursor: "pointer", transition: "background 180ms, color 180ms",
  });

  const socialBtnStyle = (hov: boolean): CSSProperties => ({
    flex: 1, display: "flex", alignItems: "center",
    justifyContent: "center", gap: 8, padding: "11px 16px",
    borderRadius: 12, border: `1px solid ${hov ? C.border3 : C.border2}`,
    background: hov ? "#222" : C.surface3,
    color: hov ? C.text : "#888", fontFamily: font,
    fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 180ms",
  });

  return (
    <>
      <style>{`
        @keyframes safar-fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes safar-slideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "rgba(0,0,0,0.72)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: 24, animation: "safar-fadeIn 180ms ease", fontFamily: font,
        }}
      >
        {/* Card */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: "100%", maxWidth: 400, background: C.surface2,
            border: `1px solid ${C.border}`, borderRadius: 20,
            overflow: "hidden", animation: "safar-slideUp 220ms ease",
          }}
        >
          {/* Header */}
          <div style={{ padding: "24px 24px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Compass size={14} style={{ color: C.bg }} strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: "-0.5px", color: C.text }}>
                safar<span style={{ color: C.gold }}>.</span>
              </span>
            </div>
            <button
              onClick={onClose}
              onMouseEnter={() => setCloseHov(true)}
              onMouseLeave={() => setCloseHov(false)}
              aria-label="Close"
              style={{
                width: 32, height: 32, borderRadius: 8,
                border: `1px solid ${closeHov ? C.border3 : C.border2}`,
                background: closeHov ? "#222" : C.surface3,
                color: closeHov ? C.text : "#666",
                cursor: "pointer", display: "flex", alignItems: "center",
                justifyContent: "center", transition: "all 180ms",
              }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Tabs */}
          <div style={{ padding: "20px 24px 0" }}>
            <div style={{ display: "flex", gap: 4, background: C.surface3, borderRadius: 12, padding: 4 }}>
              <button style={tabBtnStyle(isLogin)}  onClick={() => switchTab("login")}>Log in</button>
              <button style={tabBtnStyle(!isLogin)} onClick={() => switchTab("signup")}>Sign up</button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px", color: C.text, marginBottom: 4 }}>
                {isLogin ? "Welcome back" : "Create account"}
              </div>
              <div style={{ fontSize: 13, color: C.muted }}>
                {isLogin ? "Plan your next safar in seconds." : "Join 50,000+ travelers worldwide."}
              </div>
            </div>

            {/* Social */}
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" style={socialBtnStyle(gHov)} onMouseEnter={() => setGHov(true)} onMouseLeave={() => setGHov(false)}>
                <GoogleIcon /> Google
              </button>
              <button type="button" style={socialBtnStyle(ghHov)} onMouseEnter={() => setGhHov(true)} onMouseLeave={() => setGhHov(false)}>
                <GitHubIcon /> GitHub
              </button>
            </div>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: C.border2 }} />
              <span style={{ fontSize: 11, color: C.muted2, fontWeight: 600, whiteSpace: "nowrap" }}>OR CONTINUE WITH EMAIL</span>
              <div style={{ flex: 1, height: 1, background: C.border2 }} />
            </div>

            {/* Name (signup only) */}
            {!isLogin && (
              <input
                type="text" placeholder="Full name" value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setNameFocus(true)} onBlur={() => setNameFocus(false)}
                style={inputStyle(nameFocus)} required
              />
            )}

            {/* Email */}
            <input
              type="email" placeholder="Email address" value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailFocus(true)} onBlur={() => setEmailFocus(false)}
              style={inputStyle(emailFocus)} required
            />

            {/* Password */}
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"} placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPassFocus(true)} onBlur={() => setPassFocus(false)}
                style={{ ...inputStyle(passFocus), paddingRight: 44 }} required
              />
              <button
                type="button" onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? "Hide password" : "Show password"}
                style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#555", padding: 0, display: "flex" }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Forgot */}
            {isLogin && (
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: -6 }}>
                <span
                  style={{ fontSize: 12, color: C.muted, cursor: "pointer", transition: "color 180ms" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = C.gold)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = C.muted)}
                >
                  Forgot password?
                </span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              onMouseEnter={() => setCtaHov(true)} onMouseLeave={() => setCtaHov(false)}
              style={{
                width: "100%", padding: "14px", borderRadius: 100, border: "none",
                background: C.gold, color: C.bg, fontFamily: font,
                fontSize: 14, fontWeight: 900, cursor: "pointer",
                transform: ctaHov ? "translateY(-1px)" : "translateY(0)",
                boxShadow: ctaHov ? "0 6px 24px rgba(232,197,71,0.30)" : "0 2px 12px rgba(232,197,71,0.18)",
                transition: "all 180ms",
              }}
            >
              {isLogin ? "Log in to Safar →" : "Create free account →"}
            </button>

            {/* Switch */}
            <div style={{ textAlign: "center", fontSize: 13, color: C.muted }}>
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <span
                onClick={() => switchTab(isLogin ? "signup" : "login")}
                style={{ color: C.gold, cursor: "pointer", fontWeight: 700 }}
              >
                {isLogin ? "Sign up free" : "Log in"}
              </span>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

// ─── SVG helpers ──────────────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

// ─── Navbar (default export) ──────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered,    setHovered]    = useState<string | null>(null);
  const [loginHov,   setLoginHov]   = useState(false);
  const [ctaHov,     setCtaHov]     = useState(false);
  const [menuBtnHov, setMenuBtnHov] = useState(false);
  const [profileHov, setProfileHov] = useState(false);
  const [loginOpen,  setLoginOpen]  = useState(false);
  const [user,       setUser]       = useState<User>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLoginSubmit = (data: { email: string; password: string; name?: string }) => {
    setUser({
      name:  data.name ?? data.email.split("@")[0],
      email: data.email,
    });
    setLoginOpen(false);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          fontFamily: font, transition: "background 300ms, border-color 300ms",
          background: scrolled ? C.bgBlur : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? `1px solid ${C.border}` : "1px solid transparent",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "14px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Compass size={16} style={{ color: C.bg }} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px", color: C.text }}>
              safar<span style={{ color: C.gold }}>.</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul style={{ display: "flex", alignItems: "center", gap: 2, listStyle: "none", margin: 0, padding: 0 }} className="hidden md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  style={{
                    display: "block", fontSize: 13.5, fontWeight: 600,
                    color: hovered === link.label ? C.text : C.muted,
                    padding: "8px 16px", borderRadius: 10,
                    background: hovered === link.label ? "rgba(255,255,255,0.05)" : "transparent",
                    transition: "color 180ms, background 180ms",
                    textDecoration: "none", whiteSpace: "nowrap",
                  }}
                  onMouseEnter={() => setHovered(link.label)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="hidden md:flex">
            {user ? (
              /* ── Profile icon (logged in) ── */
              <Link
                href="/profile"
                onMouseEnter={() => setProfileHov(true)}
                onMouseLeave={() => setProfileHov(false)}
                aria-label="My profile"
                style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: profileHov ? "#d4b040" : C.gold,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "background 180ms, transform 180ms",
                  transform: profileHov ? "translateY(-1px)" : "translateY(0)",
                  flexShrink: 0,
                }}
              >
                <User size={16} style={{ color: C.bg }} strokeWidth={2.5} />
              </Link>
            ) : (
              /* ── Login + CTA (logged out) ── */
              <>
                <button
                  onClick={() => setLoginOpen(true)}
                  onMouseEnter={() => setLoginHov(true)}
                  onMouseLeave={() => setLoginHov(false)}
                  style={{
                    fontSize: 13.5, fontWeight: 600,
                    color: loginHov ? C.text : C.muted,
                    padding: "8px 16px", borderRadius: 10,
                    background: loginHov ? "rgba(255,255,255,0.05)" : "transparent",
                    border: "none", cursor: "pointer",
                    transition: "color 180ms, background 180ms", fontFamily: font,
                  }}
                >
                  Log in
                </button>
                <Link
                  href="/plan"
                  onMouseEnter={() => setCtaHov(true)}
                  onMouseLeave={() => setCtaHov(false)}
                  style={{
                    fontSize: 13, fontWeight: 800, color: C.bg,
                    padding: "10px 20px", borderRadius: 100, background: C.gold,
                    boxShadow: ctaHov ? "0 6px 24px rgba(232,197,71,0.35)" : "0 2px 12px rgba(232,197,71,0.25)",
                    transform: ctaHov ? "translateY(-1px)" : "translateY(0)",
                    transition: "box-shadow 180ms, transform 180ms",
                    textDecoration: "none", whiteSpace: "nowrap",
                  }}
                >
                  Get started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            onMouseEnter={() => setMenuBtnHov(true)}
            onMouseLeave={() => setMenuBtnHov(false)}
            aria-label="Toggle menu"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              color: C.text, padding: 8, borderRadius: 10,
              background: menuBtnHov ? "rgba(255,255,255,0.05)" : "transparent",
              border: "none", cursor: "pointer",
              transition: "background 180ms", fontFamily: font,
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden" style={{ background: C.surface, borderTop: `1px solid ${C.border}`, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label} href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{ fontSize: 15, fontWeight: 600, color: C.muted, padding: "12px", borderRadius: 10, textDecoration: "none", transition: "color 180ms, background 180ms" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = C.text; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = C.muted; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
              >
                {link.label}
              </Link>
            ))}
            <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 12, paddingTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              {user ? (
                /* ── Mobile: profile icon ── */
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 14, fontWeight: 600, color: C.text, padding: "10px 12px", borderRadius: 10, textDecoration: "none", background: "rgba(232,197,71,0.08)" }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <User size={15} style={{ color: C.bg }} strokeWidth={2.5} />
                  </div>
                  {user.name}
                </Link>
              ) : (
                /* ── Mobile: login + cta ── */
                <>
                  <button
                    onClick={() => { setLoginOpen(true); setMobileOpen(false); }}
                    style={{ fontSize: 14, fontWeight: 600, color: C.muted, padding: "10px", borderRadius: 100, border: `1px solid ${C.border2}`, background: "transparent", cursor: "pointer", transition: "color 180ms, border-color 180ms", fontFamily: font }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = C.text; (e.currentTarget as HTMLButtonElement).style.borderColor = "#3a3a3a"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = C.muted; (e.currentTarget as HTMLButtonElement).style.borderColor = C.border2; }}
                  >
                    Log in
                  </button>
                  <Link
                    href="/plan" onClick={() => setMobileOpen(false)}
                    style={{ fontSize: 14, fontWeight: 800, color: C.bg, padding: "12px", borderRadius: 100, background: C.gold, textAlign: "center", textDecoration: "none", fontFamily: font }}
                  >
                    Start Planning Free
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Modal */}
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSubmit={handleLoginSubmit}
      />
    </>
  );
}