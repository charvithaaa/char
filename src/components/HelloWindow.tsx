import { useRef, useState } from 'react';
import { Position, WindowId } from '../types/portfolio';

interface HelloWindowProps {
  name: string;
  statement: string;
  intro: string;
  position: Position;
  zIndex: number;
  isMobile?: boolean;
  onMove: (pos: Position) => void;
  onBringForward: () => void;
  onOpenWindow: (id: WindowId) => void;
}

export function HelloWindow({
  name,
  statement,
  intro,
  position,
  zIndex,
  isMobile = false,
  onMove,
  onBringForward,
  onOpenWindow,
}: HelloWindowProps) {
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || e.button !== 0) return;
    onBringForward();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
    };
    setDragging(true);
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    const nextX = Math.max(12, Math.min(window.innerWidth - 240, state.origX + dx));
    const nextY = Math.max(16, Math.min(window.innerHeight - 120, state.origY + dy));
    onMove({ x: nextX, y: nextY });
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    dragRef.current = null;
    setDragging(false);
  };

  const style = isMobile
    ? undefined
    : {
        position: 'fixed' as const,
        left: 0,
        top: 0,
        width: 'min(532px, calc(100vw - 340px))',
        minWidth: '340px',
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        zIndex,
      };

  return (
    <div
      style={style}
      onPointerDown={() => {
        if (!isMobile) onBringForward();
      }}
      className={`overflow-hidden rounded-xl border border-[var(--color-line)]/85 bg-[#ffffff] window-shadow ${
        isMobile ? 'w-full' : ''
      }`}
    >
      {/* Clean macOS-style hello.txt header */}
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        onPointerCancel={handleHeaderPointerUp}
        className={`relative flex h-9 items-center justify-center border-b border-[var(--color-line)]/70 bg-[#fbfbf9] px-4 select-none ${
          isMobile ? '' : dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div aria-hidden="true" className="absolute left-3.5 flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#d4d3cf]" />
          <span className="h-3 w-3 rounded-full bg-[#d4d3cf]" />
          <span className="h-3 w-3 rounded-full bg-[#d4d3cf]" />
        </div>
        <span className="text-xs font-medium tracking-[0.005em] text-[var(--color-ink-muted)]">
          hello.txt
        </span>
      </div>

      <div className="p-7 sm:p-9">
        <h1
          className="font-normal tracking-[-0.03em] text-[#1d1e1b] leading-[1.08]"
          style={{ fontSize: 'clamp(2.15rem, 3.5vw, 3.1rem)' }}
        >
          hi, i’m {name}.
        </h1>
        <p className="mt-4 text-[15.5px] leading-[1.7] text-[#2b2c27]">
          {statement ? `${statement} ` : ''}
          {intro}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--color-ink-soft)]">
          <button
            type="button"
            onClick={() => onOpenWindow('work')}
            className="underline decoration-[var(--color-line-strong)] underline-offset-[5px] transition-colors hover:text-[var(--color-ink)] hover:decoration-[var(--color-ink)] whitespace-nowrap"
          >
            open projects
          </button>
          <button
            type="button"
            onClick={() => onOpenWindow('notes')}
            className="underline decoration-[var(--color-line-strong)] underline-offset-[5px] transition-colors hover:text-[var(--color-ink)] hover:decoration-[var(--color-ink)] whitespace-nowrap"
          >
            skills &amp; certifications
          </button>
          <button
            type="button"
            onClick={() => onOpenWindow('contact')}
            className="underline decoration-[var(--color-line-strong)] underline-offset-[5px] transition-colors hover:text-[var(--color-ink)] hover:decoration-[var(--color-ink)] whitespace-nowrap"
          >
            contact
          </button>
        </div>
      </div>
    </div>
  );
}
