import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Shuffle } from 'lucide-react';

type AlgoId = 'BFS' | 'DFS' | 'A*' | 'Greedy';

const COLS = 16;
const ROWS = 10;
const START: [number, number] = [1, 1];
const GOAL: [number, number] = [COLS - 2, ROWS - 2];

const ALGO_COLORS: Record<AlgoId, { visited: string; path: string; label: string }> = {
  BFS: { visited: '#c8d8cd', path: '#4a6b53', label: 'BFS' },
  DFS: { visited: '#e6d3c9', path: '#9e2f2b', label: 'DFS' },
  'A*': { visited: '#cbd7e4', path: '#355c7d', label: 'A*' },
  Greedy: { visited: '#eadcb7', path: '#b88735', label: 'Greedy' },
};

const ALGOS: AlgoId[] = ['BFS', 'DFS', 'A*', 'Greedy'];

function key(x: number, y: number) {
  return `${x},${y}`;
}

function generateMazeWalls(): Set<string> {
  const walls = new Set<string>();
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if ((x === START[0] && y === START[1]) || (x === GOAL[0] && y === GOAL[1])) {
        continue;
      }
      if (Math.random() < 0.24) {
        walls.add(key(x, y));
      }
    }
  }
  return walls;
}

function runAlgorithm(algo: AlgoId, walls: Set<string>): { visited: [number, number][]; path: [number, number][] } {
  const dirs = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ];
  const heuristic = (x: number, y: number) => Math.abs(GOAL[0] - x) + Math.abs(GOAL[1] - y);

  const visitedOrder: [number, number][] = [];
  const seen = new Set<string>([key(START[0], START[1])]);
  const parent = new Map<string, [number, number]>();
  const gScore = new Map<string, number>([[key(START[0], START[1]), 0]]);

  const frontier: Array<{ x: number; y: number; f: number }> = [
    { x: START[0], y: START[1], f: heuristic(START[0], START[1]) },
  ];

  let found = false;

  while (frontier.length > 0) {
    let curr: { x: number; y: number; f: number };
    if (algo === 'BFS') {
      curr = frontier.shift()!;
    } else if (algo === 'DFS') {
      curr = frontier.pop()!;
    } else {
      frontier.sort((a, b) => a.f - b.f);
      curr = frontier.shift()!;
    }

    visitedOrder.push([curr.x, curr.y]);
    if (curr.x === GOAL[0] && curr.y === GOAL[1]) {
      found = true;
      break;
    }

    for (const [dx, dy] of dirs) {
      const nx = curr.x + dx;
      const ny = curr.y + dy;
      if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue;
      const nk = key(nx, ny);
      if (walls.has(nk) || seen.has(nk)) continue;

      seen.add(nk);
      parent.set(nk, [curr.x, curr.y]);
      const g = (gScore.get(key(curr.x, curr.y)) ?? 0) + 1;
      gScore.set(nk, g);
      const h = heuristic(nx, ny);
      frontier.push({ x: nx, y: ny, f: algo === 'A*' ? g + h : h });
    }
  }

  const path: [number, number][] = [];
  if (found) {
    let trace: [number, number] | undefined = GOAL;
    while (trace) {
      path.unshift(trace);
      if (trace[0] === START[0] && trace[1] === START[1]) break;
      trace = parent.get(key(trace[0], trace[1]));
    }
  }
  return { visited: visitedOrder, path };
}

