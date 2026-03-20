"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/home",      label: "בית",    icon: "🏠" },
  { href: "/library",   label: "ספרייה", icon: "📚" },
  { href: "/agent",     label: "סוכן",   icon: "✦"  },
  { href: "/community", label: "קהילה",  icon: "🤝" },
  { href: "/consult",   label: "פגישות", icon: "🗓" },
];

export default function MemberSidebar() {
  const path = usePathname();

  return (
    <>
      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside style={{
        width: 220,
        minHeight: "100vh",
        background: "#f4efe8",
        borderLeft: "1px solid #e4dcd0",
        display: "flex",
        flexDirection: "column",
        padding: "0 0 24px",
        position: "sticky",
        top: 0,
        direction: "rtl",
      }} className="hidden-mobile">

        {/* Logo */}
        <div style={{
          background: "#1a6e6e",
          padding: "20px 20px 24px",
          textAlign: "center",
        }}>
          <MigdalorLogo size={36} />
          <div style={{ color: "#fff", fontSize: 14, fontWeight: 600, marginTop: 10, fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: 0.5 }}>
            מגדלור דיגיטל
          </div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, marginTop: 2, fontWeight: 300 }}>
            יישום תכני רוח וחומר
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: "16px 12px", flex: 1 }}>
          {NAV.map((n) => {
            const active = path === n.href || path.startsWith(n.href + "/");
            return (
              <Link key={n.href} href={n.href} style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "11px 14px",
                borderRadius: 12,
                marginBottom: 4,
                textDecoration: "none",
                background: active ? "#dff0f0" : "transparent",
                color: active ? "#1a6e6e" : "rgba(26,20,16,0.6)",
                fontWeight: active ? 600 : 400,
                fontSize: 14,
                transition: "all .15s",
              }}>
                <span style={{ fontSize: 16 }}>{n.icon}</span>
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding: "0 16px" }}>
          <Link href="/login" style={{
            display: "block",
            textAlign: "center",
            fontSize: 12,
            color: "rgba(26,20,16,0.4)",
            textDecoration: "none",
            padding: "8px 0",
            borderTop: "1px solid #e4dcd0",
          }}>יציאה</Link>
        </div>
      </aside>

      {/* ─── MOBILE BOTTOM NAV ─── */}
      <nav style={{
        position: "fixed",
        bottom: 0, left: 0, right: 0,
        background: "#fdfaf6",
        borderTop: "1px solid #e4dcd0",
        display: "flex",
        justifyContent: "space-around",
        padding: "10px 0 max(16px, env(safe-area-inset-bottom))",
        zIndex: 100,
        direction: "rtl",
      }} className="mobile-only">
        {NAV.map((n) => {
          const active = path === n.href || path.startsWith(n.href + "/");
          return (
            <Link key={n.href} href={n.href} style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              textDecoration: "none",
              padding: "4px 12px",
            }}>
              <span style={{ fontSize: 20, color: active ? "#1a6e6e" : "rgba(26,20,16,0.3)" }}>{n.icon}</span>
              <span style={{ fontSize: 10, color: active ? "#1a6e6e" : "rgba(26,20,16,0.5)", fontWeight: active ? 600 : 400 }}>{n.label}</span>
            </Link>
          );
        })}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>
    </>
  );
}

function MigdalorLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "inline-block" }}>
      <polygon points="22,6 26,16 30,20 22,40 14,20 18,16" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8"/>
      <polygon points="18,16 14,20 22,40 22,28" fill="rgba(255,255,255,0.08)"/>
      <polygon points="26,16 30,20 22,40 22,28" fill="rgba(255,255,255,0.15)"/>
      <polygon points="22,6 26,16 22,18 18,16" fill="rgba(255,255,255,0.3)"/>
      <circle cx="22" cy="5" r="3" fill="#e8b84b"/>
      <circle cx="22" cy="5" r="1.4" fill="#faf3e0"/>
    </svg>
  );
}
