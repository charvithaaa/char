import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { ProjectItem, RoomLighting } from '../../types/portfolio';
import { EmotionCopingDemo } from '../previews/EmotionCopingDemo';
import { AgentArenaCanvas } from '../previews/AgentArenaCanvas';
import { InterviewPrepPreview } from '../previews/InterviewPrepPreview';
import { BrushstrokesCanvas } from '../previews/BrushstrokesCanvas';
import { TinyBloomsCanvas } from '../previews/TinyBloomsCanvas';
import { QuietRadioPlayer } from '../previews/QuietRadioPlayer';
import { FieldnotesPreview } from '../previews/FieldnotesPreview';
import { ASSETS } from '../../data/defaultPortfolio';

interface ProjectPreviewWindowProps {
  project: ProjectItem;
  onBackToWork: () => void;
  onOpenRoom: (lighting?: RoomLighting) => void;
}

export function ProjectPreviewWindow({
  project,
  onBackToWork,
  onOpenRoom,
}: ProjectPreviewWindowProps) {
  return (
    <div className="p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToWork}
          className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>back to projects</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
          <span className="tabular-nums">{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.role}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
        </div>
      </div>

      {project.previewKind === 'aeacs-rl' && <EmotionCopingDemo />}
      {project.previewKind === 'agent-arena' && <AgentArenaCanvas />}
      {project.previewKind === 'interview-prep' && <InterviewPrepPreview />}
      {project.previewKind === 'brushstrokes' && <BrushstrokesCanvas />}
      {project.previewKind === 'blooms' && <TinyBloomsCanvas />}
      {project.previewKind === 'radio' && <QuietRadioPlayer />}
      {project.previewKind === 'fieldnotes' && <FieldnotesPreview />}
      {project.previewKind === 'room-study' && (
        <div className="relative overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-desk-deep)]">
          <img
            src={ASSETS.roomScene}
            alt="Hand-painted sunlit studio room interior"
            referrerPolicy="no-referrer"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] bg-[var(--color-paper-muted)] px-4 py-3">
            <span className="text-xs text-[var(--color-ink-soft)]">
              explore the full interactive room with morning, golden hour, and evening light.
            </span>
            <button
              type="button"
              onClick={() => onOpenRoom('golden')}
              className="rounded-lg bg-[var(--color-ink)] px-3 py-1.5 text-xs font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-sage)] whitespace-nowrap shrink-0"
            >
              step into my room
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--color-line)] pt-5 sm:grid-cols-[1fr_200px]">
        <div>
          <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-[var(--color-ink)]">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-[1.7] text-[var(--color-ink-soft)]">
            {project.description}
          </p>
          {project.highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-[13px] text-[var(--color-ink-soft)]">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-[var(--color-ink-muted)]">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-4 text-xs">
          <div>
            <p className="font-medium text-[var(--color-ink)]">tech stack</p>
            <p className="mt-1 leading-relaxed text-[var(--color-ink-soft)]">
              {project.tools.join(' · ')}
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-ink)] px-3 py-2 text-xs font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-sage)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>view on github</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-desk-deep)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>open live link</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
