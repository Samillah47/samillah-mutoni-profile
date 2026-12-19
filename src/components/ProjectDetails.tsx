import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, Info, Layers, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import ProjectVisual from './ProjectVisual';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0C0C0F] text-zinc-900 dark:text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0C0C0F]/95 backdrop-blur px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              {project.programBadge && (
                <>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {project.programBadge}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>{project.categoryLabel}</span>
            </div>
            <h2
              id="case-study-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Visual Showcase */}
        <ProjectVisual project={project} />

        {/* Case Study Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {project.contextNote && (
            <div className="flex items-start gap-3 rounded-xl border border-blue-600/30 bg-blue-600/5 dark:bg-blue-500/10 p-4 text-sm text-zinc-800 dark:text-zinc-200">
              <Info className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <p>{project.contextNote}</p>
            </div>
          )}

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
              <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Problem Statement
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
              <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Proposed Solution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          {/* System Architecture */}
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                System Architecture
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.systemArchitecture}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {project.architectureNodes.map((node) => (
                <div
                  key={node.layer}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 p-3.5"
                >
                  <p className="font-mono text-[11px] text-blue-600 dark:text-blue-400">
                    {node.layer}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {node.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features & Contributions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div>
              <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Key Features
              </h3>
              <ul className="mt-3 space-y-2">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                My Contributions
              </h3>
              <ul className="mt-3 space-y-2">
                {project.myContributions.map((contribution) => (
                  <li
                    key={contribution}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0" />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies */}
          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Technologies &amp; Concepts
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Repository & Live Demo Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Github className="h-4 w-4" />
                  <span>GitHub link placeholder (set githubUrl in src/data/projects.ts)</span>
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
