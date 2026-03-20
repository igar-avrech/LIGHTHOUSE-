"use client";

import Link from "next/link";

interface Props {
  member: { full_name: string; subscription_tier: string } | null;
}

const TIER_LABEL: Record<string, string> = {
  free: "חינמי",
  basic: "בסיסי",
  pro: "Pro",
  vip: "VIP",
};

const CONTENT_ITEMS = [
  {
    emoji: "🌊",
    tag: "מסלול · רוח",
    title: "שיחה עם עצמי — מדיטציה מודרכת",
    desc: "15 דק׳ | הקלטה + תרגיל כתיבה",
    tier: "free",
    href: "/library",
    color: "#dff0f0",
  },
  {
    emoji: "🌿",
    tag: "שיעור · חומר",
    title: "ניהול זמן מתוך ערכים",
    desc: "28 דק׳ | וידאו + דף עבודה",
    tier: "pro",
    href: "/library",
    color: "#faf3e0",
  },
  {
    emoji: "🦋",
    tag: "מפגש · VIP",
    title: "עיגון בזהות האמיתית",
    desc: "הקלטה מהמפגש החי",
    tier: "vip",
    href: "/library",
    color: "#fdf0f2",
  },
];

const TIER_BADGE: Record<string, { bg: string; color: string; label: string }> = {
  free: { bg: "#dff0f0", color: "#1a6e6e", label: "חינמי" },
  pro:  { bg: "#faf3e0", color: "#a07828", label: "Pro" },
  vip:  { bg: "#fdf0f2", color: "#b05565", label: "VIP" },
};

