# Browser session verification

Pair this branch with nisark786/backend-rust#1. Set NEXT_PUBLIC_API_URL before building and use the matching FRONTEND_ORIGIN in the API. For local development use http://localhost:3000 and http://localhost:8080. Mixing localhost and 127.0.0.1 breaks same-site cookie handling.

## Client behavior

The API owns the HttpOnly cookies. Keep credentials out of persisted state. A failed read can trigger one shared refresh and one retry. The client serializes cookie writes through Web Locks where supported and checks whether another tab already refreshed. Without Web Locks the single-flight promise coordinates only the current tab. Simultaneous refreshes from older browsers can require a fresh sign-in.

A session error hides protected content. A confirmed authentication failure returns the user to sign-in. Temporary failures offer retry. If logout fails, retry it before leaving a shared device. A failed connection cannot confirm server revocation.

Include the user, business and permission version in new tenant query keys. Pass the current business ID with tenant writes. The server checks access on every protected request. After login, logout or a change of business, cached business data must be discarded. Never automatically replay a submitted mutation.

## Checks

Use Node 24 and the pinned pnpm version. Run pnpm install --frozen-lockfile, pnpm validate and pnpm build. The Frontend workflow also starts the production build, a pinned Rust revision and an ephemeral PostgreSQL 17 service. It runs e2e/auth.mjs in Chrome. The shell harness provisions database roles and is restricted to disposable GitHub Actions runners. Update the backend checkout SHA when the API contract changes.
