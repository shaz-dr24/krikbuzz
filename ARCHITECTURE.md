# Krikbuzz Live: Architecture

## 1. Overview
One Node.js process serves the web client, HTTP API, WebSocket hub and ball simulator. Data is stored in SQLite, and an LLM is called over HTTP.

```mermaid
flowchart LR
  C[Web client] -->|HTTP| A[HTTP API]
  A --> D[(SQLite)]
  S[Ball simulator] --> D
  S --> W[WebSocket hub]
  A -->|chat| W
  W -->|live events| C
  A --> L[Groq LLM]
  S -.commentary.-> L
```

## 2. Data model

| Table | Contents | Key rule |
|---|---|---|
| `users` | email, password hash, name, role | unique email |
| `balls` | `seq` and the ball as JSON | `seq` is the primary key |
| `preds` | user, innings, over, bucket, points | unique per user, innings and over |
| `chat` | user, name, text, time | |

## 3. Life of a ball

```mermaid
sequenceDiagram
  participant S as Simulator
  participant D as SQLite
  participant C as Clients
  participant L as LLM
  S->>D: Save ball with next seq
  S->>C: Broadcast ball
  S->>L: Request commentary
  L-->>S: One line
  S->>D: Update ball
  S->>C: Send commentary
```

A ball is created every 2.5 seconds by default. Wides and no-balls add runs but don't count towards the over. Commentary is requested only while someone is connected.

## 4. Realtime and reconnects
The client connects to `/ws?matchId=demo&since=<seq>`. The server sends every ball after that number, then adds the client to the live list. Both happen without yielding, so no ball can slip in between. The browser retries one second after a disconnect and ignores balls it already has.

Message types: `ball`, `commentary`, `chat` and `scored`.

## 5. Predictions
Fans pick `0-5`, `6-10` or `11+` for the upcoming over. It locks on the first delivery. An exact range earns 10 points and a neighbouring range earns 3.

## 6. AI features
- **Commentary:** generated from the ball's data; a plain line is used if the call fails.
- **Ask the match:** the LLM picks a question type and code calculates the answer. Unsupported questions are refused. Keyword matching is the fallback.
- **Moderation:** a word list runs first, then the LLM. If the LLM is unavailable, only the word list applies.

## 7. Security
- Passwords are hashed with scrypt and a random salt.
- Tokens are signed with HMAC-SHA256 and expire after 24 hours.
- Roles are checked on the server, and signup always creates a fan.
- SQL uses parameters, and the page inserts user text as text, not HTML.
- Chat is limited to 5 messages per 10 seconds.

## 8. Limitations and next steps

| Limitation | Next step |
|---|---|
| Data is lost on restart on free hosting | Hosted Postgres |
| Single instance | Redis pub/sub |
| Fixed set of questions | More question types |
| No rate limit on login or Ask | Add per-user and per-IP limits |
