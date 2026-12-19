import { ArrowUpRight, Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';

interface ExperienceProps {
  onOpenProjectById: (projectId: string) => void;
}

export default function Experience({ onOpenProjectById }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Experience &amp; Professional Development
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
            My Journey
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Industry internship experience, intensive backend training, and innovation
            programs that shaped my engineering approach.
          </p>
        </div>

        <div className="mt-12 relative space-y-8">
          {/* Subtle vertical timeline rule on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-6 bottom-6 w-px bg-zinc-200 dark:bg-zinc-800"
          />

          {EXPERIENCES.map((item, idx) => (
            <div key={item.id} className="relative md:pl-16">
              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className="hidden md:flex absolute left-2 top-6 h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400"
              >
                0{idx + 1}
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-blue-600 dark:text-blue-400">
                        {item.type}
                      </span>
                      {item.location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                      {item.organization}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {item.role}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 shrink-0">
                    <Briefcase className="h-4 w-4" />
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                  {item.technologies && (
                    <ul className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.relatedProjectId && item.relatedProjectLabel && (
                    <button
                      type="button"
                      onClick={() => onOpenProjectById(item.relatedProjectId!)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer"
                    >
                      <span>{item.relatedProjectLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
