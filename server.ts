import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { rateLimit } from 'express-rate-limit';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim() || '';
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL?.trim() || '';
const CONTACT_FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

const RESEND_API_URL = 'https://api.resend.com/emails';

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

function isResendConfigured(): boolean {
  return /^re_[A-Za-z0-9_-]{10,}$/.test(RESEND_API_KEY) && isValidEmail(CONTACT_TO_EMAIL);
}

function hasHoneypotValue(body: ContactPayload): boolean {
  if (typeof body.website === 'string') {
    return body.website.trim().length > 0;
  }
  return body.website !== undefined && body.website !== null;
}

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: (req) => hasHoneypotValue((req.body || {}) as ContactPayload),
  handler: (_req, res) => {
    res.status(429).json({
      ok: false,
      message: 'Too many messages. Please try again in a few minutes.',
    });
  },
});

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', isProduction ? 1 : false);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/cv/download', (_req, res) => {
    const publicPdf = path.resolve(
      __dirname,
      'public/assets/aistudio/Samillah_MUTONI_s_CV_6acb654d.pdf'
    );
    const distPdf = path.resolve(
      __dirname,
      'dist/assets/aistudio/Samillah_MUTONI_s_CV_6acb654d.pdf'
    );
    const targetPdf = fs.existsSync(publicPdf) ? publicPdf : distPdf;
    if (!fs.existsSync(targetPdf)) {
      res.status(404).json({ ok: false, message: 'CV PDF not found.' });
      return;
    }
    res.download(targetPdf, 'Samillah_Mutoni_CV.pdf');
  });

  app.get('/api/contact/status', (_req, res) => {
    const configured = isResendConfigured();
    res.json({
      configured,
      provider: configured ? 'resend' : null,
      recipient: CONTACT_TO_EMAIL || null,
    });
  });

  app.post('/api/contact', contactLimiter, async (req, res) => {
    const body = (req.body || {}) as ContactPayload;

    if (hasHoneypotValue(body)) {
      res.status(200).json({ ok: true, message: 'Your message has been sent successfully.' });
      return;
    }

    const fullName = sanitizeField(body.fullName, 120);
    const email = sanitizeField(body.email, 160);
    const subject = sanitizeField(body.subject, 180);
    const message = sanitizeField(body.message, 4000);

    const errors: Record<string, string> = {};
    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!email || !isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3) {
      errors.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (message.length < 10) {
      errors.message = 'Please include a message of at least 10 characters.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted fields.',
        errors,
      });
      return;
    }

    if (!isResendConfigured()) {
      res.status(503).json({
        ok: false,
        message: 'We cannot deliver messages through the form right now. Please use the direct email option below.',
      });
      return;
    }

    try {
      const response = await fetch(RESEND_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${fullName}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!response.ok) {
        console.error('Resend API error:', response.status);
        res.status(502).json({
          ok: false,
          message: 'We could not send your message right now. Please try again or use the direct email option.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        configured: true,
        message: 'Your message has been sent successfully. Thank you for reaching out.',
      });
    } catch (err) {
      console.error('Contact relay failure:', err instanceof Error ? err.message : err);
      res.status(502).json({
        ok: false,
        message: 'We could not reach the email service right now. Please use the direct email option.',
      });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, message: 'Not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (path.extname(req.path)) {
        res.status(404).end();
        return;
      }
      const indexFile = path.join(distPath, 'index.html');
      if (!fs.existsSync(indexFile)) {
        res.status(404).send('Build output not found. Run npm run build first.');
        return;
      }
      res.sendFile(indexFile);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();