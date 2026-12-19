import { useState } from 'react';
import {
  BarChart3,
  Code2,
  Container,
  Database,
  Network,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const CATEGORY_ICONS: Record<string, typeof Server> = {
  backend: Server,
  frontend: Code2,
  databases: Database,
  devops: Container,
  networking: Network,
  tools: Wrench,
  analytics: BarChart3,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
              Skills &amp; Engineering Stack
            </h2>
            <p className="mt-3 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
              A backend-first full-stack toolkit spanning API development, relational databases,
              containerized infrastructure, networking, and analytics.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              All Areas
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {cat.title.replace(' and Infrastructure', '').replace(' Development', '')}
              </button>
            ))}
          </div>
        </div>

        {/* End-to-End Architecture Flow Visualization */}
        <div className="mt-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              End-to-End System Architecture Focus
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              How my core layers connect in production applications
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200/80 dark:border-zinc-800/80 p-3.5">
              <p className="font-mono text-[11px] text-blue-600 dark:text-blue-400">01 · Interface</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                React &amp; TypeScript
              </p>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Responsive UIs, Tailwind CSS, Zustand &amp; TanStack Query.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200/80 dark:border-zinc-800/80 p-3.5">
              <p className="font-mono text-[11px] text-blue-600 dark:text-blue-400">02 · Application API</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Spring Boot &amp; Django DRF
              </p>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                RESTful services, JWT auth, Swagger/OpenAPI contracts.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200/80 dark:border-zinc-800/80 p-3.5">
              <p className="font-mono text-[11px] text-blue-600 dark:text-blue-400">03 · Persistence</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                PostgreSQL, Redis &amp; S3
              </p>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Relational modeling, caching, and object storage.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200/80 dark:border-zinc-800/80 p-3.5">
              <p className="font-mono text-[11px] text-blue-600 dark:text-blue-400">04 · Infrastructure</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Docker, Traefik &amp; Linux
              </p>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Containerized hosting, Nginx, HTTPS routing &amp; networking.
              </p>
            </div>
          </div>
        </div>

        {/* Categorized Skill Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Server;
            return (
              <div
                key={category.id}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col justify-between transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                        {category.subtitle}
                      </p>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-blue-600 dark:text-blue-400 shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
