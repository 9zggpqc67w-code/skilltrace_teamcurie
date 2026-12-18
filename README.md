# SkillTrace
Team Curie P54 prototype. Editorial landing page and server backed demo dashboard.

## Run
Use Node 22.13+; install dependencies with the supplied installer. Run the Sites build helper, apply drizzle/0000.sql to local D1, then run npm run dev. Hosting provisions D1 from .openai/hosting.json.

## AI
Set GEMINI_API_KEY as a server secret, never in source. Integration uses Gemini 3.1 Flash Lite and numeric summaries only. Not live tested without a key. Core workflows do not require AI.

## Scope
Persistent session isolated fictional records, duplicate review, consent withdrawal, outcome history, scheduled check queues, masked CSV, placement and retention metrics. Four role views are demonstration filters, not production authorization. Live SMS and real employer verification are not connected. No real personal data should be entered. No college submission performed.

## Validation
TypeScript check, production build, and domain tests in tests/model.test.mjs. Use node --experimental-strip-types --test tests/model.test.mjs.
