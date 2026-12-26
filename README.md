# 🏏 Krikbuzz Live

A real-time cricket match centre with AI. Fans follow a simulated match ball by ball, predict each over, chat and ask questions about the game.

**Live demo:** https://krikbuzz-i981.onrender.com
The free server sleeps when idle, so the first load can take about a minute.

**Design details:** [ARCHITECTURE.md](ARCHITECTURE.md)

## Features

| Area | What it does |
|---|---|
| Live scoreboard | Runs, wickets, overs, run rate and chase target |
| Ball-by-ball feed | Every delivery, with batting and bowling figures |
| Realtime | WebSocket updates with replay after reconnecting |
| Predictions | Guess the runs in the next over and climb the leaderboard |
| Fan chat | Live messages with rate limiting and moderation |
| AI | Commentary and "Ask the match" |
| Accounts | Fan and admin roles, checked on the server |

## Tech stack
- **Backend:** Node.js, built-in HTTP server, `ws`
- **Database:** SQLite (`node:sqlite`)
- **Frontend:** HTML, CSS and JavaScript
- **AI:** Groq (`openai/gpt-oss-20b`)
- **Hosting:** Render

## Getting started
Needs Node.js 22.13 or later.

```bash
git clone https://github.com/shaz-dr24/krikbuzz.git
cd krikbuzz
npm install
npm start
```

Open http://localhost:3000

## Configuration

| Variable | Required | Purpose |
|---|---|---|
| `JWT_SECRET` | In production | Signs login tokens |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | For admin | Creates the admin account |
| `LLM_KEY`, `LLM_MODEL` | For AI | Enables the LLM |
| `LLM_URL` | No | Another OpenAI-compatible endpoint |
| `BALL_MS` | No | Time between balls (default 2500) |
| `DB_FILE` | No | Database file path |
| `PORT` | No | Server port (default 3000) |

Without an LLM key, the app uses plain commentary, keyword matching and a word list.

## How to play
1. Sign up or log in.
2. Before an over starts, pick **0-5**, **6-10** or **11+** runs.
3. Earn **10 points** for the right range, or **3** for a neighbouring one.
4. Chat with other fans, or ask "Who is the top scorer?"

## API reference
Protected routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/matches` | Public |
| GET | `/api/matches/:id/balls?since=<seq>` | Public |
| GET | `/api/matches/:id/leaderboard` | Public |
| POST | `/api/matches/:id/predictions` | Logged in |
| POST | `/api/matches/:id/chat` | Logged in |
| POST | `/api/matches/:id/ask` | Logged in |
| POST | `/api/matches/:id/simulate` | Admin |
| WebSocket | `/ws?matchId=demo&since=<seq>` | Public |

## Project structure

```
krikbuzz/
├── server.js          # API, WebSocket hub, simulator, AI
├── public/index.html  # Web client
├── package.json
├── README.md
└── ARCHITECTURE.md
```

## Known limitations
- Data is lost on restart on free hosting.
- Runs as a single instance.
- "Ask the match" supports a limited set of questions.
