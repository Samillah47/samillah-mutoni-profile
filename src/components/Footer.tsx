import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-50 dark:bg-[#09090B] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800/80">
          <div>
            <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {PROFILE.title}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {PROFILE.social.githubUrl ? (
              <a
                href={PROFILE.social.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#contact"
                aria-label="GitHub profile placeholder"
                title="GitHub profile URL can be configured in src/data/profile.ts"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            )}

            {PROFILE.social.linkedinUrl ? (
              <a
                href={PROFILE.social.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#contact"
                aria-label="LinkedIn profile placeholder"
                title="LinkedIn profile URL can be configured in src/data/profile.ts"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Samillah Mutoni"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <p>Designed and built with curiosity, creativity, and code.</p>
          <p className="tabular-nums">
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
