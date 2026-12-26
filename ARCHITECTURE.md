# Architecture

One Node.js process serves the web page, HTTP API, WebSocket hub and ball simulator, with SQLite for storage.

```
Browser <-- HTTP / WebSocket --> server.js <--> SQLite
                                     |
                                     +--> Groq LLM
```

## Ball flow
1. The simulator creates a ball every 2.5 seconds.
2. The ball and updated score are saved with the next `seq`.
3. It is sent to all connected clients.
4. AI commentary follows separately, so the feed never waits.

## Reconnects
The client sends its last `seq`. The server sends all later balls, then adds it to the live list.

## Predictions
Only the upcoming over is open. A unique database key blocks a second prediction. Points are given when the over ends.

## AI guardrails
"Ask the match" uses the LLM only to identify the question type; code calculates the numbers. Chat uses a word list and LLM moderation.

## Trade-offs
Single instance, and SQLite data is lost on restart on free hosting. Scaling would need Postgres and Redis.
