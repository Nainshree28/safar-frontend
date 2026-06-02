"use client";

import { useState, useEffect, useCallback, CSSProperties } from "react";
import { Compass, X, Eye, EyeOff, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

// ─── tokens ───────────────────────────────────────────────────────────────────
const font = "'DM Sans','Helvetica Neue',sans-serif";

const C = {
  bg:       "#0a0a0a",
  surface:  "#141414",
  surface2: "#1a1a1a",
  surface3: "#222",
  border:   "#222",
  border2:  "#2a2a2a",
  border3:  "#444",
  gold:     "#e8c547",
  goldHov:  "#f0d060",
  text:     "#f0ede8",
  muted:    "#555",
  muted2:   "#444",
  green:    "#4ade80",
  red:      "#f87171",
};

// ─── types ────────────────────────────────────────────────────────────────────
type Tab = "login" | "signup";
type ToastType = "success" | "error";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface AuthUser {
  userId: number;
  email: string;
}

interface LoginModalProps {
  isOpen:     boolean;
  onClose:    () => void;
  onSuccess?: (user: AuthUser) => void;
}

// ─── Toast Component ──────────────────────────────────────────────────────────
function ToastBar({ toasts }: { toasts: Toast[] }) {
  return (
    <div
      style={{
        position:      "fixed",
        bottom:        24,
        right:         24,
        zIndex:        9999,
        display:       "flex",
        flexDirection: "column",
        gap:           8,
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            display:       "flex",
            alignItems:    "center",
            gap:           10,
            padding:       "12px 16px",
            borderRadius:  12,
            fontFamily:    font,
            fontSize:      13,
            fontWeight:    600,
            color:         C.text,
            background:    "#181818",
            border:        `1px solid ${t.type === "success" ? "rgba(74,222,128,0.25)" : "rgba(248,113,113,0.25)"}`,
            boxShadow:     "0 8px 32px rgba(0,0,0,0.5)",
            animation:     "toastIn 250ms cubic-bezier(0.34,1.56,0.64,1)",
            pointerEvents: "auto",
            maxWidth:      320,
          }}
        >
          {t.type === "success"
            ? <CheckCircle2 size={15} color={C.green} style={{ flexShrink: 0 }} />
            : <AlertCircle  size={15} color={C.red}   style={{ flexShrink: 0 }} />
          }
          <span style={{ color: t.type === "success" ? C.green : C.red }}>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

// ─── hook: useToast ───────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: ToastType = "error") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  return { toasts, addToast };
}

// ─── component ────────────────────────────────────────────────────────────────
export default function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const [tab,        setTab]        = useState<Tab>("login");
  const [name,       setName]       = useState("");
  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [showPass,   setShowPass]   = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // focus states
  const [emailFocus, setEmailFocus] = useState(false);
  const [passFocus,  setPassFocus]  = useState(false);
  const [nameFocus,  setNameFocus]  = useState(false);

  // hover states
  const [ctaHov,   setCtaHov]   = useState(false);
  const [gHov,     setGHov]     = useState(false);
  const [ghHov,    setGhHov]    = useState(false);
  const [closeHov, setCloseHov] = useState(false);

  const { toasts, addToast } = useToast();

  // close on Escape
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && !submitting) onClose();
  }, [onClose, submitting]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKey]);

  if (!isOpen) return null;

  // ── API call ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    // Basic client-side validation
    if (!email.trim() || !password.trim()) {
      addToast("Please fill in all required fields.", "error");
      return;
    }
    if (tab === "signup" && !name.trim()) {
      addToast("Please enter your full name.", "error");
      return;
    }
    if (password.length < 6) {
      addToast("Password must be at least 6 characters.", "error");
      return;
    }

    setSubmitting(true);
    try {
      // Controller routes: POST /auth/signup  |  POST /auth/login
      // Both return result.user → { userId, email } and set access_token cookie
      const endpoint = tab === "login" ? "/api/auth/login" : "/api/auth/signup";
      const payload: Record<string, string> = { email: email.trim(), password };
      if (tab === "signup") payload.name = name.trim();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
        method:      "POST",
        headers:     { "Content-Type": "application/json" },
        credentials: "include",          // receives the HttpOnly access_token cookie
        body:        JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        // NestJS throws: 400 (Bad Request / validation), 401 (Unauthorized), 409 (Conflict)
        // data.message can be a string or string[] (class-validator pipe)
        const raw = data?.message ?? data?.error;
        const msg =
          Array.isArray(raw) ? raw[0] :          // class-validator array → first error
          typeof raw === "string" ? raw :
          res.status === 400 ? "Please check your inputs and try again." :
          res.status === 401 ? "Invalid email or password." :
          res.status === 409 ? "An account with this email already exists." :
          "Something went wrong. Please try again.";
        addToast(msg, "error");
        return;
      }

      // data is result.user → { userId, email } (controller returns result.user directly)
      addToast(
        tab === "login" ? "Welcome back! 🌍" : "Account created! Let's plan your trip 🎒",
        "success",
      );

      // Short delay so the success toast is visible before modal closes
      setTimeout(() => {
        onSuccess?.(data as AuthUser);
      }, 600);

    } catch {
      addToast("Network error — please check your connection.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  // ── OAuth ──────────────────────────────────────────────────────────────────
  const handleOAuth = (provider: "google" | "github") => {
    // Redirect to backend OAuth endpoint; it handles the callback and sets cookies
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/${provider}`;
  };

  const switchTab = (t: Tab) => {
    setTab(t);
    setName(""); setEmail(""); setPassword(""); setShowPass(false);
  };

  // ── style helpers ──────────────────────────────────────────────────────────
  const inputStyle = (focused: boolean): CSSProperties => ({
    width:        "100%",
    background:   C.surface2,
    border:       `1px solid ${focused ? C.gold : C.border2}`,
    borderRadius: 12,
    padding:      "13px 16px",
    fontSize:     14,
    fontFamily:   font,
    color:        C.text,
    outline:      "none",
    transition:   "border-color 180ms",
    opacity:      submitting ? 0.6 : 1,
  });

  const tabBtnStyle = (active: boolean): CSSProperties => ({
    flex:         1,
    padding:      "10px",
    border:       "none",
    background:   active ? C.gold : "transparent",
    borderRadius: 10,
    fontSize:     13.5,
    fontWeight:   700,
    fontFamily:   font,
    color:        active ? C.bg : C.muted,
    cursor:       "pointer",
    transition:   "background 180ms, color 180ms",
  });

  const socialBtnStyle = (hov: boolean): CSSProperties => ({
    flex:           1,
    display:        "flex",
    alignItems:     "center",
    justifyContent: "center",
    gap:            8,
    padding:        "11px 16px",
    borderRadius:   12,
    border:         `1px solid ${hov ? C.border3 : C.border2}`,
    background:     hov ? "#222" : C.surface2,
    color:          hov ? C.text : "#888",
    fontFamily:     font,
    fontSize:       13,
    fontWeight:     600,
    cursor:         submitting ? "not-allowed" : "pointer",
    transition:     "all 180ms",
    opacity:        submitting ? 0.5 : 1,
  });

  const isLogin = tab === "login";

  return (
    <>
      {/* ── Toast Container (outside modal for correct z-index) ── */}
      <ToastBar toasts={toasts} />

      {/* ── Backdrop ── */}
      <div
        onClick={() => { if (!submitting) onClose(); }}
        style={{
          position:             "fixed",
          inset:                0,
          zIndex:               200,
          background:           "rgba(0,0,0,0.7)",
          backdropFilter:       "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          display:              "flex",
          alignItems:           "center",
          justifyContent:       "center",
          padding:              24,
          animation:            "fadeIn 180ms ease",
        }}
      >
        {/* ── Modal card ── */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width:        "100%",
            maxWidth:     400,
            background:   C.surface,
            border:       `1px solid ${C.border}`,
            borderRadius: 20,
            overflow:     "hidden",
            animation:    "slideUp 220ms ease",
            fontFamily:   font,
          }}
        >
          {/* Header */}
          <div
            style={{
              padding:        "24px 24px 0",
              display:        "flex",
              alignItems:     "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width:          28,
                  height:         28,
                  borderRadius:   8,
                  background:     C.gold,
                  display:        "flex",
                  alignItems:     "center",
                  justifyContent: "center",
                }}
              >
                <Compass size={14} style={{ color: C.bg }} strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: "-0.5px", color: C.text }}>
                safar<span style={{ color: C.gold }}>.</span>
              </span>
            </div>

            {/* Close */}
            <button
              onClick={() => { if (!submitting) onClose(); }}
              onMouseEnter={() => setCloseHov(true)}
              onMouseLeave={() => setCloseHov(false)}
              aria-label="Close modal"
              disabled={submitting}
              style={{
                width:          32,
                height:         32,
                borderRadius:   8,
                border:         `1px solid ${closeHov ? C.border3 : C.border2}`,
                background:     closeHov ? "#222" : C.surface2,
                color:          closeHov ? C.text : "#666",
                cursor:         submitting ? "not-allowed" : "pointer",
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                transition:     "all 180ms",
                opacity:        submitting ? 0.4 : 1,
              }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Tab switcher */}
          <div style={{ padding: "20px 24px 0" }}>
            <div
              style={{
                display:      "flex",
                gap:          4,
                background:   C.surface2,
                borderRadius: 12,
                padding:      4,
              }}
            >
              <button style={tabBtnStyle(isLogin)}  onClick={() => !submitting && switchTab("login")}>Log in</button>
              <button style={tabBtnStyle(!isLogin)} onClick={() => !submitting && switchTab("signup")}>Sign up</button>
            </div>
          </div>

          {/* Body */}
          <form
            onSubmit={handleSubmit}
            style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 14 }}
          >
            {/* Title */}
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px", color: C.text, marginBottom: 4 }}>
                {isLogin ? "Welcome back" : "Create account"}
              </div>
              <div style={{ fontSize: 13, color: C.muted }}>
                {isLogin ? "Plan your next safar in seconds." : "Join 50,000+ travelers worldwide."}
              </div>
            </div>

            {/* Social buttons */}
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                style={socialBtnStyle(gHov)}
                onMouseEnter={() => setGHov(true)}
                onMouseLeave={() => setGHov(false)}
                onClick={() => handleOAuth("google")}
                disabled={submitting}
              >
                <GoogleIcon />
                Google
              </button>
              <button
                type="button"
                style={socialBtnStyle(ghHov)}
                onMouseEnter={() => setGhHov(true)}
                onMouseLeave={() => setGhHov(false)}
                onClick={() => handleOAuth("github")}
                disabled={submitting}
              >
                <GitHubIcon />
                GitHub
              </button>
            </div>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: C.border2 }} />
              <span style={{ fontSize: 11, color: C.muted2, fontWeight: 600, whiteSpace: "nowrap" }}>
                OR CONTINUE WITH EMAIL
              </span>
              <div style={{ flex: 1, height: 1, background: C.border2 }} />
            </div>

            {/* Name (signup only) */}
            {!isLogin && (
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setNameFocus(true)}
                onBlur={() => setNameFocus(false)}
                style={inputStyle(nameFocus)}
                disabled={submitting}
                autoComplete="name"
                required
              />
            )}

            {/* Email */}
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailFocus(true)}
              onBlur={() => setEmailFocus(false)}
              style={inputStyle(emailFocus)}
              disabled={submitting}
              autoComplete={isLogin ? "username" : "email"}
              required
            />

            {/* Password */}
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                placeholder={isLogin ? "Password" : "Password (min. 6 chars)"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPassFocus(true)}
                onBlur={() => setPassFocus(false)}
                style={{ ...inputStyle(passFocus), paddingRight: 44 }}
                disabled={submitting}
                autoComplete={isLogin ? "current-password" : "new-password"}
                required
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{
                  position:   "absolute",
                  right:      14,
                  top:        "50%",
                  transform:  "translateY(-50%)",
                  background: "none",
                  border:     "none",
                  cursor:     "pointer",
                  color:      "#555",
                  padding:    0,
                  display:    "flex",
                }}
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Forgot password (login only) */}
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
              disabled={submitting}
              onMouseEnter={() => setCtaHov(true)}
              onMouseLeave={() => setCtaHov(false)}
              style={{
                width:        "100%",
                padding:      "14px",
                borderRadius: 100,
                border:       "none",
                background:   submitting ? "#9a8530" : C.gold,
                color:        C.bg,
                fontFamily:   font,
                fontSize:     14,
                fontWeight:   900,
                cursor:       submitting ? "not-allowed" : "pointer",
                transform:    ctaHov && !submitting ? "translateY(-1px)" : "translateY(0)",
                boxShadow:    ctaHov && !submitting
                  ? "0 6px 24px rgba(232,197,71,0.30)"
                  : "0 2px 12px rgba(232,197,71,0.18)",
                transition:   "all 180ms",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                gap:          8,
              }}
            >
              {submitting ? (
                <>
                  <Loader2 size={15} style={{ animation: "spin 0.8s linear infinite" }} />
                  {isLogin ? "Signing in…" : "Creating account…"}
                </>
              ) : (
                isLogin ? "Log in to Safar →" : "Create free account →"
              )}
            </button>

            {/* Switch tab prompt */}
            <div style={{ textAlign: "center", fontSize: 13, color: C.muted }}>
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <span
                onClick={() => !submitting && switchTab(isLogin ? "signup" : "login")}
                style={{ color: C.gold, cursor: submitting ? "not-allowed" : "pointer", fontWeight: 700 }}
              >
                {isLogin ? "Sign up free" : "Log in"}
              </span>
            </div>
          </form>
        </div>

        {/* Keyframe animations */}
        <style>{`
          @keyframes fadeIn  { from { opacity: 0 }              to { opacity: 1 } }
          @keyframes slideUp { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: translateY(0) } }
          @keyframes toastIn { from { opacity: 0; transform: translateX(16px) } to { opacity: 1; transform: translateX(0) } }
          @keyframes spin    { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        `}</style>
      </div>
    </>
  );
}

// ─── inline SVG icons ─────────────────────────────────────────────────────────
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