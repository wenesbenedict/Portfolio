# Backend

The portfolio includes a small Node.js HTTP backend with no added runtime dependencies.

## Run locally

1. Copy `.env.example` to `.env` and add a Resend API key, a sender address verified by Resend, and the destination inbox.
2. Start the development server with `npm run dev`. The Vite server exposes the contact API on the same origin.
3. Run `npm test` for API tests.

For a production-style local run, `npm start` builds the site and serves it with the Node server at `http://localhost:4173` (override with `PORT` and `HOST`). Node.js 20 or newer is recommended.

## API

- `GET /api/health` returns process health and whether contact delivery is configured. It never returns credentials.
- `POST /api/contact` accepts JSON with `name`, `email`, `message`, and an optional `website` honeypot field. Successful messages are delivered through Resend.

The API limits JSON bodies to 10 KB, validates and bounds each field, rate-limits each client address to five submissions per 15 minutes, and avoids logging submitted personal data. When Resend settings are missing or delivery fails, it returns an error instead of reporting a false success.

The rate limiter is intentionally in-memory and per process. For multi-instance deployments, also configure rate limiting at the hosting platform or reverse proxy. The server does not trust forwarded client-IP headers by default.
