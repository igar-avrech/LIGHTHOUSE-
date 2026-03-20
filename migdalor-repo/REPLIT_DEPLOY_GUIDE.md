# 🚀 מדריך Deploy – מגדלור על Replit

## סקירה מהירה
```
Replit (frontend + API + hosting)  +  Supabase (DB + Auth)  +  Stripe (תשלומים)
```

---

## שלב 1 – יצירת ה-Repl

1. היכנסו ל-[replit.com](https://replit.com) → **Create Repl**
2. בחרו **Import from GitHub** (מומלץ) **או** העלו את הקבצים ישירות
3. בחרו **Template: Node.js** (Next.js יזוהה אוטומטית)
4. שם ה-Repl: `migdalor`

### העלאת קבצים מ-GitHub (מומלץ)
```bash
# בשורת הפקודה של Replit (Shell):
git clone https://github.com/YOUR_USERNAME/migdalor.git .
npm install
```

---

## שלב 2 – הגדרת משתני סביבה

ב-Replit **אל תשתמשו ב-`.env.local`** – השתמשו ב-**Secrets** במקום:

1. בתפריט השמאלי → **Secrets** (🔒 סמל המנעול)
2. הוסיפו את כל המשתנים הבאים:

| שם | ערך |
|----|-----|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://bcstkhxlhpibfqigbbku.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | מפתח anon מ-Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | מפתח service role מ-Supabase |
| `ANTHROPIC_API_KEY` | `sk-ant-...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` |
| `STRIPE_SECRET_KEY` | `sk_live_...` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` |
| `EMAIL_HOST` | `smtp.gmail.com` |
| `EMAIL_PORT` | `587` |
| `EMAIL_USER` | `your@gmail.com` |
| `EMAIL_PASS` | App Password של Gmail |
| `EMAIL_FROM` | `מגדלור <noreply@migdalor.co.il>` |
| `NEXT_PUBLIC_APP_URL` | כתובת ה-Repl שלכם (ראו שלב 3) |
| `NEXT_PUBLIC_APP_NAME` | `מגדלור` |
| `ALLOWED_ORIGINS` | כתובת ה-Repl שלכם (אותו ערך כמו APP_URL) |

> ⚠️ **חשוב:** ב-Replit, Secrets מוזרקים כ-environment variables – הם פועלים בדיוק כמו `.env.local` אבל מוצפנים ומאובטחים.

---

## שלב 3 – מציאת כתובת ה-Repl

1. לחצו **Run** פעם ראשונה (גם אם יש שגיאות)
2. בחלון ה-Webview תראו את הכתובת – פורמט:
   - `https://migdalor-USERNAME.replit.app`  ← העתיקו אותה
3. חזרו ל-Secrets ועדכנו:
   - `NEXT_PUBLIC_APP_URL` = `https://migdalor-USERNAME.replit.app`
   - `ALLOWED_ORIGINS` = `https://migdalor-USERNAME.replit.app`

---

## שלב 4 – Supabase

### עדכון Auth Redirect URLs
1. Supabase → **Authentication → Settings**
2. **Site URL**: `https://migdalor-USERNAME.replit.app`
3. **Redirect URLs** הוסיפו:
   - `https://migdalor-USERNAME.replit.app/home`

### הרצת ה-Schema (אם לא עשיתם עדיין)
1. Supabase → **SQL Editor**
2. העתיקו את כל `supabase/migrations/001_schema.sql` ולחצו **Run**

---

## שלב 5 – הרצה

לחצו **Run** ב-Replit:
```bash
npm run dev
```

ה-Repl יהיה זמין בכתובת שקיבלתם בשלב 3.

> 💡 **טיפ:** Replit ישן (sleep) את ה-Repl אחרי חוסר פעילות בתוכנית החינמית.
> לאתר תמיד פעיל → שדרגו ל-**Replit Core** או השתמשו ב-**Always On**.

---

## שלב 6 – Stripe Webhook (Production)

1. Stripe → **Developers → Webhooks** → Add endpoint
2. URL: `https://migdalor-USERNAME.replit.app/api/bookings/webhook`
3. Events: `payment_intent.succeeded`, `checkout.session.completed`
4. העתיקו את **Signing secret** → הוסיפו ל-Secrets כ-`STRIPE_WEBHOOK_SECRET`

---

## Deploy לייצור (Replit Deployments)

לאתר תמיד פעיל עם דומיין מותאם:

1. **Deployments** → **New Deployment** → **Autoscale** או **Reserved VM**
2. Build command: `npm run build`
3. Run command: `npm run start`
4. הוסיפו דומיין מותאם אם יש: `migdalor.co.il`

---

## 📋 צ'קליסט לפני Launch

- [ ] `npm install` הורץ בהצלחה
- [ ] כל ה-Secrets מוגדרים ב-Replit
- [ ] `NEXT_PUBLIC_APP_URL` ו-`ALLOWED_ORIGINS` מכילים את כתובת ה-Repl
- [ ] Supabase Auth – Site URL ו-Redirect URLs מעודכנים
- [ ] Schema הורץ ב-Supabase
- [ ] מנהל ראשון נוצר ב-`admin_users`
- [ ] Stripe webhook מעודכן לכתובת ה-Repl
- [ ] בדקו `/login` ו-`/admin-login`

---

## ❓ פתרון בעיות נפוצות ב-Replit

**שגיאת CORS / Server Actions**
→ ודאו ש-`ALLOWED_ORIGINS` בSecrets תואם בדיוק לכתובת ה-Repl (ללא `/` בסוף)

**`Module not found` שגיאות**
→ הריצו `npm install` ב-Shell

**הבנייה נכשלת – TypeScript errors**
→ הריצו `npm run build` ב-Shell וראו את השגיאה המדויקת

**ה-Repl "ישן" ולא מגיב**
→ רעננו את הדף, או שדרגו ל-Always On

**משתני סביבה לא נטענים**
→ ב-Replit, Secrets נטענים בהרצה – אם הוספתם Secret חדש, **הפעילו מחדש** (Stop → Run)
