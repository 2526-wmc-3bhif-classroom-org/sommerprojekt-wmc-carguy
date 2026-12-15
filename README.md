<p align="center">
  <img src="frontend/carguy/public/logo-text.png" alt="CarGuy" width="320">
</p>

<p align="center">
  <b>One social platform for everything cars.</b><br>
  Share your builds, ask questions, read guides, join communities and meet up at car events.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white" alt="Angular 21">
  <img src="https://img.shields.io/badge/Tailwind-daisyUI%205-38BDF8?logo=tailwindcss&logoColor=white" alt="Tailwind + daisyUI">
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5">
  <img src="https://img.shields.io/badge/SQLite-better--sqlite3-003B57?logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
</p>

![CarGuy trending hub](docs/screenshots/home.png)

## About

Car owners often have to search through dozens of forums to get one question answered, and sometimes they never find an answer at all. CarGuy puts it all in one place: posts and photos, brand and topic communities, curated guides and real-life meetups.

CarGuy is a summer project for the subject *Web & Mobile Computing* (WMC).

## Features

- **Trending Hub**: trending posts filtered by category (brands, motorsport, EVs, classics, DIY, sim racing and more), platform stats and a live shoutbox.
- **Communities**: join brand and topic communities or create your own. Each one has its own feed, rules and sorting.
- **Posts**: image galleries, polls, likes and dislikes, threaded comments and bookmarks.
- **Guides**: curated how-tos and buying guides. Authors can create, edit and delete them.
- **Events**: car meets and track days with a list view and a Leaflet map, a location picker, a countdown, RSVPs (going / maybe) and comments.
- **Profiles and garage**: user stats, recent posts and comments, bookmarks and a virtual garage of your cars.
- **Aura and leaderboard**: users earn *Aura* from likes on their posts and comments, plus badges like *Master Tuner* and *Chatterbox*. The top users appear on a podium.
- **Search**: one search across posts, communities and users.
- **Moderation**: all new content is checked automatically, by local rules or by an AI provider (Gemini, OpenAI, Ollama). An admin dashboard shows the moderation log.
- **Dark / light theme**.

## Screenshots

| Communities | Community feed |
|---|---|
| ![Communities](docs/screenshots/communities.png) | ![Community detail](docs/screenshots/community.png) |

| Post with poll | Guides |
|---|---|
| ![Post detail](docs/screenshots/post.png) | ![Guides](docs/screenshots/guides.png) |

| Events | Leaderboard |
|---|---|
| ![Events](docs/screenshots/events.png) | ![Leaderboard](docs/screenshots/leaderboard.png) |

| Profile | Search |
|---|---|
| ![Profile](docs/screenshots/profile.png) | ![Search](docs/screenshots/search.png) |

| Admin dashboard | Login |
|---|---|
| ![Admin dashboard](docs/screenshots/admin.png) | ![Login](docs/screenshots/login.png) |

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 21 (standalone components), Tailwind CSS, daisyUI 5, Leaflet |
| Backend | Node.js, Express 5, TypeScript (run with `tsx`) |
| Database | SQLite via `better-sqlite3` |
| Auth | JWT (`jsonwebtoken`), passwords hashed with `bcrypt` |

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── server.ts          # Express app, mounts all routers under /api
│   │   ├── database.ts        # SQLite setup (creates backend/data/carguy.db)
│   │   ├── config.ts          # JWT + AI moderation config
│   │   └── <feature>/         # forums, post, comments, guides, event, garage,
│   │                          # shout, search, user, moderation
│   │                          # each: *-router.ts, *-service.ts, *-repository.ts
│   └── seed.ts                # demo data (users, posts, communities, events, ...)
└── frontend/carguy/
    └── src/app/               # one folder per page/feature + services/
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### 1. Backend

```bash
cd backend
npm install
npm start                # starts the API on http://localhost:3000 and creates the DB
```

To fill the database with demo data, stop the server and run the seed script once. The seed script **clears existing data first**:

```bash
npx tsx seed.ts
npm start
```

### 2. Frontend

```bash
cd frontend/carguy
npm install
npm start                # http://localhost:4200
```

### Demo accounts (after seeding)

| User | Password | Role |
|---|---|---|
| `speed_demon` | `password123` | User |
| `admin` | `admin123` | Admin |

All other seeded users also use `password123`.

### AI moderation (optional)

By default, content is checked with local rules. To use an AI provider, set these environment variables before you start the backend, or change them in the admin dashboard:

```bash
AI_PROVIDER=gemini|openai|ollama
AI_API_KEY=...
AI_API_URL=...           # e.g. for Ollama
AI_MODEL=...
```

## Scope

**In scope:** user accounts and profiles, posts and images, featured guides, communities, events, and filtering by car brand and model.

**Out of scope:** an AI assistant, a car recommendation tool, and buying or selling cars.

## Team

- Paul Lohninger
- Julian Heissinger
- Ryan James
- Ali Hasem
