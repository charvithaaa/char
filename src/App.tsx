import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  getInitialHelloPosition,
  getInitialIconPositions,
  getInitialPolaroidPosition,
  getInitialStickyPosition,
  ICON_META,
} from './data/defaultPortfolio';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  IconKey,
  Position,
  ProfileData,
  ProjectItem,
  RoomLighting,
  VoicemailMessage,
  WindowId,
} from './types/portfolio';
import { DesktopIcon } from './components/DesktopIcon';
import { DraggableWindow } from './components/DraggableWindow';
import { StickyNote } from './components/StickyNote';
import { PolaroidPortrait } from './components/PolaroidPortrait';
import { HelloWindow } from './components/HelloWindow';
import { WorkWindow } from './components/windows/WorkWindow';
import { ProjectPreviewWindow } from './components/windows/ProjectPreviewWindow';
import { RoomWindow } from './components/windows/RoomWindow';
import { NotesWindow } from './components/windows/NotesWindow';
import { ContactWindow } from './components/windows/ContactWindow';
import { CustomizeWindow } from './components/windows/CustomizeWindow';

const ICON_KEYS: IconKey[] = ['work', 'notes', 'room', 'contact'];

const WINDOW_WIDTHS: Record<WindowId, number> = {
  work: 740,
  project: 800,
  room: 760,
  notes: 680,
  contact: 620,
  customize: 620,
};

function getInitialWindowPosition(id: WindowId, openCount: number): Position {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const w = Math.min(WINDOW_WIDTHS[id], vw - 48);
  const cascade = (openCount % 4) * 26;
  const x = Math.max(24, Math.round((vw - w) / 2) + cascade - 20);
  const y = Math.max(44, Math.min(vh - 360, 56 + cascade));
  return { x, y };
}

