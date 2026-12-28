# RB Photography

Website, admin software and mobile app for Rahul Banzara, Cinematographer.

| Part | Where | Who uses it |
|---|---|---|
| Website | `index.html` | Clients: see work, prices, free dates, and book |
| Admin software | `admin/` | You, on a computer: bookings, calendar, shoots, edits, clients, leads, quotes, invoices, expenses, reports |
| App | `admin/` installed on a phone | You: the same admin, with its own icon |
| Backend | `backend/`, `config.js` | Online database and login (Firebase) |

Links, after GitHub Pages is on:

- Website: https://rahulbanjara352-cpu.github.io/Rahul-Banzara/
- Admin: https://rahulbanjara352-cpu.github.io/Rahul-Banzara/admin/

**Do [SETUP.md](SETUP.md) once.** Until then the website sends bookings on WhatsApp only, and the admin opens with your owner code and saves only in the browser you open it in.

## How it works

1. A client picks a free date on the website. The request goes to your admin, and WhatsApp opens with the same message.
2. You approve it in the admin. That time is blocked on the website by itself.
3. After the shoot you make the bill, record the payment and see your profit.

## Change things

- Prices, hours, links, packages: in the admin, **Settings** and **Calendar**
- Photos: replace the files in `assets/img/`, keeping the same names
- Design: `assets/style.css`
- Working: `assets/app.js` (all screens), `admin/backend.js` (login and database), `assets/site.js` (website booking), `assets/play.js` (motion and game)

This repository is public. Never upload backup files or client details here.
