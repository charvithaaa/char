import { useRef, useState } from 'react';
import { FolderOpen, BookOpen, Flower2, Phone } from 'lucide-react';
import { IconKey, Position } from '../types/portfolio';

interface DesktopIconProps {
  id: IconKey;
  label: string;
  image: string;
  alt: string;
  position: Position;
  isActive: boolean;
  isMobileLayout: boolean;
  onMove: (id: IconKey, pos: Position) => void;
  onOpen: (id: IconKey) => void;
  onBringForward: (id: IconKey) => void;
  zIndex: number;
}

const FALLBACK_ICON_MAP = {
  work: FolderOpen,
  notes: BookOpen,
  room: Flower2,
  contact: Phone,
};

export function DesktopIcon({
  id,
  label,
  image,
  alt,
  position,
  isActive,
  isMobileLayout,
  onMove,
  onOpen,
  onBringForward,
  zIndex,
}: DesktopIconProps) {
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

  const FallbackIcon = FALLBACK_ICON_MAP[id];

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isMobileLayout || e.button !== 0) return;
    onBringForward(id);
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

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) > 6) {
      state.moved = true;
    }
    if (state.moved) {
      const nextX = Math.max(12, Math.min(window.innerWidth - 116, state.origX + dx));
      const nextY = Math.max(16, Math.min(window.innerHeight - 130, state.origY + dy));
      onMove(id, { x: nextX, y: nextY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    const wasDrag = state.moved;
    dragRef.current = null;
    setDragging(false);
    if (!wasDrag) {
      onOpen(id);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isMobileLayout || e.detail === 0) {
      onOpen(id);
    }
  };

  const containerStyle = isMobileLayout
    ? undefined
    : {
        position: 'fixed' as const,
        left: 0,
        top: 0,
        transform: `translate3d(${position.x}px, ${position.y}px, 0) ${dragging ? 'scale(1.06) rotate(-1.5deg)' : 'scale(1)'}`,
        zIndex,
        touchAction: 'none' as const,
      };

  return (
    <button
      type="button"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleClick}
      style={containerStyle}
      aria-label={`open ${label}`}
      className={`group flex flex-col items-center gap-1.5 rounded-xl p-1.5 select-none transition-[transform,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage)] ${
        dragging ? 'cursor-grabbing duration-0' : 'cursor-pointer duration-150 hover:-translate-y-0.5'
      } ${isMobileLayout ? 'w-full' : 'w-[108px]'}`}
    >
      <div className="relative flex h-[76px] w-[76px] items-center justify-center sm:h-[82px] sm:w-[82px]">
        {!imgError ? (
          <img
            src={image}
            alt={alt}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setImgError(true)}
            className={`h-full w-full object-contain pointer-events-none transition-transform duration-150 ${
              dragging ? 'icon-blend-dragging' : 'icon-blend group-hover:scale-[1.05]'
            }`}
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-sage)]">
            <FallbackIcon className="h-7 w-7" strokeWidth={1.6} />
          </div>
        )}
      </div>

      <span
        className={`text-[13px] tracking-[-0.005em] whitespace-nowrap transition-colors ${
          isActive
            ? 'text-[var(--color-ink)] font-medium underline decoration-[var(--color-ink-muted)] underline-offset-4'
            : 'text-[#2b2c27] group-hover:text-[var(--color-ink)]'
        }`}
      >
        {label}
      </span>
    </button>
  );
}
