# Elixir Streaming Chat Prototype

> Archived evidence: this prototype predates the current runtime specifications. Use current contracts and ADRs for new implementation.

This is the first Elixir-side runtime prototype for a professional streaming AI companion. It keeps the OpenAI key on the server, routes model calls through an LLM Gateway module, stores users and chat history in SQLite WAL mode, and streams normalized SSE events to the browser.

The UI borrows the best patterns from the Legacy Defenders chat surfaces:

- persistent managed conversation
- registered operator accounts
- revocable session cookies
- status strip with work context
- page-as-artifact layout with a contextual AI operator
- bottom composer with streaming state, abort, and prompt chips
- concise boundaries around human review and missing facts

## Current Status

This workspace did not have Elixir or Mix installed when this prototype was added, so these files are source-ready but not locally compiled here yet.

## Setup

Install Elixir and Erlang/OTP, then run from this folder:

```powershell
mix deps.get
mix ecto.setup
$env:SESSION_SECRET_BASE = "replace-with-at-least-64-random-bytes-before-production"
$env:OPENAI_API_KEY = "your-rotated-key"
$env:OPENAI_MODEL = "gpt-5.6"
mix run --no-halt
```

Open:

```text
http://localhost:4001/
```

For local UI testing without an API call:

```powershell
$env:OPENAI_CHAT_DEMO = "true"
mix run --no-halt
```

## Database

The runtime uses SQLite through Ecto:

- default path: `priv/data/runtime_chat.sqlite3`
- journal mode: `WAL`
- synchronous mode: `NORMAL`
- foreign keys: `ON`
- busy timeout: `5000ms`

Override the database location when needed:

```powershell
$env:DATABASE_PATH = "C:\runtime-data\runtime_chat.sqlite3"
```

## Security

Do not commit real API keys. The repo root already ignores `.env` and `.env.*` except `.env.example`.

If a key has been pasted into a chat, ticket, log, or shell history, rotate it before using it for real work.

Set `SESSION_SECRET_BASE` to a long random value before real use. The development fallback exists only so the local prototype can boot.

Authentication design:

- passwords are hashed with bcrypt
- session cookies are encrypted, signed, `HttpOnly`, and `SameSite=Lax`
- the cookie stores a random token, not the password or full user record
- only a SHA-256 hash of the session token is stored in SQLite
- logout revokes the server-side session row
- chat history is scoped by authenticated user
- state-changing requests reject foreign `Origin` headers; set `PUBLIC_ORIGIN` when serving behind a proxy or TLS terminator

## Endpoints

- `GET /` serves the chat UI.
- `GET /api/health` reports runtime readiness and configured model.
- `GET /api/session` returns auth state and the authenticated user's managed conversation projection.
- `POST /api/register` creates an operator account and session.
- `POST /api/login` creates a session for an existing operator.
- `DELETE /api/logout` revokes the current session.
- `POST /api/reset` resets the authenticated user's local prototype chat history.
- `POST /api/chat` accepts `{ "messages": [...], "context": {...} }` and streams SSE events:
  - `meta`
  - `delta`
  - `done`
  - `error`

## Tests

After Elixir is installed:

```powershell
mix test
```

For browser e2e tests:

```powershell
npm install
npm run test:e2e
```

The suite is organized as:

- unit: schemas, account validation, bcrypt auth, revocable sessions, SSE parser
- integration: Plug API registration/login/logout/session/chat routes, cookie flags, origin rejection, authenticated SSE
- e2e: browser registration, login errors, streaming demo chat, persisted history after reload, logout

## Runtime Notes

This prototype intentionally stops before Phoenix/LiveView while adding the SQLite foundation the future runtime needs. It is the smallest useful Elixir gateway that proves:

- server-held OpenAI credential
- Responses API streaming over SSE
- normalized browser event contract
- managed conversation attachment
- prompt packet capture
- SQLite WAL persistence
- user-scoped chat history
- registration/login/session lifecycle
- future hook points for ledgers, policy, auth, and artifact commands
