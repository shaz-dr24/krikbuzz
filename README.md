# Krikbuzz Live
Needs Node 22.13+.

    npm install
    ADMIN_EMAIL=admin@x.com ADMIN_PASSWORD=change-me JWT_SECRET=long-random-string \
    LLM_KEY=your-key LLM_MODEL=model-id npm start

Open http://localhost:3000.

- LLM: Groq by default; set LLM_URL for another OpenAI-compatible chat endpoint. Without a key, commentary is templated, Ask uses keyword matching and moderation uses a small word list.
- AI commentary runs only while someone is connected. Free-tier rate limits may leave some balls templated.
- Over numbers in the API start at 1. Innings numbers keep increasing as the demo loops.
- Ask: the model only picks a question type; code computes every number.
- Deploy to a host with WebSockets and a persistent disk (set DB_FILE).
- Not included: G1 (Redis), G2 (innings summary), bonus items.
