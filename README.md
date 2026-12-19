<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Samillah Mutoni — Portfolio

Personal portfolio and contact backend for Samillah Mutoni, a Software Engineering graduate and backend-focused full-stack developer based in Rwanda.

The frontend is a React 19 + TypeScript single-page app built with Vite and Tailwind CSS. The backend is an Express 4 server that serves the built frontend, exposes the CV download and contact API endpoints, and sends contact form messages through Resend.

## Features

- Responsive portfolio with project case studies, experience, education, certifications, and contact sections.
- Server-side contact form validation, per-IP rate limiting, and a honeypot field.
- Resend delivery with a `mailto:` fallback when email delivery is not configured.
- CV download endpoint with a static asset fallback.
- Dark/light theme and responsive layout.

## Requirements

- Node.js 22 or newer (developed and verified with Node 22.24.0)
- npm

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

   Use `npm ci` instead when `package-lock.json` is present and you need an exact dependency tree.

2. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set the values described below. `.env` is ignored by Git; `.env.example` contains placeholders only.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000. In development, Express runs the API and Vite serves the frontend with hot reload.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | For form delivery | Resend API key, starting with `re_`. Server-side only. When missing or invalid, the contact form falls back to the visitor's mail client. |
| `CONTACT_TO_EMAIL` | For form delivery | Inbox that receives contact form submissions. Use the same address shown on the portfolio so the `mailto:` fallback goes to the right place. |
| `CONTACT_FROM_EMAIL` | Optional | Sender address. Default: `Portfolio Contact <onboarding@resend.dev>`. In production, use an address on a domain verified in Resend. |
| `PORT` | Optional | Local port. Defaults to `3000`. Render supplies `PORT` automatically; do not set it in Render. |
| `NODE_ENV` | Production | Set to `production` so Express serves `dist` instead of the Vite dev middleware. Render: set it explicitly. |

`GEMINI_API_KEY` and `APP_URL` are no longer used by this application.

## Production build and local test

```bash
npm run build
NODE_ENV=production npm start
```

Then open http://localhost:3000. The production server:

- Builds/serves the static files from `dist`.
- Exposes `/api/health`, `/api/cv/download`, `/api/contact/status`, and `/api/contact`.
- Falls back to `dist/index.html` for client-side routes.
- Listens on `0.0.0.0:${PORT}` for Render.

## Render deployment

1. Push this project to a GitHub repository (do not commit `.env`).
2. In Render, create a **New → Web Service** and connect the repository.
3. Configure the service:
   - **Root Directory:** the project root (or the folder containing `package.json`).
   - **Build Command:** `npm ci` (use `npm install` only if there is no `package-lock.json`).
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
   - **Node Version:** 22 (the `engines` field requires Node 22+).
4. Add environment variables in the Render service settings:

   | Key | Value |
   | --- | --- |
   | `NODE_ENV` | `production` |
   | `RESEND_API_KEY` | Your Resend API key (starts with `re_`) |
   | `CONTACT_TO_EMAIL` | The inbox that should receive submissions |
   | `CONTACT_FROM_EMAIL` | Optional verified sender address |

   Leave `PORT` unset so Render can assign it.

5. Deploy and verify:
   - Open `/api/health` — it should return `{"ok":true}`.
   - Open `/api/cv/download` — it should download the CV PDF.
   - Submit the contact form with valid data and confirm the email arrives.
   - Test the `mailto:` fallback by temporarily removing `RESEND_API_KEY` in a non-production preview.

### Resend notes

- Verify the sender domain in Resend before using a custom `CONTACT_FROM_EMAIL`.
- Resend's `onboarding@resend.dev` sender is limited to your Resend account email. If you need submissions sent to a different inbox, use a verified domain and set `CONTACT_FROM_EMAIL` accordingly.
- Keep `RESEND_API_KEY` only in Render's environment settings. It must never be added to the frontend or committed to Git.

## API endpoints

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/health` | GET | Health check for Render and uptime monitoring. |
| `/api/cv/download` | GET | Returns the CV PDF with a download filename. |
| `/api/contact/status` | GET | Reports whether Resend delivery is configured and the configured recipient. |
| `/api/contact` | POST | Validates and sends a contact message. Rate limited to 5 submissions per IP per 15 minutes. Honeypot submissions receive a success-style response without sending email. |

## Project structure

```text
server.ts                 Express API and production static/SPA server
src/                      React frontend
  components/             Sections and interactive components
  data/                   Portfolio content (profile, projects, skills, etc.)
  types/                  Shared TypeScript types
public/assets/            CV PDF and portrait image
vite.config.ts            Vite and Tailwind configuration
```

## Notes

- `node_modules`, `dist`, logs, and all `.env*` files except `.env.example` are ignored by Git.
- Email keys and delivery settings live only on the server. The frontend never receives the Resend key.
- The contact form uses a hidden honeypot field. Legitimate users do not see or fill it; automated submissions are rejected silently without sending email.
- If the form returns "too many messages", wait for the rate-limit window to reset or use the direct email option.