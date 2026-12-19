import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import ProjectVisual from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700">
      <div>
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open ${project.title} case study`}
          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <ProjectVisual project={project} compact />
        </button>

        <div className="p-6">
          {/* Clean unboxed metadata kicker */}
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

          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.summary}
          </p>

          {/* Technology tags */}
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
              >
                {tech}
              </li>
            ))}
            {project.technologies.length > 6 && (
              <li className="px-1.5 py-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                +{project.technologies.length - 6} more
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="flex items-center justify-between gap-4 border-t border-zinc-200/80 dark:border-zinc-800/80 px-6 py-3.5">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 text-zinc-400 dark:text-zinc-600">
              <Github className="h-3.5 w-3.5" />
              <span>Repo pending</span>
            </span>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
