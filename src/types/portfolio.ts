export type WindowId = 'work' | 'notes' | 'room' | 'contact' | 'customize' | 'project';

export type ProjectCategory = 'all' | 'ai & ml' | 'full-stack' | 'experiments';

export type PreviewKind =
  | 'aeacs-rl'
  | 'agent-arena'
  | 'interview-prep'
  | 'brushstrokes'
  | 'blooms'
  | 'radio'
  | 'fieldnotes'
  | 'room-study';

export interface ProjectItem {
  id: string;
  title: string;
  shortNote: string;
  description: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  role: string;
  tools: string[];
  previewKind: PreviewKind;
  accentHex: string;
  thumbnailUrl?: string;
  repoUrl?: string;
  liveUrl?: string;
  highlights: string[];
}

export interface SkillGroup {
  index: string;
  items: string;
}

export interface CertificationItem {
  number: string;
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export interface RoomHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  title: string;
  note: string;
  items?: string[];
}

export interface ProfileData {
  firstName: string;
  fullName: string;
  tagline: string;
  statement: string;
  intro: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  skillGroups: SkillGroup[];
  certifications: CertificationItem[];
  stickyNote: string;
}

export interface Position {
  x: number;
  y: number;
}

export type IconKey = 'work' | 'notes' | 'room' | 'contact';

export interface VoicemailMessage {
  id: string;
  from: string;
  email: string;
  message: string;
  createdAt: string;
  durationSec: number;
}

export type RoomLighting = 'morning' | 'golden' | 'evening';

export interface DesktopAssetPaths {
  workIcon: string;
  notesIcon: string;
  roomIcon: string;
  contactIcon: string;
  roomScene: string;
  meadowPainting: string;
  portrait: string;
  stickyTexture: string;
}
