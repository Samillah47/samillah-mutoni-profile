
  **Software Engineering Graduate | Backend-Focused Full-Stack Developer**

  [Live Portfolio](https://samillah-mutoni-profile.vercel.app/) · [GitHub Repository](https://github.com/Samillah47/samillah-mutoni-profile)
</div>

# Samillah Mutoni — Portfolio

## About

Personal portfolio and contact application for **Samillah Mutoni**, a Software Engineering graduate and backend-focused full-stack developer based in Rwanda.

The application showcases my technical skills, projects, professional experience, education, and certifications.

**Live Website:** https://samillah-mutoni-profile.vercel.app/

The frontend is built with React 19, TypeScript, Vite, and Tailwind CSS. The backend uses Express 4 to provide API endpoints, CV downloads, and contact form functionality through Resend.

## Features

- Responsive personal portfolio with project case studies.
- Professional experience, education, and certifications sections.
- Skills and technology showcase.
- Contact form with server-side validation.
- Per-IP rate limiting and honeypot spam protection.
- Email delivery through Resend.
- Mailto fallback when email delivery is unavailable.
- CV download functionality.
- Dark and light theme support.
- Responsive design for desktop, tablet, and mobile.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Backend | Node.js, Express 4 |
| Email Service | Resend |
| Deployment | Vercel (Frontend), Render (Backend) |
| Package Manager | npm |

## Deployment Architecture

The application uses separate hosting services for the frontend and backend.

- **Frontend — Vercel:** Hosts the React application and serves the production build.
- **Backend — Render:** Hosts the Express server, contact API, and CV download functionality.
- **Email Delivery — Resend:** Handles contact form email notifications.

### Live Deployment

| Service | URL |
|---|---|
| Portfolio | https://samillah-mutoni-profile.vercel.app/ |
| GitHub | https://github.com/Samillah47/samillah-mutoni-profile |
| Backend | Add your deployed Render service URL after deployment |

## Getting Started

### Requirements

- Node.js 22 or newer
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Samillah47/samillah-mutoni-profile.git
   ```

2. Navigate into the project:

   ```bash
   cd samillah-mutoni-profile
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

   Use `npm ci` when `package-lock.json` is available and you need a reproducible dependency installation.

4. Configure environment variables:

   ```bash
   cp .env.example .env
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | For email delivery | Resend API key. Server-side only. |
| `CONTACT_TO_EMAIL` | For email delivery | Email address receiving contact form submissions. |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender email address. |
| `PORT` | Optional | Server port. Defaults to 3000 locally. |
| `NODE_ENV` | Production | Set to `production` for production deployment. |

**Security:** Never expose `RESEND_API_KEY` in frontend code or commit real environment variables to GitHub.

`GEMINI_API_KEY` and `APP_URL` are no longer used by this application.

## Production Build

Build the frontend:

```bash
npm run build
```

Start the production Express server locally:

```bash
NODE_ENV=production npm start
```

The Express server serves the built frontend from `dist` and provides the following endpoints:

- `/api/health`
- `/api/cv/download`
- `/api/contact/status`
- `/api/contact`

## Deployment Guide

### Frontend — Vercel

1. Sign in to [Vercel](https://vercel.com/).
2. Import the GitHub repository.
3. Select `samillah-mutoni-profile`.
4. Configure the project:

   | Setting | Value |
   |---|---|
   | Framework Preset | Vite |
   | Root Directory | `./` |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm ci` |

5. Deploy the application.

Vercel automatically rebuilds the frontend when changes are pushed to the connected GitHub repository.

### Backend — Render

1. Sign in to [Render](https://render.com/).
2. Create a new **Web Service**.
3. Connect the GitHub repository.
4. Configure:

   | Setting | Value |
   |---|---|
   | Root Directory | Project root |
   | Build Command | `npm ci` |
   | Start Command | `npm start` |
   | Health Check Path | `/api/health` |
   | Node Version | 22 |

5. Add the following environment variables in Render:

   ```text
   NODE_ENV=production
   RESEND_API_KEY=your_resend_api_key
   CONTACT_TO_EMAIL=your_email_address
   CONTACT_FROM_EMAIL=your_verified_sender_address
   ```

   Leave `PORT` unset because Render provides it automatically.

6. Deploy the backend.

**Important:** When the frontend and backend are hosted separately, configure the frontend API requests to use the deployed Render backend URL. Ensure the backend allows requests from the Vercel portfolio domain through appropriate CORS configuration. Keep all private API keys on the backend.

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/health` | GET | Backend health check. |
| `/api/cv/download` | GET | Downloads the CV PDF. |
| `/api/contact/status` | GET | Checks contact email configuration. |
| `/api/contact` | POST | Validates and sends contact messages. |

The contact endpoint applies a limit of five submissions per IP address every 15 minutes and includes honeypot protection.

## Project Structure

```text
samillah-mutoni-profile/
├── public/
│   └── assets/
│       ├── CV PDF
│       └── Profile image
├── src/
│   ├── components/
│   ├── data/
│   └── types/
├── server.ts
├── vite.config.ts
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

## Security Considerations

- Environment variables are excluded from Git.
- Resend API keys remain server-side.
- Contact submissions are validated on the backend.
- Rate limiting helps prevent automated spam.
- Honeypot protection filters automated submissions.
- Production sender domains should be verified through Resend.

## Contact

**Samillah Mutoni**

Software Engineering Graduate | Backend-Focused Full-Stack Developer

- Portfolio: https://samillah-mutoni-profile.vercel.app/
- GitHub: https://github.com/Samillah47
- Email: samillah.mutoni9@gmail.com

---

*Built with passion for software engineering, continuous learning, and creating solutions that make a difference.*
