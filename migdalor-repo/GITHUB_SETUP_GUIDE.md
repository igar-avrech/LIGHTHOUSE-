# 🐙 מדריך GitHub – מגדלור

## שלב 1 – יצירת Repo

1. היכנסו ל-[github.com](https://github.com) → **New repository**
2. שם: `migdalor`
3. **Private** ✓ (פרויקט פרטי)
4. **אל תוסיפו** README / .gitignore / license (יש לנו כבר)
5. לחצו **Create repository**

---

## שלב 2 – דחיפת הקוד מ-Replit

בשורת הפקודה של Replit (Shell):

```bash
cd /home/runner/migdalor   # או שם ה-Repl שלכם

git init
git add .
git commit -m "feat: initial commit – מגדלור דיגיטל"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/migdalor.git
git push -u origin main
```

> אם מבקש סיסמה — השתמשו ב-**Personal Access Token** (ראו שלב 3)

---

## שלב 3 – Personal Access Token (PAT)

נדרש לדחיפה מ-Replit:

1. GitHub → **Settings → Developer Settings → Personal access tokens → Tokens (classic)**
2. **Generate new token (classic)**
3. תנו שם: `replit-migdalor`
4. Scopes: ✓ `repo` (כולם תחתיו)
5. העתיקו את הטוקן → שמרו אותו (מוצג פעם אחת בלבד!)
6. בעת ה-push, כשמבקש סיסמה — הדביקו את הטוקן

---

## שלב 4 – GitHub Secrets לאוטומציה

לצורך GitHub Actions (deploy אוטומטי):

1. ב-repo → **Settings → Secrets and variables → Actions**
2. לחצו **New repository secret**
3. הוסיפו:

| שם | ערך |
|----|-----|
| `REPLIT_GIT_URL` | כתובת ה-Git של ה-Repl (ראו הסבר למטה) |

### איך מוצאים את REPLIT_GIT_URL?

ב-Replit:
1. פתחו את ה-Repl שלכם
2. לחצו על **Version Control** (סמל ה-Git בסרגל השמאלי)
3. העתיקו את כתובת ה-Git Remote

---

## שלב 5 – העתקת קבצי GitHub לפרויקט

העתיקו את הקבצים מתיקייה זו לפרויקט:

```
.gitignore                              → שורש הפרויקט
README.md                               → שורש הפרויקט
.github/workflows/ci.yml               → צרו תיקיות אם לא קיימות
.github/workflows/deploy-replit.yml    → צרו תיקיות אם לא קיימות
.github/pull_request_template.md       → צרו תיקייה אם לא קיימת
```

---

## שלב 6 – דחיפה עם הקבצים החדשים

```bash
git add .
git commit -m "ci: add GitHub Actions + gitignore + README"
git push
```

---

## ✅ מה קורה עכשיו אוטומטית

| אירוע | פעולה |
|-------|-------|
| Push ל-`main` | CI מריץ TypeScript + Lint + Build |
| Push ל-`main` | Deploy אוטומטי ל-Replit |
| PR חדש | CI רץ + template של PR מופיע |

---

## 🔄 תהליך עבודה מומלץ

```
עבודה מקומית / Replit
        ↓
git add . && git commit -m "..."
        ↓
git push origin main
        ↓
GitHub Actions: CI ✓ → Deploy → Replit ✓
```
