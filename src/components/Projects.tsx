import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react';
import { CORE_PROJECTS, MORE_PROJECTS } from '../data/projects';
import { ProjectFilterCategory, ProjectItem } from '../types/portfolio';
import ProjectCard from './ProjectCard';

interface ProjectsProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: ProjectFilterCategory[] = [
  'All Projects',
  'Full-Stack',
  'Backend',
  'AI & Innovation',
  'DevOps',
  'Academic',
];

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All Projects');
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  const allProjects = useMemo(() => [...CORE_PROJECTS, ...MORE_PROJECTS], []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') {
      return CORE_PROJECTS;
    }
    return allProjects.filter((project) =>
      project.filterCategories.includes(activeFilter)
    );
  }, [activeFilter, allProjects]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.galleryGroup === 'Featured Projects'),
    [filteredProjects]
  );

  const otherProjects = useMemo(
    () => filteredProjects.filter((p) => p.galleryGroup !== 'Featured Projects'),
    [filteredProjects]
  );

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Selected Engineering Work
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
              Things I&apos;ve Built
            </h2>
            <p className="mt-3 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
              From academic projects and practical experiments to innovation initiatives,
              here are some of the solutions I&apos;ve worked on.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/70 p-1"
          >
            {FILTER_OPTIONS.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeFilter === category}
                onClick={() => setActiveFilter(category)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === category
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Organized Project Gallery */}
        {activeFilter === 'All Projects' ? (
          <div className="mt-10 space-y-12">
            {/* Featured Projects */}
            {featuredProjects.length > 0 && (
              <div>
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                  <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    Featured Projects
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    {featuredProjects.length} case studies
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onSelect={onSelectProject}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Hackathon, Academic, & DevOps Projects */}
            {otherProjects.length > 0 && (
              <div>
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                  <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    Hackathon, Academic &amp; DevOps Projects
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    {otherProjects.length} projects
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {otherProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onSelect={onSelectProject}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}

        {/* Expandable More Projects & Experiments */}
        <div className="mt-12 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40">
          <button
            type="button"
            onClick={() => setShowMoreProjects((prev) => !prev)}
            aria-expanded={showMoreProjects}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900/70 transition-colors rounded-xl"
          >
            <div className="flex items-center gap-3">
              <FolderGit2 className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
              <div>
                <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  More Projects &amp; Experiments
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Additional university coursework, bootcamp builds, and independent experiments
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 shrink-0">
              <span>{showMoreProjects ? 'Collapse' : 'Expand'}</span>
              {showMoreProjects ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </span>
          </button>

          {showMoreProjects && (
            <div className="border-t border-zinc-200 dark:border-zinc-800 px-6 py-6">
              {MORE_PROJECTS.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {MORE_PROJECTS.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onSelect={onSelectProject}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950/60 p-6 text-center">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    No more projects have been added yet.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
