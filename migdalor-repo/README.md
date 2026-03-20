# 🌊 מגדלור דיגיטל

> פלטפורמת קהילה דיגיטלית לאילנה רוגל — יישום תכני רוח וחומר

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-DB%20%2B%20Auth-3ECF8E?logo=supabase)](https://supabase.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38BDF8?logo=tailwindcss)](https://tailwindcss.com/)

---

## 🏗 Tech Stack

| שכבה | טכנולוגיה |
|------|-----------|
| Framework | Next.js 14 (App Router) |
| Database | Supabase (PostgreSQL + Auth + Storage) |
| AI | Anthropic Claude API |
| Payments | Stripe |
| Styling | Tailwind CSS + RTL-first |
| Language | TypeScript |
| Hosting | Replit / Vercel |

---

## 📁 מבנה הפרויקט

```
src/
├── app/
│   ├── (admin)/           # לוח מנהל
│   │   ├── dashboard/
│   │   ├── content/
│   │   ├── members/
│   │   ├── calendar/
│   │   ├── pricing/
│   │   └── automations/
│   ├── (member)/          # פורטל חברים
│   │   ├── home/
│   │   ├── library/
│   │   ├── paths/
│   │   ├── consult/
│   │   ├── community/
│   │   └── agent/
│   ├── (auth)/login/
│   └── api/
│       ├── agent/         # Anthropic AI
│       ├── pricing/
│       ├── discounts/
│       ├── bookings/
│       ├── members/
│       └── content/
├── components/
│   ├── admin/
│   └── member/
├── lib/
│   ├── supabase/
│   └── pricing.ts
└── types/index.ts
supabase/
└── migrations/001_schema.sql
```

---

## ⚡ התחלה מהירה

### 1. Clone
```bash
git clone https://github.com/YOUR_USERNAME/migdalor.git
cd migdalor
npm install
```

### 2. Environment Variables
```bash
cp .env.local.example .env.local
# ערכו את .env.local עם המפתחות שלכם
```

### 3. Supabase Setup
```bash
# הריצו את הסכמה ב-SQL Editor של Supabase:
# supabase/migrations/001_schema.sql
```

### 4. הרצה מקומית
```bash
npm run dev
# → http://localhost:3000
```

---

## 🔐 משתני סביבה נדרשים

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASS=
EMAIL_FROM=
NEXT_PUBLIC_APP_URL=
ALLOWED_ORIGINS=
```

> ⚠️ **לעולם אל תדחפו `.env.local` ל-GitHub!** קובץ זה ב-`.gitignore`.

---

## 🚀 Deploy

### Replit
ראו `REPLIT_DEPLOY_GUIDE.md`

### Vercel
ראו `DEPLOY_GUIDE.md`

---

## 👥 רמות מנוי

| רמה | תוכן זמין |
|-----|-----------|
| `free` | תוכן חינמי |
| `basic` | חינמי + בסיסי |
| `pro` | חינמי + בסיסי + פרו |
| `vip` | הכל |

---

## 🛡 אבטחה

- RLS (Row Level Security) על כל הטבלאות ב-Supabase
- CORS מוגדר ב-`ALLOWED_ORIGINS`
- מפתחות סודיים **אף פעם** לא ב-client-side code
- `SUPABASE_SERVICE_ROLE_KEY` רק ב-API routes

---

## 📄 רישיון

פרויקט פרטי — כל הזכויות שמורות © מגדלור דיגיטל
