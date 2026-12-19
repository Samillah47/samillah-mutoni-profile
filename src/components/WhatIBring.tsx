import { STRENGTHS } from '../data/experience';

export default function WhatIBring() {
  return (
    <section className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Engineering Mindset
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
            What I Bring to the Team
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Technical rigor paired with dependable collaboration and steady curiosity.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STRENGTHS.map((strength, idx) => (
            <div
              key={strength.id}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6"
            >
              <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {strength.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {strength.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
