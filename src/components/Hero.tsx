import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  UserRound,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import HeroTerminal from './HeroTerminal';

interface HeroProps {
  onDownloadCv: () => void;
  onPreviewCv: () => void;
}

const FEATURED_STACK_LABELS = ['Java', 'Spring Boot', 'React', 'PostgreSQL'];

export default function Hero({ onDownloadCv, onPreviewCv }: HeroProps) {
  const [photoError, setPhotoError] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const hasPhoto = Boolean(PROFILE.photoUrl && !photoError);

  const handlePlaceholderSocial = (platform: 'GitHub' | 'LinkedIn') => {
    setSocialNotice(
      `${platform} profile URL can be added in src/data/profile.ts when ready.`
    );
    window.setTimeout(() => setSocialNotice(null), 4000);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      {/* Subtle animated background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-70 dark:opacity-100"
      >
        <div className="bg-architectural-grid animate-grid-drift absolute -inset-12" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-50/40 to-zinc-50 dark:via-[#09090B]/40 dark:to-[#09090B]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Introduction, CTAs, Socials, Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              {/* Optional manually configured availability indicator (only shown when enabled) */}
              {PROFILE.availability.enabled ? (
                <div className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                  <span>{PROFILE.availability.label}</span>
                </div>
              ) : (
                <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    {PROFILE.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.specialization}</span>
                </div>
              )}

              <p className="text-base font-medium text-blue-600 dark:text-blue-400">
                {PROFILE.heroGreeting}
              </p>

              <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.08] text-balance">
                {PROFILE.fullName}
              </h1>

              <p className="mt-3 font-display text-lg sm:text-xl font-medium text-zinc-700 dark:text-zinc-300">
                {PROFILE.title}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {PROFILE.heroIntro}
              </p>

              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {PROFILE.heroSupporting}
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090B]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download My CV</span>
                </button>

                <button
                  type="button"
                  onClick={onPreviewCv}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  <span>View CV</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-4 hover:decoration-blue-600 transition-colors whitespace-nowrap shrink-0"
                >
                  Let&apos;s Connect
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-zinc-600 dark:text-zinc-400">
                {PROFILE.social.githubUrl ? (
                  <a
                    href={PROFILE.social.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderSocial('GitHub')}
                    className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </button>
                )}

                {PROFILE.social.linkedinUrl ? (
                  <a
                    href={PROFILE.social.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderSocial('LinkedIn')}
                    className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </button>
                )}

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>

              {socialNotice && (
                <p className="mt-2 text-xs text-blue-600 dark:text-blue-400">
                  {socialNotice}
                </p>
              )}
            </div>

            {/* Interactive Developer Terminal */}
            <HeroTerminal />
          </motion.div>

          {/* Right Column: Portrait Presentation & Technical Framing */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="relative h-full min-h-[420px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
              {/* Subtle technical backdrop framing */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_55%)]"
              />

              {/* Portrait Frame */}
              <div className="relative flex-1 min-h-[380px] aspect-[4/5] sm:aspect-auto rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-[#050505] overflow-hidden flex items-center justify-center">
                {hasPhoto ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt={PROFILE.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-100 dark:bg-zinc-950 p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-600/30 bg-blue-600/10 text-blue-600 dark:text-blue-400">
                      <UserRound className="h-10 w-10 stroke-[1.5]" />
                    </div>
                    <p className="mt-5 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      Portrait Photograph Placeholder
                    </p>
                  </div>
                )}

                {/* Subtle bottom architectural bar */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 pb-3.5 pt-8 text-left">
                  <p className="text-xs font-medium text-zinc-100">
                    {PROFILE.tagline}
                  </p>
                </div>
              </div>

              {/* Clean Technology Stack Strip inside Portrait Frame Footer */}
              <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-200 dark:border-zinc-800/90">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Core Stack
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                  {FEATURED_STACK_LABELS.map((tech, index) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      <span>{tech}</span>
                      {index < FEATURED_STACK_LABELS.length - 1 && (
                        <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Summary Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-zinc-200 dark:border-zinc-800/80 pt-8">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Education</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              B.Sc. Software Engineering
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              AUCA · Graduated Nov 2026
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Primary Focus</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Backend Engineering
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              APIs, Databases &amp; Architecture
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Internship</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              ACE Solutions Ltd
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              Django DRF, React &amp; AWS S3
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Based In</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Rwanda
            </p>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              Full-Stack &amp; Cloud-Ready Systems
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