export default function MigdalorHomeFeed({ member }: Props) {
  const firstName = member?.full_name?.split(" ")[0] ?? "אורח";
  const tier = member?.subscription_tier ?? "free";

  return (
    <div style={{ direction: "rtl", fontFamily: "'Heebo', 'Assistant', sans-serif", minHeight: "100vh", background: "#f4efe8" }}>

      {/* ── HEADER ── */}
      <header style={{
        background: "#1a6e6e",
        padding: "20px 20px 28px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* decorative circles */}
        <div style={{ position: "absolute", top: -30, left: -20, width: 140, height: 140, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -40, right: -10, width: 100, height: 100, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)", pointerEvents: "none" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 14, position: "relative" }}>
          <MigdalorLogo size={48} />
          <div>
            <div style={{
              fontFamily: "'Cormorant Garamond', 'David Libre', Georgia, serif",
              fontSize: 18, fontWeight: 600, color: "#fff", lineHeight: 1.1, letterSpacing: 0.3
            }}>
              אילנה רוגל <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 300 }}>|</span> מגדלור דיגיטל
            </div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", fontWeight: 300, marginTop: 3, letterSpacing: 0.5 }}>
              יישום תכני רוח וחומר
            </div>
          </div>
        </div>

        <div style={{ marginTop: 16, fontSize: 14, color: "rgba(255,255,255,0.75)", fontWeight: 300, position: "relative" }}>
          שלום, <span style={{ color: "#fff", fontWeight: 600 }}>{firstName}</span> ✦
        </div>
      </header>

      {/* ── SCROLL BODY ── */}
      <div style={{ padding: "0 0 100px" }}>

        {/* HERO CARD */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{
            background: "linear-gradient(135deg, #1a6e6e 0%, #0d4a4a 100%)",
            borderRadius: 20,
            padding: "20px 20px 22px",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)" }} />
            <div style={{ position: "absolute", bottom: -30, left: -10, width: 90, height: 90, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.07)" }} />

            <div style={{
              display: "inline-block",
              background: "rgba(160,120,40,0.3)",
              border: "1px solid rgba(160,120,40,0.4)",
              color: "#faf3e0",
              fontSize: 10, fontWeight: 600,
              padding: "3px 12px", borderRadius: 20,
              marginBottom: 12, letterSpacing: 0.5,
            }}>✦ תוכן חדש</div>

            <div style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 22, fontWeight: 600,
              color: "#fff", lineHeight: 1.25, marginBottom: 8,
            }}>
              ראיית הנקודה — כשהפחד נעשה שותף
            </div>

            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontWeight: 300, lineHeight: 1.6, marginBottom: 18 }}>
              שיעור חדש על הדרך להפוך את הקול הפנימי מאויב לבעל ברית
            </div>

            <Link href="/library" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.25)",
              color: "#fff", fontSize: 12, fontWeight: 600,
              padding: "9px 18px", borderRadius: 50,
              textDecoration: "none",
            }}>▶ להפעלה</Link>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          padding: "20px 16px 0",
        }}>
          {[
            { icon: "📚", label: "ספרייה", href: "/library", bg: "#dff0f0" },
            { icon: "🗓", label: "פגישות", href: "/consult",  bg: "#faf3e0" },
            { icon: "🤝", label: "קהילה",  href: "/community",bg: "#fdf0f2" },
            { icon: "✦",  label: "סוכן AI",href: "/agent",   bg: "rgba(26,20,16,0.07)" },
          ].map((q) => (
            <Link key={q.href} href={q.href} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, textDecoration: "none" }}>
              <div style={{
                width: 54, height: 54, borderRadius: 16,
                background: q.bg, display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: q.icon === "✦" ? 20 : 22,
                border: "1px solid rgba(26,20,16,0.08)",
                color: "#1a6e6e",
              }}>{q.icon}</div>
              <div style={{ fontSize: 10, color: "rgba(26,20,16,0.6)", fontWeight: 500, textAlign: "center" }}>{q.label}</div>
            </Link>
          ))}
        </div>

        {/* MEMBER STATUS + CONSULT */}
        <div style={{ padding: "20px 16px 0" }}>
          {/* Member card */}
          <div style={{
            background: "#1a6e6e", borderRadius: 16,
            padding: "14px 16px", display: "flex",
            alignItems: "center", gap: 12, marginBottom: 10,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%",
              background: "rgba(255,255,255,0.15)",
              border: "2px solid rgba(255,255,255,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, fontWeight: 700, color: "#fff",
            }}>
              {firstName[0] ?? "מ"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{member?.full_name ?? "אורח"}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>מנוי פעיל</div>
            </div>
            <div style={{
              background: "#a07828", color: "#fff",
              fontSize: 9, fontWeight: 700,
              padding: "3px 10px", borderRadius: 20,
              textTransform: "uppercase", letterSpacing: 0.5,
            }}>{TIER_LABEL[tier] ?? tier}</div>
          </div>

          {/* Consult card */}
          <div style={{
            background: "#faf3e0",
            border: "1px solid rgba(160,120,40,0.2)",
            borderRadius: 16, padding: "14px 16px",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "#a07828", display: "flex",
              alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0,
            }}>🕊</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1410" }}>הזמנת פגישת ייעוץ</div>
              <div style={{ fontSize: 11, color: "rgba(26,20,16,0.6)", fontWeight: 300, marginTop: 2 }}>בחרי מועד נוח עבורך</div>
            </div>
            <Link href="/consult" style={{
              background: "#a07828", color: "#fff",
              fontSize: 11, fontWeight: 600,
              padding: "7px 14px", borderRadius: 20,
              textDecoration: "none", flexShrink: 0,
            }}>הזמיני</Link>
          </div>
        </div>

        {/* AI AGENT */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(26,20,16,0.5)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>סוכן חכם</div>
          <Link href="/agent" style={{
            display: "flex", alignItems: "center", gap: 12,
            background: "#fdfaf6", border: "1px solid #e4dcd0",
            borderRadius: 16, padding: "14px 16px", textDecoration: "none",
          }}>
            <div style={{
              width: 46, height: 46, borderRadius: 14,
              background: "linear-gradient(135deg, #1a6e6e, #0d4a4a)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, flexShrink: 0,
            }}>✦</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1410", marginBottom: 3 }}>שאלי את מגדלור</div>
              <div style={{ fontSize: 11, color: "rgba(26,20,16,0.55)", fontWeight: 300, lineHeight: 1.4 }}>
                סוכן AI שמבוסס על כל התוכן של אילנה רוגל
              </div>
            </div>
            <div style={{ color: "rgba(26,20,16,0.25)", fontSize: 20 }}>←</div>
          </Link>
        </div>

        {/* CONTENT LIST */}
        <div style={{ padding: "20px 16px 0" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(26,20,16,0.5)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>תוכן אחרון</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CONTENT_ITEMS.map((item, i) => {
              const badge = TIER_BADGE[item.tier];
              return (
                <Link key={i} href={item.href} style={{
                  display: "flex", gap: 12, alignItems: "flex-start",
                  background: "#fdfaf6", border: "1px solid #e4dcd0",
                  borderRadius: 16, padding: 14, textDecoration: "none",
                }}>
                  <div style={{
                    width: 58, height: 58, borderRadius: 12,
                    background: item.color, display: "flex",
                    alignItems: "center", justifyContent: "center",
                    fontSize: 26, flexShrink: 0,
                  }}>{item.emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#1a6e6e", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>{item.tag}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1410", lineHeight: 1.3, marginBottom: 4 }}>{item.title}</div>
                    <div style={{ fontSize: 11, color: "rgba(26,20,16,0.55)", fontWeight: 300 }}>{item.desc}</div>
                    <div style={{
                      display: "inline-block", marginTop: 6,
                      background: badge.bg, color: badge.color,
                      fontSize: 9, fontWeight: 700,
                      padding: "2px 10px", borderRadius: 20,
                    }}>{badge.label}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600&display=swap');
      `}</style>
    </div>
  );
}

function MigdalorLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="22,6 26,16 30,20 22,40 14,20 18,16" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8"/>
      <polygon points="18,16 14,20 22,40 22,28" fill="rgba(255,255,255,0.08)"/>
      <polygon points="26,16 30,20 22,40 22,28" fill="rgba(255,255,255,0.15)"/>
      <polygon points="22,6 26,16 22,18 18,16" fill="rgba(255,255,255,0.3)"/>
      <circle cx="22" cy="5" r="3" fill="#e8b84b"/>
      <circle cx="22" cy="5" r="1.4" fill="#faf3e0"/>
    </svg>
  );
}
