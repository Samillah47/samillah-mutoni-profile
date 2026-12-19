import { Download, Eye, GraduationCap, Layers, MapPin, School } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface AboutProps {
  onDownloadCv: () => void;
  onPreviewCv: () => void;
}

export default function About({ onDownloadCv, onPreviewCv }: AboutProps) {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Biography Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Background
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
              {PROFILE.aboutHeading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-2xl">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </button>

              <button
                type="button"
                onClick={onPreviewCv}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Eye className="h-4 w-4" />
                <span>View CV</span>
              </button>
            </div>
          </div>

          {/* Professional Information Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Profile Summary
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Key academic background and engineering specialization.
              </p>

              <dl className="mt-6 divide-y divide-zinc-200 dark:divide-zinc-800">
                <div className="py-4 first:pt-0 flex items-start gap-3.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Education
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {PROFILE.educationSummary}
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <School className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      University
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {PROFILE.universitySummary}
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {PROFILE.location}
                    </dd>
                  </div>
                </div>

                <div className="py-4 last:pb-0 flex items-start gap-3.5">
                  <Layers className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Focus
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {PROFILE.focusSummary}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
