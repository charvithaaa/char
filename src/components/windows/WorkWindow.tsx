import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../../types/portfolio';

interface WorkWindowProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['all', 'ai & ml', 'full-stack'];

export function WorkWindow({ projects, onSelectProject }: WorkWindowProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visible =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[var(--color-line)] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-[var(--color-ink-soft)]">
            selected projects from github. click any card to try a live interactive preview or open the repository.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[var(--color-desk-deep)] p-1 self-start sm:self-auto shrink-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                filter === cat
                  ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium shadow-xs'
                  : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 divide-y divide-[var(--color-line)]">
        {visible.map((project, index) => (
          <div
            key={project.id}
            className="group flex flex-col gap-3 py-5 first:pt-2 sm:flex-row sm:items-start sm:gap-5"
          >
            <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums sm:pt-1.5">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left focus-visible:outline-2 focus-visible:outline-[var(--color-sage)]"
              >
                <h3
                  className="font-display text-2xl font-medium leading-snug tracking-[-0.015em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-sage)]"
                >
                  {project.title}
                </h3>
              </button>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {project.shortNote}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--color-ink-muted)]">
                <span>{project.tools.join(' · ')}</span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-paper)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-desk-deep)] whitespace-nowrap shrink-0"
              >
                try demo
              </button>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)] whitespace-nowrap shrink-0"
                >
                  <span>github</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