export function AgentArenaCanvas() {
  const [walls, setWalls] = useState<Set<string>>(() => generateMazeWalls());
  const [results, setResults] = useState<Record<AlgoId, { visited: number; path: number; found: boolean }> | null>(null);
  const [frames, setFrames] = useState<Record<AlgoId, { visited: Set<string>; path: Set<string> }> | null>(null);
  const [racing, setRacing] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stopRace = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRacing(false);
  };

  useEffect(() => () => stopRace(), []);

  const startRace = useCallback(() => {
    stopRace();
    const computed = {} as Record<AlgoId, { visited: [number, number][]; path: [number, number][] }>;
    ALGOS.forEach((a) => {
      computed[a] = runAlgorithm(a, walls);
    });

    const maxStep = Math.max(...ALGOS.map((a) => computed[a].visited.length));
    let step = 0;
    setRacing(true);

    timerRef.current = window.setInterval(() => {
      step += 2;
      const nextFrames = {} as Record<AlgoId, { visited: Set<string>; path: Set<string> }>;
      const nextResults = {} as Record<AlgoId, { visited: number; path: number; found: boolean }>;

      ALGOS.forEach((a) => {
        const visSlice = computed[a].visited.slice(0, step);
        const done = step >= computed[a].visited.length;
        nextFrames[a] = {
          visited: new Set(visSlice.map(([x, y]) => key(x, y))),
          path: done ? new Set(computed[a].path.map(([x, y]) => key(x, y))) : new Set(),
        };
        nextResults[a] = {
          visited: visSlice.length,
          path: done ? computed[a].path.length : 0,
          found: computed[a].path.length > 0,
        };
      });

      setFrames(nextFrames);
      setResults(nextResults);

      if (step >= maxStep) {
        stopRace();
      }
    }, 36);
  }, [walls]);

  const toggleWall = (x: number, y: number) => {
    if (racing) return;
    if ((x === START[0] && y === START[1]) || (x === GOAL[0] && y === GOAL[1])) return;
    const k = key(x, y);
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
    setFrames(null);
    setResults(null);
  };

  const handleRegenerate = () => {
    stopRace();
    setWalls(generateMazeWalls());
    setFrames(null);
    setResults(null);
  };

  const handleClearWalls = () => {
    stopRace();
    setWalls(new Set());
    setFrames(null);
    setResults(null);
  };

  return (
    <div className="space-y-4 rounded-xl border border-[var(--color-line)] bg-[#f6f1e6] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startRace}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-ink)] px-3 py-1.5 text-xs font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-sage)] whitespace-nowrap shrink-0"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{racing ? 'racing…' : 'race agents'}</span>
          </button>
          <button
            type="button"
            onClick={handleRegenerate}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-2.5 py-1.5 text-xs text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] whitespace-nowrap shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>new maze</span>
          </button>
          <button
            type="button"
            onClick={handleClearWalls}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-2.5 py-1.5 text-xs text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>clear</span>
          </button>
        </div>

        <span className="text-[11px] text-[var(--color-ink-muted)]">
          click any tile to toggle a wall
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ALGOS.map((algo) => {
          const palette = ALGO_COLORS[algo];
          const frame = frames?.[algo];
          const stat = results?.[algo];

          return (
            <div
              key={algo}
              className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] p-3"
            >
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium" style={{ color: palette.path }}>
                  {palette.label}
                </span>
                <span className="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
                  {stat
                    ? `${stat.visited} visited · ${stat.found ? `${stat.path} steps` : 'no path'}`
                    : 'ready'}
                </span>
              </div>

              <div
                className="grid gap-[2px] rounded-md bg-[var(--color-desk-deep)] p-[2px]"
                style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: ROWS * COLS }).map((_, idx) => {
                  const x = idx % COLS;
                  const y = Math.floor(idx / COLS);
                  const k = key(x, y);
                  const isStart = x === START[0] && y === START[1];
                  const isGoal = x === GOAL[0] && y === GOAL[1];
                  const isWall = walls.has(k);
                  const isPath = frame?.path.has(k);
                  const isVisited = frame?.visited.has(k);

                  let bg = '#fcfaf5';
                  if (isWall) bg = '#3c342d';
                  else if (isStart) bg = '#4a6b53';
                  else if (isGoal) bg = '#9e2f2b';
                  else if (isPath) bg = palette.path;
                  else if (isVisited) bg = palette.visited;

                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => toggleWall(x, y)}
                      aria-label={`maze cell ${x},${y}`}
                      style={{ backgroundColor: bg }}
                      className="aspect-square w-full rounded-[1px] transition-colors duration-75"
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