export default function App() {
  const [profile, setProfile] = useLocalStorage<ProfileData>(
    'charvitha_portfolio_profile_v6',
    DEFAULT_PROFILE
  );
  const [projects, setProjects] = useLocalStorage<ProjectItem[]>(
    'charvitha_portfolio_projects_v2',
    DEFAULT_PROJECTS
  );
  const [voicemails, setVoicemails] = useLocalStorage<VoicemailMessage[]>(
    'charvitha_portfolio_voicemails_v2',
    []
  );
  const [iconPositions, setIconPositions] = useLocalStorage<Record<IconKey, Position>>(
    'charvitha_portfolio_icons_v4',
    getInitialIconPositions(
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      typeof window !== 'undefined' ? window.innerHeight : 800
    )
  );
  const [stickyPos, setStickyPos] = useLocalStorage<Position>(
    'charvitha_portfolio_sticky_v4',
    getInitialStickyPosition(
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      typeof window !== 'undefined' ? window.innerHeight : 800
    )
  );
  const [polaroidPos, setPolaroidPos] = useLocalStorage<Position>(
    'charvitha_portfolio_polaroid_v3',
    getInitialPolaroidPosition(
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      typeof window !== 'undefined' ? window.innerHeight : 800
    )
  );
  const [helloPos, setHelloPos] = useLocalStorage<Position>(
    'charvitha_portfolio_hello_v1',
    getInitialHelloPosition(
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      typeof window !== 'undefined' ? window.innerHeight : 800
    )
  );

  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 860 : false
  );
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [windowPositions, setWindowPositions] = useState<Partial<Record<WindowId, Position>>>({});
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [roomLighting, setRoomLighting] = useState<RoomLighting>('golden');

  // Interactive desk layer stacking
  const [deskZ, setDeskZ] = useState({
    me: 12,
    sticky: 13,
    hello: 14,
    work: 15,
    notes: 16,
    room: 17,
    contact: 18,
  });
  const [zTick, setZTick] = useState(20);

  const bringDeskForward = useCallback((key: keyof typeof deskZ) => {
    setZTick((curr) => {
      const next = curr + 1;
      setDeskZ((prev) => ({ ...prev, [key]: Math.min(next, 55) }));
      return next >= 54 ? 20 : next;
    });
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 860);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => [...prev.filter((w) => w !== id), id]);
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => {
      if (prev.includes(id)) {
        return [...prev.filter((w) => w !== id), id];
      }
      setWindowPositions((positions) => {
        if (positions[id]) return positions;
        return {
          ...positions,
          [id]: getInitialWindowPosition(id, prev.length),
        };
      });
      return [...prev, id];
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openWindows.length > 0) {
        closeWindow(openWindows[openWindows.length - 1]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openWindows, closeWindow]);

  const handleIconMove = useCallback(
    (id: IconKey, pos: Position) => {
      setIconPositions((prev) => ({ ...prev, [id]: pos }));
    },
    [setIconPositions]
  );

  const handleWindowMove = useCallback((id: WindowId, pos: Position) => {
    setWindowPositions((prev) => ({ ...prev, [id]: pos }));
  }, []);

  const handleSelectProject = useCallback(
    (project: ProjectItem) => {
      setSelectedProjectId(project.id);
      openWindow('project');
    },
    [openWindow]
  );

  const handleTidyDesktop = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    setIconPositions(getInitialIconPositions(w, h));
    setStickyPos(getInitialStickyPosition(w, h));
    setPolaroidPos(getInitialPolaroidPosition(w, h));
    setHelloPos(getInitialHelloPosition(w, h));
    const resetWinPos: Partial<Record<WindowId, Position>> = {};
    openWindows.forEach((winId, idx) => {
      resetWinPos[winId] = getInitialWindowPosition(winId, idx);
    });
    setWindowPositions(resetWinPos);
  }, [openWindows, setIconPositions, setStickyPos, setPolaroidPos, setHelloPos]);

  const handleResetAll = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    setProfile(DEFAULT_PROFILE);
    setProjects(DEFAULT_PROJECTS);
    setVoicemails([]);
    setIconPositions(getInitialIconPositions(w, h));
    setStickyPos(getInitialStickyPosition(w, h));
    setPolaroidPos(getInitialPolaroidPosition(w, h));
    setHelloPos(getInitialHelloPosition(w, h));
    setSelectedProjectId(null);
  }, [setProfile, setProjects, setVoicemails, setIconPositions, setStickyPos, setPolaroidPos, setHelloPos]);

  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) ?? projects[0] ?? null;

  return (
    <div className="desk-canvas relative min-h-screen w-full overflow-hidden text-[var(--color-ink)]">
      {/* Desktop: pure airy canvas with floating macOS windows, dappled sticky note, and chunky painted icons */}
      {!isMobile && (
        <>
          <PolaroidPortrait
            caption={profile.firstName}
            position={polaroidPos}
            zIndex={deskZ.me}
            onMove={setPolaroidPos}
            onOpenAbout={() => openWindow('notes')}
            onBringForward={() => bringDeskForward('me')}
          />

          <StickyNote
            text={profile.stickyNote}
            position={stickyPos}
            zIndex={deskZ.sticky}
            onChange={(stickyNote) => setProfile((prev) => ({ ...prev, stickyNote }))}
            onMove={setStickyPos}
            onBringForward={() => bringDeskForward('sticky')}
          />

          <HelloWindow
            name={profile.fullName}
            statement={profile.statement}
            intro={profile.intro}
            position={helloPos}
            zIndex={deskZ.hello}
            onMove={setHelloPos}
            onBringForward={() => bringDeskForward('hello')}
            onOpenWindow={openWindow}
          />

          {ICON_KEYS.map((key) => (
            <DesktopIcon
              key={key}
              id={key}
              label={ICON_META[key].label}
              image={ICON_META[key].image}
              alt={ICON_META[key].alt}
              position={iconPositions[key]}
              isActive={openWindows.includes(key)}
              isMobileLayout={false}
              onMove={handleIconMove}
              onOpen={openWindow}
              onBringForward={() => bringDeskForward(key)}
              zIndex={deskZ[key]}
            />
          ))}
        </>
      )}

      {/* Mobile / Narrow Tablet clean stacked desktop */}
      {isMobile && (
        <main className="mx-auto flex min-h-screen max-w-lg flex-col gap-5 px-4 pt-6 pb-20">
          <div className="grid grid-cols-[1.05fr_0.95fr] items-start gap-4">
            <PolaroidPortrait
              caption={profile.firstName}
              position={polaroidPos}
              zIndex={1}
              isMobile
              onMove={setPolaroidPos}
              onOpenAbout={() => openWindow('notes')}
              onBringForward={() => {}}
            />
            <div className="pt-4">
              <StickyNote
                text={profile.stickyNote}
                position={stickyPos}
                zIndex={2}
                isMobile
                onChange={(stickyNote) => setProfile((prev) => ({ ...prev, stickyNote }))}
                onMove={setStickyPos}
                onBringForward={() => {}}
              />
            </div>
          </div>

          <HelloWindow
            name={profile.fullName}
            statement={profile.statement}
            intro={profile.intro}
            position={helloPos}
            zIndex={1}
            isMobile
            onMove={setHelloPos}
            onBringForward={() => {}}
            onOpenWindow={openWindow}
          />

          <div className="grid grid-cols-2 gap-3 pt-1">
            {ICON_KEYS.map((key) => (
              <DesktopIcon
                key={key}
                id={key}
                label={ICON_META[key].label}
                image={ICON_META[key].image}
                alt={ICON_META[key].alt}
                position={iconPositions[key]}
                isActive={openWindows.includes(key)}
                isMobileLayout
                onMove={handleIconMove}
                onOpen={openWindow}
                onBringForward={() => {}}
                zIndex={1}
              />
            ))}
          </div>
        </main>
      )}

      {/* Floating OS Windows */}
      {openWindows.map((winId, stackIdx) => {
        const zIndex = 80 + stackIdx * 2;
        const isTop = stackIdx === openWindows.length - 1;
        const pos = windowPositions[winId] ?? getInitialWindowPosition(winId, stackIdx);

        if (winId === 'work') {
          return (
            <DraggableWindow
              key={winId}
              id={winId}
              title="projects"
              position={pos}
              width={WINDOW_WIDTHS.work}
              zIndex={zIndex}
              isTop={isTop}
              isMobile={isMobile}
              onFocus={focusWindow}
              onMove={handleWindowMove}
              onClose={closeWindow}
            >
              <WorkWindow projects={projects} onSelectProject={handleSelectProject} />
            </DraggableWindow>
          );
        }

        if (winId === 'project' && selectedProject) {
          return (
            <DraggableWindow
              key={winId}
              id={winId}
              title={selectedProject.title}
              position={pos}
              width={WINDOW_WIDTHS.project}
              zIndex={zIndex}
              isTop={isTop}
              isMobile={isMobile}
              onFocus={focusWindow}
              onMove={handleWindowMove}
              onClose={closeWindow}
            >
              <ProjectPreviewWindow
                project={selectedProject}
                onBackToWork={() => openWindow('work')}
                onOpenRoom={(light) => {
                  if (light) setRoomLighting(light);
                  openWindow('room');
                }}
              />
            </DraggableWindow>
          );
        }

        if (winId === 'room') {
          return (
            <DraggableWindow
              key={winId}
              id={winId}
              title="my room"
              position={pos}
              width={WINDOW_WIDTHS.room}
              zIndex={zIndex}
              isTop={isTop}
              isMobile={isMobile}
              onFocus={focusWindow}
              onMove={handleWindowMove}
              onClose={closeWindow}
            >
              <RoomWindow lighting={roomLighting} onChangeLighting={setRoomLighting} />
            </DraggableWindow>
          );
        }

        if (winId === 'notes') {
          return (
            <DraggableWindow
              key={winId}
              id={winId}
              title="about"
              position={pos}
              width={WINDOW_WIDTHS.notes}
              zIndex={zIndex}
              isTop={isTop}
              isMobile={isMobile}
              onFocus={focusWindow}
              onMove={handleWindowMove}
              onClose={closeWindow}
            >
              <NotesWindow
                profile={profile}
                onOpenContact={() => openWindow('contact')}
              />
            </DraggableWindow>
          );
        }

        if (winId === 'contact') {
          return (
            <DraggableWindow
              key={winId}
              id={winId}
              title="contact"
              position={pos}
              width={WINDOW_WIDTHS.contact}
              zIndex={zIndex}
              isTop={isTop}
              isMobile={isMobile}
              onFocus={focusWindow}
              onMove={handleWindowMove}
              onClose={closeWindow}
            >
              <ContactWindow
                profile={profile}
                voicemails={voicemails}
                onAddVoicemail={(msg) => setVoicemails((prev) => [msg, ...prev])}
                onDeleteVoicemail={(id) =>
                  setVoicemails((prev) => prev.filter((item) => item.id !== id))
                }
              />
            </DraggableWindow>
          );
        }

        if (winId === 'customize') {
          return (
            <DraggableWindow
              key={winId}
              id={winId}
              title="customize"
              position={pos}
              width={WINDOW_WIDTHS.customize}
              zIndex={zIndex}
              isTop={isTop}
              isMobile={isMobile}
              onFocus={focusWindow}
              onMove={handleWindowMove}
              onClose={closeWindow}
            >
              <CustomizeWindow
                profile={profile}
                projects={projects}
                onUpdateProfile={setProfile}
                onUpdateProjects={setProjects}
                onResetAll={handleResetAll}
              />
            </DraggableWindow>
          );
        }

        return null;
      })}

      {/* Whisper-quiet bottom desktop controls */}
      <footer className="fixed inset-x-0 bottom-0 z-[60] flex items-center justify-end gap-5 px-6 py-4 text-xs text-[var(--color-ink-muted)] pointer-events-none">
        <button
          type="button"
          onClick={() => openWindow('customize')}
          className="pointer-events-auto transition-colors hover:text-[var(--color-ink)]"
        >
          edit details
        </button>
        <button
          type="button"
          onClick={handleTidyDesktop}
          className="pointer-events-auto transition-colors hover:text-[var(--color-ink)]"
        >
          tidy up
        </button>
      </footer>
    </div>
  );
}
