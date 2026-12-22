import { useState } from 'react';
import { RotateCcw, Plus, Trash2 } from 'lucide-react';
import { ProfileData, ProjectCategory, ProjectItem } from '../../types/portfolio';

interface CustomizeWindowProps {
  profile: ProfileData;
  projects: ProjectItem[];
  onUpdateProfile: (profile: ProfileData) => void;
  onUpdateProjects: (projects: ProjectItem[]) => void;
  onResetAll: () => void;
}

export function CustomizeWindow({
  profile,
  projects,
  onUpdateProfile,
  onUpdateProjects,
  onResetAll,
}: CustomizeWindowProps) {
  const [tab, setTab] = useState<'profile' | 'projects'>('profile');
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<ProjectCategory, 'all'>>('ai & ml');
  const [newLink, setNewLink] = useState('');

  const updateField = <K extends keyof ProfileData>(key: K, val: ProfileData[K]) => {
    onUpdateProfile({ ...profile, [key]: val });
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: newTitle.trim(),
      shortNote: newNote.trim() || 'a new project added to the folder.',
      description:
        newNote.trim() ||
        'Add a longer description or link your GitHub repository to share more context.',
      category: newCategory,
      year: String(new Date().getFullYear()),
      role: 'creator',
      tools: ['Python', 'React', 'TypeScript'],
      previewKind: 'fieldnotes',
      accentHex: '#4a6b53',
      repoUrl: newLink.trim() || undefined,
      highlights: [],
    };
    onUpdateProjects([item, ...projects]);
    setNewTitle('');
    setNewNote('');
    setNewLink('');
  };

  const handleRemoveProject = (id: string) => {
    onUpdateProjects(projects.filter((p) => p.id !== id));
  };

  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-line)] pb-4">
        <div className="flex items-center gap-1 rounded-lg bg-[var(--color-desk-deep)] p-1">
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`rounded-md px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
              tab === 'profile'
                ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium shadow-xs'
                : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
            }`}
          >
            your details
          </button>
          <button
            type="button"
            onClick={() => setTab('projects')}
            className={`rounded-md px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
              tab === 'projects'
                ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium shadow-xs'
                : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
            }`}
          >
            projects ({projects.length})
          </button>
        </div>

        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-crimson)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>reset defaults</span>
        </button>
      </div>

      {tab === 'profile' ? (
        <div className="mt-5 space-y-4">
          <p className="text-xs text-[var(--color-ink-soft)]">
            edits update the desktop right away and stay saved in this browser.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
              <span>wordmark / first name</span>
              <input
                type="text"
                value={profile.firstName}
                onChange={(e) => updateField('firstName', e.target.value)}
                className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
              <span>full name</span>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
            <span>tagline</span>
            <input
              type="text"
              value={profile.tagline}
              onChange={(e) => updateField('tagline', e.target.value)}
              className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
            <span>welcome statement</span>
            <input
              type="text"
              value={profile.statement}
              onChange={(e) => updateField('statement', e.target.value)}
              className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
              <span>email</span>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
              <span>phone</span>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
              <span>github url</span>
              <input
                type="url"
                value={profile.githubUrl}
                onChange={(e) => updateField('githubUrl', e.target.value)}
                className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-xs text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[var(--color-ink-soft)]">
              <span>linkedin url</span>
              <input
                type="url"
                value={profile.linkedinUrl}
                onChange={(e) => updateField('linkedinUrl', e.target.value)}
                className="rounded-lg border border-[var(--color-line)] bg-[#faf7f0] px-3 py-2 text-xs text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
            </label>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          <form onSubmit={handleAddProject} className="space-y-3 rounded-xl border border-[var(--color-line)] bg-[#faf7f0] p-4">
            <p className="text-xs font-medium text-[var(--color-ink)]">add a project to your folder</p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_140px]">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="project name"
                required
                className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as Exclude<ProjectCategory, 'all'>)}
                className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-2.5 py-2 text-xs text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              >
                <option value="ai & ml">ai &amp; ml</option>
                <option value="full-stack">full-stack</option>
                <option value="experiments">experiments</option>
              </select>
            </div>
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="short one-line description"
              className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
            />
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <input
                type="url"
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
                placeholder="github or live url (optional)"
                className="flex-1 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-2 text-xs text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--color-ink)] px-3.5 py-2 text-xs font-medium text-[var(--color-paper)] hover:bg-[var(--color-sage)] whitespace-nowrap shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>add project</span>
              </button>
            </div>
          </form>

          <div className="divide-y divide-[var(--color-line)]/70">
            {projects.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--color-ink)]">{p.title}</p>
                  <p className="truncate text-xs text-[var(--color-ink-muted)]">
                    {p.year} · {p.category} · {p.shortNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveProject(p.id)}
                  aria-label={`remove ${p.title}`}
                  className="shrink-0 rounded-md p-1.5 text-[var(--color-ink-muted)] hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-crimson)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
