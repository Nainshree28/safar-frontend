"use client";

import { Compass, Globe, Share2, GitBranch, Shield, Star, Plane } from "lucide-react";

// ─── shared tokens ────────────────────────────────────────────────────────────
const font = "'DM Sans','Helvetica Neue',sans-serif";
const serif = "'Cormorant Garamond',Georgia,serif";

const C = {
  bg:       "#0a0a0a",
  surface:  "#141414",
  surface2: "#1e1e1e",
  border:   "#222",
  border2:  "#2a2a2a",
  gold:     "#e8c547",
  goldHov:  "#f0d060",
  text:     "#f0ede8",
  muted:    "#555",
  muted2:   "#444",
};

// ─── CTASection ───────────────────────────────────────────────────────────────

const TRUST = [
  { Icon: Shield, color: "#4ade80", label: "No credit card required" },
  { Icon: Star,   color: C.gold,    label: "4.9 / 5 from 12k+ users" },
  { Icon: Plane,  color: "#60a5fa", label: "Domestic & international trips" },
];

export function CTASection() {
  return (
    <section
      style={{
        padding: "96px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        borderTop: `1px solid ${C.border}`,
        background: C.bg,
        fontFamily: font,
      }}
    >
      {/* glow blob */}
      <div
        style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600, height: 400,
          borderRadius: "50%",
          background: "rgba(232,197,71,0.055)",
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto" }}>

        {/* eyebrow */}
        <div
          style={{
            fontSize: 10.5, fontWeight: 800, color: C.gold,
            letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20,
          }}
        >
          Ready to explore
        </div>

        {/* headline */}
        <h2
          style={{
            fontSize: "clamp(44px,7vw,80px)",
            fontWeight: 900,
            letterSpacing: "-3px",
            lineHeight: 0.95,
            color: C.text,
            marginBottom: 24,
          }}
        >
          Your next{" "}
          <span
            style={{
              fontFamily: serif,
              fontStyle: "italic",
              fontWeight: 700,
              color: C.gold,
            }}
          >
            safar
          </span>{" "}
          awaits.
        </h2>

        {/* sub */}
        <p style={{ fontSize: 15, color: C.muted, marginBottom: 44, lineHeight: 1.6 }}>
          Join 50,000+ travelers who plan smarter, travel better,
          <br />
          and spend less with AI.
        </p>

        {/* CTA row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <CTAButton href="/plan">Start planning free →</CTAButton>
          <span style={{ fontSize: 13, color: C.muted }}>No credit card required</span>
        </div>

        {/* trust strip */}
        <div
          style={{
            marginTop: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            flexWrap: "wrap",
          }}
        >
          {TRUST.map(({ Icon, color, label }) => (
            <div
              key={label}
              style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.muted }}
            >
              <Icon size={14} style={{ color }} strokeWidth={1.8} />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── small helper: animated CTA button ───────────────────────────────────────

function CTAButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-block",
        background: C.gold,
        color: C.bg,
        fontFamily: font,
        fontWeight: 900,
        fontSize: 15,
        padding: "16px 40px",
        borderRadius: 100,
        border: "none",
        cursor: "pointer",
        transition: "background 180ms, transform 180ms, box-shadow 180ms",
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = C.goldHov;
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 40px rgba(232,197,71,0.28)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = C.gold;
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
      }}
    >
      {children}
    </a>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

const FOOTER_COLS = [
  {
    title: "Product",
    links: ["Plan a Trip", "Explore Destinations", "Budget Planner", "For Business"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press Kit"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Contact"],
  },
];

const SOCIAL_ICONS = [Globe, Share2, GitBranch];

export function Footer() {
  return (
    <footer
      style={{
        borderTop: `1px solid ${C.border}`,
        background: C.surface,
        fontFamily: font,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 24px 32px" }}>

        {/* grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
            gap: 32,
            marginBottom: 48,
          }}
        >
          {/* brand col */}
          <div>
            {/* logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div
                style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: C.gold,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <Compass size={16} style={{ color: C.bg }} strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px", color: C.text }}>
                safar<span style={{ color: C.gold }}>.</span>
              </span>
            </div>

            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.65, maxWidth: 180, marginBottom: 20 }}>
              AI-powered trip planner for every kind of traveler.
            </p>

            {/* social icons */}
            <div style={{ display: "flex", gap: 8 }}>
              {SOCIAL_ICONS.map((Icon, i) => (
                <SocialButton key={i} Icon={Icon} />
              ))}
            </div>
          </div>

          {/* link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4
                style={{
                  fontSize: 10.5, fontWeight: 800, color: C.muted,
                  letterSpacing: "0.13em", textTransform: "uppercase", marginBottom: 18,
                }}
              >
                {col.title}
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11, padding: 0 }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <FooterLink href="#">{link}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div
          style={{
            borderTop: `1px solid ${C.border}`,
            paddingTop: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ fontSize: 12, color: C.muted2 }}>© 2026 Safar AI. All rights reserved.</p>
          <p style={{ fontSize: 12, color: C.muted2 }}>Made with ❤️ for wanderers everywhere</p>
        </div>
      </div>
    </footer>
  );
}

// ─── small helpers ────────────────────────────────────────────────────────────

function SocialButton({ Icon }: { Icon: React.ElementType }) {
  return (
    <button
      style={{
        width: 32, height: 32,
        borderRadius: 10,
        background: C.surface2,
        border: `1px solid ${C.border2}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#666",
        cursor: "pointer",
        transition: "color 180ms, border-color 180ms",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = C.text;
        (e.currentTarget as HTMLButtonElement).style.borderColor = "#444";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = "#666";
        (e.currentTarget as HTMLButtonElement).style.borderColor = C.border2;
      }}
    >
      <Icon size={14} />
    </button>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      style={{ fontSize: 13, color: C.muted, transition: "color 180ms", textDecoration: "none" }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = C.text)}
      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = C.muted)}
    >
      {children}
    </a>
  );
}