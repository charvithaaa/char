import { ReactNode, useRef, useState } from 'react';
import { Position, WindowId } from '../types/portfolio';

interface DraggableWindowProps {
  id: WindowId;
  title: string;
  subtitle?: string;
  position: Position;
  width: number;
  maxHeight?: string;
  zIndex: number;
  isTop: boolean;
  isMobile: boolean;
  children: ReactNode;
  onFocus: (id: WindowId) => void;
  onMove: (id: WindowId, pos: Position) => void;
  onClose: (id: WindowId) => void;
}

export function DraggableWindow({
  id,
  title,
  position,
  width,
  maxHeight = 'calc(100vh - 88px)',
  zIndex,
  isTop,
  isMobile,
  children,
  onFocus,
  onMove,
  onClose,
}: DraggableWindowProps) {
  const [expanded, setExpanded] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || expanded || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus(id);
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
    const nextX = Math.max(-width + 180, Math.min(window.innerWidth - 140, state.origX + dx));
    const nextY = Math.max(16, Math.min(window.innerHeight - 60, state.origY + dy));
    onMove(id, { x: nextX, y: nextY });
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    dragRef.current = null;
    setDragging(false);
  };

  const headerDots = (
    <div className="absolute left-3.5 flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => onClose(id)}
        aria-label={`close ${title}`}
        title="close"
        className="h-3 w-3 rounded-full bg-[#d4d3cf] transition-colors hover:bg-[#b8544f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage)]"
      />
      <button
        type="button"
        onClick={() => onClose(id)}
        aria-label={`minimize ${title}`}
        title="close"
        className="h-3 w-3 rounded-full bg-[#d4d3cf] transition-colors hover:bg-[#c8a556] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage)]"
      />
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-label={expanded ? `restore ${title}` : `expand ${title}`}
        title={expanded ? 'restore' : 'expand'}
        className="h-3 w-3 rounded-full bg-[#d4d3cf] transition-colors hover:bg-[#6a8f6f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage)]"
      />
    </div>
  );

  if (isMobile) {
    return (
      <div
        role="dialog"
        aria-label={title}
        style={{ zIndex }}
        className="fixed inset-x-3 bottom-3 top-3 flex flex-col overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)] window-shadow animate-window-in"
      >
        <div className="relative flex h-10 shrink-0 items-center justify-center border-b border-[var(--color-line)] bg-[#fbfbf9] px-4">
          {headerDots}
          <h2 className="truncate text-xs font-medium text-[var(--color-ink-soft)]">{title}</h2>
        </div>
        <div className="soft-scroll flex-1 overflow-y-auto">{children}</div>
      </div>
    );
  }

  const windowStyle = expanded
    ? {
        position: 'fixed' as const,
        left: 24,
        top: 24,
        right: 24,
        bottom: 24,
        zIndex,
      }
    : {
        position: 'fixed' as const,
        left: 0,
        top: 0,
        width: `${Math.min(width, window.innerWidth - 48)}px`,
        maxHeight,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        zIndex,
      };

  return (
    <div
      role="dialog"
      aria-label={title}
      onPointerDown={() => {
        if (!isTop) onFocus(id);
      }}
      style={windowStyle}
      className={`flex flex-col overflow-hidden rounded-xl border bg-[var(--color-paper)] window-shadow animate-window-in transition-colors ${
        isTop ? 'border-[var(--color-line-strong)]/80' : 'border-[var(--color-line)]'
      }`}
    >
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        onPointerCancel={handleHeaderPointerUp}
        onDoubleClick={() => setExpanded((prev) => !prev)}
        className={`relative flex h-9 shrink-0 items-center justify-center border-b border-[var(--color-line)] bg-[#fbfbf9] px-4 select-none ${
          expanded ? 'cursor-default' : dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {headerDots}
        <h2 className="truncate text-xs font-medium tracking-[0.005em] text-[var(--color-ink-soft)]">
          {title}
        </h2>
      </div>

      <div className="soft-scroll flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}
