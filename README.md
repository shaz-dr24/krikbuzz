# Krikbuzz Live

A real-time cricket match centre with AI.

**Live demo:** https://krikbuzz-i981.onrender.com

## Features
- Live scoreboard and ball-by-ball feed over WebSockets
- Reconnect replay, so no ball is missed
- Over predictions with a live leaderboard
- Fan chat with rate limiting and AI moderation
- AI commentary and "Ask the match"
- Fan and admin roles, enforced on the server

## Tech stack
Node.js, `ws`, SQLite, HTML/CSS/JavaScript, Groq LLM

## Run locally
Needs Node 22.13 or later.

```
npm install
npm start
```

Open http://localhost:3000

## Environment variables

| Variable | Purpose |
|---|---|
| `JWT_SECRET` | Signs login tokens |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Creates the admin account |
| `LLM_KEY`, `LLM_MODEL` | Enables the AI features |
| `LLM_URL` | Other OpenAI-compatible endpoint (optional) |
| `DB_FILE`, `BALL_MS`, `PORT` | Database path, ball interval, port (optional) |

## Architecture
One Node process runs the HTTP API, WebSocket hub, ball simulator and SQLite database.

- Every ball is stored with an increasing `seq`. A reconnecting client gets all balls after its last `seq` before live ones.
- Predictions lock when the over starts, with one per fan per over (10 points for the right range, 3 for the next one).
- Commentary is sent as a plain line first and replaced by the AI line, so the feed never waits.
- For "Ask the match", the LLM only identifies the question type. Code calculates every number.

## API

| Method | Endpoint |
|---|---|
| GET | `/api/health` |
| POST | `/api/auth/signup`, `/api/auth/login` |
| GET | `/api/matches`, `/api/matches/:id/balls?since=<seq>`, `/api/matches/:id/leaderboard` |
| POST | `/api/matches/:id/predictions`, `/api/matches/:id/chat`, `/api/matches/:id/ask` |
| POST | `/api/matches/:id/simulate` (admin only) |
| WebSocket | `/ws?matchId=demo&since=<seq>` |

## Known limitations
- On free hosting, SQLite data is lost on restart.
- Runs as a single instance (no Redis scaling).
- "Ask the match" covers a limited set of questions.
