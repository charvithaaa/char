import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, RotateCcw } from 'lucide-react';

type Topic = 'all' | 'ai / ml' | 'dsa' | 'full-stack';

interface Card {
  id: string;
  topic: Exclude<Topic, 'all'>;
  question: string;
  answer: string;
}

const CARDS: Card[] = [
  {
    id: 'q1',
    topic: 'ai / ml',
    question: 'What is the trade-off between exploration and exploitation in Q-learning?',
    answer:
      'Exploration tries unfamiliar actions to discover potentially higher rewards, while exploitation selects the currently highest-Q action. Strategies like epsilon-greedy balance both so the agent improves without getting stuck early.',
  },
  {
    id: 'q2',
    topic: 'dsa',
    question: 'Why does A* search typically visit fewer nodes than BFS on a grid?',
    answer:
      'BFS expands uniformly in all directions by depth. A* adds an admissible heuristic estimate h(n) (like Manhattan distance) to path cost g(n), guiding expansion toward the goal while keeping shortest-path optimality.',
  },
  {
    id: 'q3',
    topic: 'ai / ml',
    question: 'How do precision and recall differ when evaluating a classifier?',
    answer:
      'Precision measures how many predicted positives were actually positive (low false positives). Recall measures how many actual positives were successfully caught (low false negatives).',
  },
  {
    id: 'q4',
    topic: 'full-stack',
    question: 'When would you use WebSockets (like Socket.IO) instead of REST polling?',
    answer:
      'Use WebSockets for low-latency, bidirectional real-time updates — like live multiplayer agent races or collaborative boards — where the server pushes state deltas instantly instead of clients repeatedly requesting snapshots.',
  },
  {
    id: 'q5',
    topic: 'dsa',
    question: 'What distinguishes DFS from BFS in worst-case path quality?',
    answer:
      'DFS dives deep along a single branch using a stack and does not guarantee the shortest path in unweighted graphs. BFS uses a queue and always finds the minimum-edge shortest path.',
  },
];

const TOPICS: Topic[] = ['all', 'ai / ml', 'dsa', 'full-stack'];

export function InterviewPrepPreview() {
  const [topic, setTopic] = useState<Topic>('all');
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [readyIds, setReadyIds] = useState<string[]>([]);

  const deck = topic === 'all' ? CARDS : CARDS.filter((c) => c.topic === topic);
  const safeIndex = index % Math.max(1, deck.length);
  const card = deck[safeIndex];

  const handleTopic = (next: Topic) => {
    setTopic(next);
    setIndex(0);
    setRevealed(false);
  };

  const handleStep = (delta: number) => {
    setIndex((prev) => (prev + delta + deck.length) % deck.length);
    setRevealed(false);
  };

  const toggleReady = () => {
    if (!card) return;
    setReadyIds((prev) =>
      prev.includes(card.id) ? prev.filter((id) => id !== card.id) : [...prev, card.id]
    );
  };

  return (
    <div className="space-y-4 rounded-xl border border-[var(--color-line)] bg-[#f6f1e6] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-[var(--color-desk-deep)] p-0.5">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleTopic(t)}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                topic === t
                  ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium shadow-xs'
                  : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <span className="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
          {readyIds.length} / {CARDS.length} ready
        </span>
      </div>

      {card && (
        <div className="flex min-h-[210px] flex-col justify-between rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)] p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
              <span>{card.topic}</span>
              <span className="font-mono tabular-nums">
                {safeIndex + 1} / {deck.length}
              </span>
            </div>

            <h4 className="mt-3 font-display text-xl font-medium leading-snug text-[var(--color-ink)]">
              {card.question}
            </h4>

            {revealed ? (
              <p className="mt-4 border-t border-[var(--color-line)]/80 pt-3.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {card.answer}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-paper-muted)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-desk-deep)]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>reveal answer</span>
              </button>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)]/60 pt-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="previous card"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-line)] text-[var(--color-ink-soft)] hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-ink)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="next card"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-line)] text-[var(--color-ink-soft)] hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-ink)]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {revealed && (
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>hide</span>
                </button>
              )}
              <button
                type="button"
                onClick={toggleReady}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  readyIds.includes(card.id)
                    ? 'bg-[var(--color-sage)] text-[var(--color-paper)]'
                    : 'border border-[var(--color-line)] bg-[var(--color-paper-muted)] text-[var(--color-ink)] hover:bg-[var(--color-sage-soft)]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                <span>{readyIds.includes(card.id) ? 'marked ready' : 'mark ready'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
