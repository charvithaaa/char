import { useMemo, useState } from 'react';
import { RotateCcw, ThumbsDown, ThumbsUp } from 'lucide-react';

type EmotionKey = 'stressed' | 'anxious' | 'tired' | 'sad' | 'calm';

interface Strategy {
  id: string;
  label: string;
  action: string;
}

const STRATEGIES: Strategy[] = [
  {
    id: 'box-breathing',
    label: '4-4-4-4 box breathing',
    action: 'Inhale 4s, hold 4s, exhale 4s, hold 4s for three gentle cycles.',
  },
  {
    id: 'micro-break',
    label: '5-minute desk reset',
    action: 'Step away from the screen, stretch your shoulders, and sip water.',
  },
  {
    id: 'brain-dump',
    label: 'two-minute thought dump',
    action: 'Write every open task onto paper and circle just one small next step.',
  },
  {
    id: 'grounding',
    label: '5-4-3-2-1 grounding',
    action: 'Name five things you see, four you can touch, and three sounds nearby.',
  },
  {
    id: 'gentle-walk',
    label: 'short walk or daylight break',
    action: 'Look out a window or take a slow ten-minute walk without headphones.',
  },
];

const INITIAL_Q: Record<EmotionKey, Record<string, number>> = {
  stressed: { 'box-breathing': 0.8, 'micro-break': 0.55, 'brain-dump': 0.92, grounding: 0.4, 'gentle-walk': 0.65 },
  anxious: { 'box-breathing': 0.95, 'micro-break': 0.35, 'brain-dump': 0.5, grounding: 0.88, 'gentle-walk': 0.45 },
  tired: { 'box-breathing': 0.4, 'micro-break': 0.91, 'brain-dump': 0.25, grounding: 0.3, 'gentle-walk': 0.78 },
  sad: { 'box-breathing': 0.45, 'micro-break': 0.4, 'brain-dump': 0.68, grounding: 0.5, 'gentle-walk': 0.86 },
  calm: { 'box-breathing': 0.5, 'micro-break': 0.6, 'brain-dump': 0.45, grounding: 0.35, 'gentle-walk': 0.75 },
};

const KEYWORDS: Record<EmotionKey, string[]> = {
  stressed: ['deadline', 'overwhelmed', 'busy', 'stress', 'stressed', 'pressure', 'exam', 'too much', 'rush'],
  anxious: ['anxious', 'worried', 'nervous', 'panic', 'uncertain', 'scared', 'fear', 'overthinking'],
  tired: ['tired', 'exhausted', 'sleepy', 'drained', 'burnout', 'burnt', 'fatigued', 'low energy'],
  sad: ['sad', 'down', 'lonely', 'upset', 'discouraged', 'miss', 'heavy', 'blue'],
  calm: ['good', 'calm', 'okay', 'fine', 'peaceful', 'happy', 'focused', 'relaxed', 'great'],
};

const SAMPLE_PROMPTS = [
  'I have an exam deadline tomorrow and feel overwhelmed',
  'Feeling anxious and overthinking my interview',
  'Really drained and tired after debugging all evening',
  'Feeling calm and focused today',
];

function detectEmotion(text: string): { dominant: EmotionKey; scores: Record<EmotionKey, number> } {
  const lower = text.toLowerCase();
  const raw: Record<EmotionKey, number> = {
    stressed: 0.12,
    anxious: 0.1,
    tired: 0.1,
    sad: 0.08,
    calm: 0.18,
  };

  (Object.keys(KEYWORDS) as EmotionKey[]).forEach((emotion) => {
    KEYWORDS[emotion].forEach((word) => {
      if (lower.includes(word)) {
        raw[emotion] += 0.65;
      }
    });
  });

  const total = Object.values(raw).reduce((sum, n) => sum + n, 0) || 1;
  const scores: Record<EmotionKey, number> = {
    stressed: raw.stressed / total,
    anxious: raw.anxious / total,
    tired: raw.tired / total,
    sad: raw.sad / total,
    calm: raw.calm / total,
  };

  const dominant = (Object.keys(scores) as EmotionKey[]).sort((a, b) => scores[b] - scores[a])[0];
  return { dominant, scores };
}

