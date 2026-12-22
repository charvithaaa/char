import { useRef, useState } from 'react';
import { ASSETS } from '../data/defaultPortfolio';
import { Position } from '../types/portfolio';

interface StickyNoteProps {
  text: string;
  position: Position;
  zIndex: number;
  isMobile?: boolean;
  onChange: (text: string) => void;
  onMove: (pos: Position) => void;
  onBringForward: () => void;
}

export function StickyNote({
  text,
  position,
  zIndex,
  isMobile = false,
  onChange,
  onMove,
  onBringForward,
}: StickyNoteProps) {
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || e.button !== 0) return;
    if ((e.target as HTMLElement).tagName === 'TEXTAREA') {
      onBringForward();
      return;
    }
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

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    const nextX = Math.max(12, Math.min(window.innerWidth - 200, state.origX + dx));
    const nextY = Math.max(16, Math.min(window.innerHeight - 130, state.origY + dy));
    onMove({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    dragRef.current = null;
    setDragging(false);
  };

  const containerStyle = isMobile
    ? {
        backgroundImage: `url("${ASSETS.stickyTexture}")`,
        backgroundSize: 'cover',
        transform: 'rotate(1.8deg)',
      }
    : {
        position: 'fixed' as const,
        left: 0,
        top: 0,
        backgroundImage: `url("${ASSETS.stickyTexture}")`,
        backgroundSize: 'cover',
        transform: `translate3d(${position.x}px, ${position.y}px, 0) rotate(${dragging ? '0.8deg' : '2.2deg'}) ${dragging ? 'scale(1.03)' : 'scale(1)'}`,
        zIndex,
        touchAction: 'none' as const,
      };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={containerStyle}
      className={`rounded-[3px] bg-[#f7ebb1] p-4 note-shadow transition-transform ${
        isMobile ? 'w-full' : 'w-[186px]'
      } ${dragging ? 'cursor-grabbing duration-0' : 'cursor-grab duration-150'}`}
    >
      <textarea
        value={text}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        aria-label="sticky note"
        className="w-full resize-none bg-transparent text-[15px] font-medium leading-[1.35] tracking-[-0.01em] text-[#2a2820] placeholder:text-[#6e6440] focus:outline-none"
      />
    </div>
  );
}
