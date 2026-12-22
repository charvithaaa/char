import { useRef, useState } from 'react';
import { ASSETS } from '../data/defaultPortfolio';
import { Position } from '../types/portfolio';

interface PolaroidPortraitProps {
  caption: string;
  position: Position;
  zIndex: number;
  isMobile?: boolean;
  onMove: (pos: Position) => void;
  onOpenAbout: () => void;
  onBringForward: () => void;
}

export function PolaroidPortrait({
  caption,
  position,
  zIndex,
  isMobile = false,
  onMove,
  onOpenAbout,
  onBringForward,
}: PolaroidPortraitProps) {
  const [dragging, setDragging] = useState(false);
  const [imgError, setImgError] = useState(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || e.button !== 0) return;
    onBringForward();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) > 6) {
      state.moved = true;
    }
    if (state.moved) {
      const nextX = Math.max(12, Math.min(window.innerWidth - 260, state.origX + dx));
      const nextY = Math.max(16, Math.min(window.innerHeight - 280, state.origY + dy));
      onMove({ x: nextX, y: nextY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    const wasDrag = state.moved;
    dragRef.current = null;
    setDragging(false);
    if (!wasDrag) {
      onOpenAbout();
    }
  };

  const containerStyle = isMobile
    ? undefined
    : {
        position: 'fixed' as const,
        left: 0,
        top: 0,
        width: 'min(264px, 21vw)',
        minWidth: '216px',
        transform: `translate3d(${position.x}px, ${position.y}px, 0) ${dragging ? 'scale(1.015)' : 'scale(1)'}`,
        zIndex,
        touchAction: 'none' as const,
      };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`open ${caption} portrait`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenAbout();
        }
      }}
      style={containerStyle}
      className={`overflow-hidden select-none rounded-xl border border-[var(--color-line)]/85 bg-[#ffffff] window-shadow transition-transform focus-visible:outline-2 focus-visible:outline-[var(--color-sage)] ${
        isMobile ? 'w-full' : ''
      } ${dragging ? 'cursor-grabbing duration-0' : 'cursor-grab duration-150'}`}
    >
      <div className="relative flex h-9 items-center justify-center border-b border-[var(--color-line)]/70 bg-[#fbfbf9] px-3">
        <div aria-hidden="true" className="absolute left-3.5 flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#d4d3cf]" />
          <span className="h-3 w-3 rounded-full bg-[#d4d3cf]" />
          <span className="h-3 w-3 rounded-full bg-[#d4d3cf]" />
        </div>
        <span className="text-xs font-medium tracking-[0.005em] text-[var(--color-ink-muted)]">
          me.jpg
        </span>
      </div>

      <div className="aspect-[3/4] w-full overflow-hidden bg-[#dbe6dc]">
        {!imgError ? (
          <img
            src={ASSETS.portrait}
            alt="Minimalist impressionistic painted portrait with tiny dot eyes and rosy cheeks"
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover pointer-events-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-2xl text-[var(--color-sage)]">
            {caption.charAt(0)}
          </div>
        )}
      </div>
    </div>
  );
}