export function EmotionCopingDemo() {
  const [input, setInput] = useState(SAMPLE_PROMPTS[0]);
  const [qTable, setQTable] = useState<Record<EmotionKey, Record<string, number>>>(() =>
    JSON.parse(JSON.stringify(INITIAL_Q))
  );
  const [feedbackCount, setFeedbackCount] = useState(0);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  const analysis = useMemo(() => detectEmotion(input), [input]);
  const stateValues = qTable[analysis.dominant];

  const ranked = useMemo(
    () =>
      [...STRATEGIES].sort((a, b) => (stateValues[b.id] ?? 0) - (stateValues[a.id] ?? 0)),
    [stateValues]
  );

  const recommended = ranked[0];

  const applyReward = (strategyId: string, reward: number) => {
    const alpha = 0.28;
    const oldQ = qTable[analysis.dominant][strategyId] ?? 0.5;
    const nextQ = Math.max(0, Math.min(1.5, oldQ + alpha * (reward - oldQ)));
    setQTable((prev) => ({
      ...prev,
      [analysis.dominant]: {
        ...prev[analysis.dominant],
        [strategyId]: nextQ,
      },
    }));
    setFeedbackCount((c) => c + 1);
    setLastUpdate(
      `Q(${analysis.dominant}, ${strategyId}): ${oldQ.toFixed(2)} → ${nextQ.toFixed(2)}`
    );
  };

  const handleReset = () => {
    setQTable(JSON.parse(JSON.stringify(INITIAL_Q)));
    setFeedbackCount(0);
    setLastUpdate('');
  };

  return (
    <div className="space-y-4 rounded-xl border border-[var(--color-line)] bg-[#f6f1e6] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--color-ink-soft)]">
          interactive simulation of the NLP + Q-learning policy loop
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
        >
          <RotateCcw className="h-3 w-3" />
          <span>reset q-table</span>
        </button>
      </div>

      <div className="space-y-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type how you're feeling..."
          aria-label="check-in text"
          className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-sage)] focus:outline-none"
        />
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_PROMPTS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setInput(sample)}
              className="rounded-md border border-[var(--color-line)] bg-[var(--color-paper)]/70 px-2 py-1 text-[11px] text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-ink)]"
            >
              {sample.slice(0, 28)}…
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
        {/* Detected emotion distribution */}
        <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] p-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[var(--color-ink-muted)]">detected state</span>
            <span className="font-display text-lg font-medium text-[var(--color-ink)]">
              {analysis.dominant}
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {(Object.keys(analysis.scores) as EmotionKey[]).map((key) => {
              const pct = Math.round(analysis.scores[key] * 100);
              const isDom = key === analysis.dominant;
              return (
                <div key={key} className="grid grid-cols-[64px_1fr_34px] items-center gap-2 text-xs">
                  <span className={isDom ? 'font-medium text-[var(--color-ink)]' : 'text-[var(--color-ink-soft)]'}>
                    {key}
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--color-desk-deep)]">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: isDom ? 'var(--color-sage)' : '#b9ad99',
                      }}
                    />
                  </div>
                  <span className="text-right font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Q-learning recommendation */}
        <div className="flex flex-col justify-between rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] p-3.5">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs text-[var(--color-ink-muted)]">q-learning action</span>
              <span className="font-mono text-[11px] text-[var(--color-sage)] tabular-nums">
                Q = {stateValues[recommended.id].toFixed(2)}
              </span>
            </div>
            <p className="mt-1.5 font-display text-lg font-medium text-[var(--color-ink)]">
              {recommended.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-soft)]">
              {recommended.action}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-line)]/70 pt-3">
            <span className="text-[11px] text-[var(--color-ink-muted)]">
              reward policy:
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyReward(recommended.id, 1.35)}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] bg-[var(--color-sage-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-sage)] hover:opacity-90"
              >
                <ThumbsUp className="h-3 w-3" />
                <span>helpful</span>
              </button>
              <button
                type="button"
                onClick={() => applyReward(recommended.id, 0.05)}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] bg-[var(--color-paper-muted)] px-2.5 py-1 text-[11px] text-[var(--color-ink-soft)] hover:text-[var(--color-crimson)]"
              >
                <ThumbsDown className="h-3 w-3" />
                <span>try another</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--color-ink-muted)]">
        <span className="font-mono tabular-nums">
          {lastUpdate || 'give feedback above to watch the Q-table update'}
        </span>
        <span className="font-mono tabular-nums">{feedbackCount} updates</span>
      </div>
    </div>
  );
}
