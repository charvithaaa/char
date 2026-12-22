import { useCallback, useEffect, useRef, useState } from 'react';
import { Flower2, Trash2 } from 'lucide-react';

interface Flower {
  x: number;
  baseY: number;
  stemHeight: number;
  growth: number;
  petalCount: number;
  petalColor: string;
  centerColor: string;
  radius: number;
  phase: number;
  swaySpeed: number;
  leafSide: number;
}

const PALETTES = [
  { petal: '#f7f3e8', center: '#d9a441' },
  { petal: '#c84b3e', center: '#3a2d24' },
  { petal: '#e5b95c', center: '#73532b' },
  { petal: '#94a7be', center: '#e9cc6e' },
  { petal: '#df9c8d', center: '#6f4e37' },
];

export function TinyBloomsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const flowersRef = useRef<Flower[]>([]);
  const animRef = useRef<number | null>(null);
  const [count, setCount] = useState(0);

  const plantFlower = useCallback((x: number, baseY: number) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    flowersRef.current.push({
      x,
      baseY: Math.max(240, Math.min(440, baseY)),
      stemHeight: 75 + Math.random() * 145,
      growth: 0.02,
      petalCount: 5 + Math.floor(Math.random() * 4),
      petalColor: palette.petal,
      centerColor: palette.center,
      radius: 10 + Math.random() * 11,
      phase: Math.random() * Math.PI * 2,
      swaySpeed: 0.9 + Math.random() * 0.7,
      leafSide: Math.random() > 0.5 ? 1 : -1,
    });
    setCount(flowersRef.current.length);
  }, []);

  const seedMeadow = useCallback(() => {
    for (let i = 0; i < 6; i++) {
      plantFlower(90 + Math.random() * 540, 320 + Math.random() * 110);
    }
  }, [plantFlower]);

  const clearGarden = useCallback(() => {
    flowersRef.current = [];
    setCount(0);
  }, []);

  useEffect(() => {
    if (flowersRef.current.length === 0) {
      const defaults = [
        [150, 395],
        [240, 415],
        [350, 390],
        [445, 420],
        [540, 400],
      ];
      defaults.forEach(([x, y]) => plantFlower(x, y));
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (now: number) => {
      const t = now * 0.001;
      const w = canvas.width;
      const h = canvas.height;

      // Soft warm paper background
      ctx.fillStyle = '#f6f1e6';
      ctx.fillRect(0, 0, w, h);

      // Gentle soil band
      const soil = ctx.createLinearGradient(0, h - 90, 0, h);
      soil.addColorStop(0, '#ded6c1');
      soil.addColorStop(1, '#cfc3a7');
      ctx.fillStyle = soil;
      ctx.fillRect(0, h - 75, w, 75);

      flowersRef.current.forEach((f) => {
        if (f.growth < 1) {
          f.growth = Math.min(1, f.growth + 0.025);
        }
        const sway = Math.sin(t * f.swaySpeed + f.phase) * 9 * f.growth;
        const topX = f.x + sway;
        const topY = f.baseY - f.stemHeight * f.growth;

        // Stem
        ctx.strokeStyle = '#536e48';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(f.x, f.baseY);
        ctx.quadraticCurveTo(f.x + sway * 0.35, (f.baseY + topY) / 2, topX, topY);
        ctx.stroke();

        // Leaf
        if (f.growth > 0.35) {
          const leafT = 0.45;
          const lx = f.x + sway * 0.25;
          const ly = f.baseY - f.stemHeight * f.growth * leafT;
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(f.leafSide * 0.65 + sway * 0.012);
          ctx.fillStyle = '#6c8858';
          ctx.beginPath();
          ctx.ellipse(f.leafSide * 13, 0, 14 * f.growth, 5.5 * f.growth, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Petals
        if (f.growth > 0.5) {
          const bloomScale = (f.growth - 0.5) * 2;
          const r = f.radius * bloomScale;
          ctx.save();
          ctx.translate(topX, topY);
          for (let p = 0; p < f.petalCount; p++) {
            const angle = (p / f.petalCount) * Math.PI * 2 + sway * 0.008;
            ctx.save();
            ctx.rotate(angle);
            ctx.fillStyle = f.petalColor;
            ctx.strokeStyle = 'rgba(44,38,32,0.12)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(r * 0.9, 0, r * 0.72, r * 0.44, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          ctx.fillStyle = f.centerColor;
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.46, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      animRef.current = window.requestAnimationFrame(render);
    };

    animRef.current = window.requestAnimationFrame(render);
    return () => {
      if (animRef.current !== null) window.cancelAnimationFrame(animRef.current);
    };
  }, [plantFlower]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = Math.max(330, Math.min(435, (e.clientY - rect.top) * scaleY + 95));
    plantFlower(x, y);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-xl border border-[var(--color-line)] bg-[#f6f1e6] aspect-[16/10]">
        <canvas
          ref={canvasRef}
          width={720}
          height={450}
          onClick={handleCanvasClick}
          className="h-full w-full cursor-crosshair block"
        />
        <span className="pointer-events-none absolute bottom-3 left-3 text-xs text-[var(--color-ink-soft)]">
          click anywhere in the bed to plant a flower
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={seedMeadow}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-desk-deep)] whitespace-nowrap shrink-0"
          >
            <Flower2 className="h-3.5 w-3.5" />
            <span>scatter seeds</span>
          </button>
          <button
            type="button"
            onClick={clearGarden}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-desk-deep)] hover:text-[var(--color-ink)] whitespace-nowrap shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>clear</span>
          </button>
        </div>

        <span className="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
          {count} {count === 1 ? 'bloom' : 'blooms'} growing
        </span>
      </div>
    </div>
  );
}
