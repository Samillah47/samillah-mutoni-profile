import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/experience';

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Academic Foundation
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
            Education
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                      Graduated: {edu.graduated}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {edu.location}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-blue-600 dark:text-blue-400 shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                </div>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Relevant Coursework
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <li
                          key={course}
                          className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
