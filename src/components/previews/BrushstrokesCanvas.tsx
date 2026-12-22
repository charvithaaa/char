import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { ASSETS } from '../../data/defaultPortfolio';

const MAX_STROKES = 4200;

export function BrushstrokesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokeCountRef = useRef(0);
  const animRef = useRef<number | null>(null);
  const playingRef = useRef(true);
  const windRef = useRef(1);

  const [playing, setPlaying] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);
  const [wind, setWind] = useState(1);
  const [mode, setMode] = useState<'canvas' | 'painting'>('canvas');

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    windRef.current = wind;
  }, [wind]);

  const paintBase = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.56);
    sky.addColorStop(0, '#c8d9e2');
    sky.addColorStop(0.55, '#e8e4d4');
    sky.addColorStop(1, '#ede3cb');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#9aa878';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58);
    ctx.bezierCurveTo(w * 0.25, h * 0.44, w * 0.58, h * 0.52, w, h * 0.41);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#6f844c';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.67);
    ctx.bezierCurveTo(w * 0.3, h * 0.58, w * 0.66, h * 0.69, w, h * 0.55);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    strokeCountRef.current = 0;
    setStrokeCount(0);
  }, []);

  const drawBatch = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, count: number) => {
    for (let i = 0; i < count; i++) {
      if (strokeCountRef.current >= MAX_STROKES) return;
      const progress = strokeCountRef.current / MAX_STROKES;
      strokeCountRef.current += 1;

      const x = Math.random() * w;
      const horizonY =
        h * 0.52 -
        Math.sin((x / w) * Math.PI * 1.4) * h * 0.065 +
        Math.cos((x / w) * Math.PI * 2.2) * h * 0.025;
      const y =
        progress < 0.35
          ? Math.random() * (horizonY + h * 0.02)
          : progress < 0.72
            ? horizonY + Math.random() * (h - horizonY)
            : Math.random() * h;

      const angleBase =
        y < horizonY
          ? Math.sin(x * 0.01 + y * 0.018) * 0.55 * windRef.current
          : Math.cos(x * 0.014 + y * 0.012) * 0.42 * windRef.current - 0.12;

      const len = 10 + Math.random() * (y < horizonY ? 20 : 16);
      const thick = y < horizonY ? 3 + Math.random() * 4.5 : 2 + Math.random() * 3.8;

      let color = '#e9e5d7';
      if (y < horizonY * 0.55) {
        const skyPalette = ['#b8cedb', '#c9dae2', '#f1eee1', '#e8e4d4', '#a8c2d1'];
        color = skyPalette[Math.floor(Math.random() * skyPalette.length)];
      } else if (y < horizonY) {
        const cloudPalette = ['#f4efe2', '#ece4cf', '#dfd8c3', '#c8d7dc'];
        color = cloudPalette[Math.floor(Math.random() * cloudPalette.length)];
      } else if (y < horizonY + (h - horizonY) * 0.42) {
        const midPalette = ['#8c9c64', '#a1ab6f', '#72864d', '#b8b673', '#617642'];
        color = midPalette[Math.floor(Math.random() * midPalette.length)];
      } else {
        const nearPalette = ['#5c733d', '#6e8344', '#86974f', '#a69e4d', '#485d31'];
        color = nearPalette[Math.floor(Math.random() * nearPalette.length)];
        // Wildflowers near the bottom foreground
        if (Math.random() < 0.065) {
          const flowers = ['#c84639', '#e6c25b', '#f7f3e8', '#7d92b8'];
          color = flowers[Math.floor(Math.random() * flowers.length)];
        }
      }

      // Occasional cypress trees in the mid-ground
      const nearCypress =
        (Math.abs(x - w * 0.21) < 10 && y > horizonY - h * 0.21 && y < horizonY + h * 0.06) ||
        (Math.abs(x - w * 0.27) < 8 && y > horizonY - h * 0.16 && y < horizonY + h * 0.07) ||
        (Math.abs(x - w * 0.78) < 12 && y > horizonY - h * 0.26 && y < horizonY + h * 0.09) ||
        (Math.abs(x - w * 0.84) < 9 && y > horizonY - h * 0.19 && y < horizonY + h * 0.09);

      if (nearCypress) {
        const cypressPalette = ['#2f442a', '#3d5634', '#263922', '#4c653d'];
        color = cypressPalette[Math.floor(Math.random() * cypressPalette.length)];
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(nearCypress ? -Math.PI / 2 + (Math.random() - 0.5) * 0.35 : angleBase);
      ctx.strokeStyle = color;
      ctx.globalAlpha = nearCypress ? 0.92 : 0.72 + Math.random() * 0.25;
      ctx.lineWidth = thick;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-len * 0.5, 0);
      ctx.quadraticCurveTo(0, (Math.random() - 0.5) * 6 * windRef.current, len * 0.5, 0);
      ctx.stroke();
      ctx.restore();
    }
  }, []);

  const handleReset = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    paintBase(ctx, canvas.width, canvas.height);
    setPlaying(true);
  }, [paintBase]);

  useEffect(() => {
    if (mode !== 'canvas') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (strokeCountRef.current === 0) {
      paintBase(ctx, canvas.width, canvas.height);
    }

    const tick = () => {
      if (playingRef.current && strokeCountRef.current < MAX_STROKES) {
        drawBatch(ctx, canvas.width, canvas.height, 26);
        setStrokeCount(strokeCountRef.current);
      }
      animRef.current = window.requestAnimationFrame(tick);
    };

    animRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (animRef.current !== null) window.cancelAnimationFrame(animRef.current);
    };
  }, [mode, paintBase, drawBatch]);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-xl border border-[var(--color-line)] bg-[#e8e4d4] aspect-[4/3]">
        {mode === 'canvas' ? (
          <canvas
            ref={canvasRef}
            width={720}
            height={540}
            className="h-full w-full block"
          />
        ) : (
          <img
            src={ASSETS.meadowPainting}
            alt="Impasto oil painting of rolling green hills, cypress trees, and swirling clouds"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {mode === 'canvas' && (
            <>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-desk-deep)] whitespace-nowrap shrink-0"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{playing ? 'pause' : 'play'}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-ink)] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>repaint</span>
              </button>
              <label className="ml-1 flex items-center gap-2 text-xs text-[var(--color-ink-soft)] whitespace-nowrap shrink-0">
                <span>wind</span>
                <input
                  type="range"
                  min={0.4}
                  max={2.2}
                  step={0.1}
                  value={wind}
                  onChange={(e) => setWind(Number(e.target.value))}
                  className="w-20 accent-[var(--color-sage)]"
                />
              </label>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mode === 'canvas' && (
            <span className="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
              {strokeCount.toLocaleString()} / {MAX_STROKES.toLocaleString()} strokes
            </span>
          )}
          <div className="flex items-center rounded-lg bg-[var(--color-desk-deep)] p-0.5">
            <button
              type="button"
              onClick={() => setMode('canvas')}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                mode === 'canvas'
                  ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium shadow-xs'
                  : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
              }`}
            >
              live study
            </button>
            <button
              type="button"
              onClick={() => setMode('painting')}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                mode === 'painting'
                  ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium shadow-xs'
                  : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
              }`}
            >
              oil print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
