# DahicanConnect

A web-based surfing lesson reservation and equipment rental system
for Dahican, Mati City.

Course: ITPFE 1 – Web Systems and Technologies 2, DOrSU (A.Y. 2026–2027).

## Features

- Browse, filter and search surfing packages
- Reservation form with live price summary and inline validation
  (checked again on the server)
- Register / login (bcrypt + JWT), "My reservations" with cancel
- Admin page to confirm or cancel reservations
- REST API under `/api` backed by a SQLite database
- Profile and settings pages for customers and admins (edit name and email, change password)

## Technologies

HTML5, CSS3, vanilla JavaScript (ES modules, MVC), Node.js, Express 4,
SQLite (built-in node:sqlite), bcryptjs, jsonwebtoken, dotenv, Git and GitHub.

## Setup

Requires Node.js 22.13 or newer.

```bash
git clone https://github.com/malinaochristina136-code/DahicanConnect.git
cd DahicanConnect
npm install
cp .env.example .env     # Windows: copy .env.example .env  (then set JWT_SECRET)
npm run seed             # creates data/dahican.db with sample data
npm run dev              # http://localhost:3000
npm test                 # runs all 36 tests
```

Sample accounts (from the seed, local testing only):

| Email | Password | Role |
|---|---|---|
| admin@dahican.test | Admin12345 | admin |
| ana@dahican.test | Surfer12345 | customer |
| ben@dahican.test | Surfer12345 | customer |

## API

See `requests.http` (VS Code "REST Client") for every endpoint, and
`docs/DahicanConnect_Project_Documentation.pdf` for the full documentation.

## Team

See the documentation (sections 1 and 11) and `git log` for contributors.

## Activity tags

`activity-1` … `activity-6` mark the commit that completes each activity.

Live demo: https://dahicanconnect.onrender.com
(Free hosting: the first visit can take about a minute to wake up, and the database resets when the service restarts.)

## Team

- Christina Malinao
- Reynand Argallon
- Erica Nicole Canales
- Maris Lei Dondoy
