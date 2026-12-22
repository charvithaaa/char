import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

interface ScrapNote {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
}

const DEFAULT_SCRAPS: ScrapNote[] = [
  {
    id: 'scrap-1',
    title: 'on making cozy software',
    body: 'Not every screen needs to feel like a dashboard. A little paper texture, honest spacing, and objects you can actually move around turn a webpage into a place.',
    updatedAt: 'today',
  },
  {
    id: 'scrap-2',
    title: 'color study notes',
    body: 'Warm plaster walls, sage green folders, oak floors, and one small crimson telephone. Quiet canvases make a single rich accent feel deliberate.',
    updatedAt: 'yesterday',
  },
];

export function FieldnotesPreview() {
  const [notes, setNotes] = useLocalStorage<ScrapNote[]>('charvitha_fieldnotes_v1', DEFAULT_SCRAPS);
  const [activeId, setActiveId] = useState<string>(notes[0]?.id ?? '');

  const active = notes.find((n) => n.id === activeId) ?? notes[0];

  const handleAdd = () => {
    const next: ScrapNote = {
      id: `scrap-${Date.now()}`,
      title: 'untitled note',
      body: '',
      updatedAt: 'just now',
    };
    setNotes([next, ...notes]);
    setActiveId(next.id);
  };

  const handleUpdate = (field: 'title' | 'body', value: string) => {
    if (!active) return;
    setNotes(
      notes.map((n) =>
        n.id === active.id ? { ...n, [field]: value, updatedAt: 'just now' } : n
      )
    );
  };

  const handleDelete = (id: string) => {
    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);
    if (activeId === id) {
      setActiveId(remaining[0]?.id ?? '');
    }
  };

  const wordCount = active?.body.trim()
    ? active.body.trim().split(/\s+/).length
    : 0;

  return (
    <div className="grid min-h-[280px] overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)] sm:grid-cols-[190px_1fr]">
      <div className="flex flex-col border-b border-[var(--color-line)] bg-[var(--color-paper-muted)] sm:border-b-0 sm:border-r">
        <div className="flex items-center justify-between border-b border-[var(--color-line)] px-3 py-2.5">
          <span className="text-xs font-medium text-[var(--color-ink-soft)]">entries</span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label="add note"
            className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--color-ink-soft)] hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-ink)]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="flex flex-col divide-y divide-[var(--color-line)]/60">
          {notes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setActiveId(n.id)}
              className={`px-3 py-2.5 text-left transition-colors ${
                active?.id === n.id
                  ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium'
                  : 'text-[var(--color-ink-soft)] hover:bg-[var(--color-desk-deep)]/60'
              }`}
            >
              <p className="truncate text-xs">{n.title || 'untitled note'}</p>
              <p className="text-[11px] text-[var(--color-ink-muted)]">{n.updatedAt}</p>
            </button>
          ))}
        </div>
      </div>

      {active ? (
        <div className="flex flex-col p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--color-line)]/70 pb-2">
            <input
              type="text"
              value={active.title}
              onChange={(e) => handleUpdate('title', e.target.value)}
              placeholder="note title"
              className="w-full bg-transparent font-display text-lg text-[var(--color-ink)] focus:outline-none"
            />
            {notes.length > 1 && (
              <button
                type="button"
                onClick={() => handleDelete(active.id)}
                aria-label="delete note"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--color-ink-muted)] hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-crimson)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <textarea
            value={active.body}
            onChange={(e) => handleUpdate('body', e.target.value)}
            placeholder="start writing a thought..."
            className="mt-3 flex-1 resize-none bg-transparent text-sm leading-relaxed text-[var(--color-ink-soft)] focus:outline-none"
            rows={7}
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
            <span>saved in this browser</span>
            <span className="font-mono tabular-nums">{wordCount} words</span>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center p-6 text-xs text-[var(--color-ink-muted)]">
          click + to start a new note
        </div>
      )}
    </div>
  );
}
