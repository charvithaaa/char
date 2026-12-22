import { useState } from 'react';
import { Moon, Sun, Sunrise } from 'lucide-react';
import { ASSETS, ROOM_HOTSPOTS } from '../../data/defaultPortfolio';
import { RoomLighting } from '../../types/portfolio';

interface RoomWindowProps {
  lighting: RoomLighting;
  onChangeLighting: (mode: RoomLighting) => void;
}

const LIGHTING_OPTIONS: Array<{
  id: RoomLighting;
  label: string;
  icon: typeof Sun;
  caption: string;
}> = [
  { id: 'morning', label: 'morning', icon: Sunrise, caption: 'cool soft daylight through the tall window' },
  { id: 'golden', label: 'golden hour', icon: Sun, caption: 'warm diagonal afternoon sun across the oak floor' },
  { id: 'evening', label: 'evening', icon: Moon, caption: 'deep dusk outside with the brass floor lamp switched on' },
];

export function RoomWindow({ lighting, onChangeLighting }: RoomWindowProps) {
  const [selectedId, setSelectedId] = useState<string>(ROOM_HOTSPOTS[0].id);
  const selected = ROOM_HOTSPOTS.find((h) => h.id === selectedId) ?? ROOM_HOTSPOTS[0];
  const currentLight = LIGHTING_OPTIONS.find((l) => l.id === lighting)!;

  const imgFilter =
    lighting === 'morning'
      ? 'brightness(1.04) saturate(0.94) hue-rotate(-6deg)'
      : lighting === 'golden'
        ? 'brightness(1) saturate(1.05)'
        : 'brightness(0.68) saturate(0.92) contrast(1.06)';

  return (
    <div className="p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--color-ink-soft)]">{currentLight.caption}</p>

        <div className="flex items-center gap-1 rounded-lg bg-[var(--color-desk-deep)] p-1 shrink-0">
          {LIGHTING_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLighting(opt.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  lighting === opt.id
                    ? 'bg-[var(--color-paper)] text-[var(--color-ink)] font-medium shadow-xs'
                    : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-[var(--color-line)] bg-[#dfd5c3] aspect-[4/3]">
        <img
          src={ASSETS.roomScene}
          alt="Hand-painted studio room with window, oak floor, rug, meadow painting, sofa, floor lamp, bookcase, and drawing desk"
          referrerPolicy="no-referrer"
          style={{ filter: imgFilter }}
          className="h-full w-full object-cover transition-[filter] duration-500"
        />

        {/* Atmospheric evening tint + warm floor lamp glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: lighting === 'evening' ? 1 : 0,
            background:
              'radial-gradient(circle at 36% 36%, rgba(255, 206, 122, 0.42) 0%, rgba(255, 190, 102, 0.14) 24%, rgba(22, 26, 42, 0.42) 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: lighting === 'morning' ? 1 : 0,
            background:
              'linear-gradient(125deg, rgba(222, 240, 250, 0.24) 0%, rgba(255, 255, 255, 0) 58%)',
          }}
        />

        {/* Interactive quiet room pins */}
        {ROOM_HOTSPOTS.map((spot, idx) => {
          const isActive = spot.id === selectedId;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedId(spot.id)}
              aria-label={`inspect ${spot.label}`}
              style={{
                left: `${spot.xPercent}%`,
                top: `${spot.yPercent}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-mono tabular-nums transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-white ${
                isActive
                  ? 'border-[var(--color-paper)] bg-[var(--color-ink)] text-[var(--color-paper)] scale-110 shadow-md'
                  : 'border-[var(--color-ink)]/30 bg-[var(--color-paper)]/90 text-[var(--color-ink)] shadow-sm'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Selected corner note below the room frame */}
      <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[var(--color-line)] pt-4 sm:grid-cols-[180px_1fr]">
        <div className="flex flex-row flex-wrap gap-x-4 gap-y-1.5 sm:flex-col sm:gap-1">
          {ROOM_HOTSPOTS.map((spot, idx) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedId(spot.id)}
              className={`text-left text-xs transition-colors whitespace-nowrap ${
                spot.id === selectedId
                  ? 'font-medium text-[var(--color-ink)] underline decoration-[var(--color-sage)] underline-offset-4'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              <span className="mr-1.5 font-mono tabular-nums">{idx + 1}.</span>
              {spot.label}
            </button>
          ))}
        </div>

        <div>
          <h3 className="font-display text-xl font-medium text-[var(--color-ink)]">
            {selected.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
            {selected.note}
          </p>
          {selected.items && (
            <ul className="mt-3 space-y-1 text-[13px] text-[var(--color-ink-soft)]">
              {selected.items.map((book) => (
                <li key={book} className="flex gap-2">
                  <span aria-hidden="true" className="text-[var(--color-ink-muted)]">—</span>
                  <span>{book}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
