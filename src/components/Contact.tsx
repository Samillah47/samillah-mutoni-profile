import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [relayConfigured, setRelayConfigured] = useState(false);
  const [contactEmail, setContactEmail] = useState(PROFILE.email);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/contact/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.configured === 'boolean') {
          setRelayConfigured(data.configured);
        }
        if (active && data && typeof data.recipient === 'string' && data.recipient) {
          setContactEmail(data.recipient);
        }
      })
      .catch(() => {
        if (active) setRelayConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please include a message of at least 10 characters.';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = form.subject.trim() || 'Portfolio Inquiry';
    const body = `From: ${form.fullName.trim()} (${form.email.trim()})\n\n${form.message.trim()}`;
    return `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const launchEmailClient = () => {
    const mailtoHref = buildMailtoHref();
    const link = document.createElement('a');
    link.href = mailtoHref;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    const clientErrors = validate();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      return;
    }

    if (!relayConfigured) {
      launchEmailClient();
      setStatusMessage({
        type: 'success',
        text: `Opening your email client to send your message to ${contactEmail}.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setStatusMessage({
          type: 'success',
          text: data.message || 'Your message has been sent successfully.',
        });
        setForm({ fullName: '', email: '', subject: '', message: '', website: '' });
        setErrors({});
      } else if (response.status === 429) {
        setStatusMessage({
          type: 'error',
          text: data.message || 'Too many messages. Please try again in a few minutes.',
        });
      } else if (response.status === 400 && data.errors) {
        setErrors(data.errors);
        setStatusMessage({
          type: 'error',
          text: data.message || 'Please check the form fields.',
        });
      } else {
        launchEmailClient();
        setStatusMessage({
          type: 'success',
          text: `Opening your email client to send your message to ${contactEmail}.`,
        });
      }
    } catch {
      launchEmailClient();
      setStatusMessage({
        type: 'success',
        text: `Opening your email client to send your message to ${contactEmail}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Get in Touch
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
              Have a project in mind? Let&apos;s build something meaningful.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              I&apos;m always interested in connecting with people, exploring opportunities,
              collaborating on meaningful projects, and contributing to innovative software
              solutions.
            </p>

            <div className="mt-8 space-y-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                <Github className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    GitHub
                  </p>
                  <a
                    href={PROFILE.social.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline break-all"
                  >
                    github.com/Samillah47
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                <Linkedin className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.social.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline break-all"
                  >
                    linkedin.com/in/samillah-mutoni-786523315
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Software Engineering Opportunity / Collaboration"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                      statusMessage.type === 'success'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Directly</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
