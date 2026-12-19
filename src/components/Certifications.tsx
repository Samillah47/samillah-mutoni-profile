import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Credentials &amp; Training
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
            Certifications
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Formal coursework and technical credentials across backend web engineering,
            networking, operating systems, and applied AI.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5 flex flex-col justify-between transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      {cert.issuer}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">{cert.date}</span>
                  </div>
                  <Award className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {cert.title}
                </h3>

                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-zinc-500 dark:text-zinc-500">
                    Credential link available on request
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
