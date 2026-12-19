# HT Maison Parfums – Vercel version

Folders
- `public/`   : website (index.html, style.css, script.js, account.js, images/)  → served by Vercel
- `api/`      : server functions (login, order, track, admin ...)
- `lib/`      : store logic + Postgres connection
- `views/`    : admin.html (only shown after admin login)
- `vercel.json`, `package.json`

Environment variables (Vercel → Project → Settings → Environment Variables)
- `DATABASE_URL`   : added automatically when you connect a Neon Postgres database (Storage tab)
- `ADMIN_PASSWORD` : REQUIRED. Your admin password (admin login stays disabled until this is set)
- `ADMIN_EMAIL`    : optional (default admin@htmaison.com)

Local test:  `DATABASE_URL="postgres://..." ADMIN_PASSWORD="yourpass" node dev.js`
