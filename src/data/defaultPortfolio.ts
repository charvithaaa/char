import {
  DesktopAssetPaths,
  IconKey,
  Position,
  ProfileData,
  ProjectItem,
  RoomHotspot,
} from '../types/portfolio';

export const ASSETS: DesktopAssetPaths = {
  workIcon: '/src/assets/images/icon_brush_folder_1797949979896.jpg',
  notesIcon: '/src/assets/images/icon_brush_notebook_1797949984052.jpg',
  roomIcon: '/src/assets/images/icon_brush_plant_1797949982953.jpg',
  contactIcon: '/src/assets/images/icon_brush_phone_1797949984467.jpg',
  roomScene: '/src/assets/images/room_studio_scene_1797947420309.jpg',
  meadowPainting: '/src/assets/images/art_brushstrokes_meadow_1797947423200.jpg',
  portrait: '/src/assets/images/me_portrait_strokes_1797949888269.jpg',
  stickyTexture: '/src/assets/images/sticky_paint_tex_1797949984981.jpg',
};

export const DEFAULT_PROFILE: ProfileData = {
  firstName: 'charvitha',
  fullName: 'charvitha',
  tagline: '',
  statement: 'i build thoughtful software & intelligent systems.',
  intro:
    'computer science student passionate about building software and turning ideas into working solutions. this desktop is where i keep the apps, experiments and small things i make.',
  location: 'cs student, b.tech',
  email: 'chervitha@outlook.com',
  phone: '+91 88854 99049',
  availability: 'open to work',
  githubUrl: 'https://github.com/charvithaaa/',
  linkedinUrl: 'https://www.linkedin.com/in/charvithaphani/',
  instagramUrl: '',
  aboutHeading: 'building things that matter.',
  aboutParagraphs: [
    "I'm a Computer Science student passionate about Artificial Intelligence, Machine Learning, and software development.",
    'I enjoy building projects, solving problems, and learning technologies that help turn ideas into useful working solutions.',
  ],
  skillGroups: [
    { index: '01', items: 'Python · Java · JavaScript' },
    { index: '02', items: 'HTML · CSS · React · Flask · Node.js' },
    { index: '03', items: 'MySQL · MongoDB' },
    { index: '04', items: 'AI · ML · NLP · Reinforcement Learning' },
    { index: '05', items: 'DSA · OOP · SDLC' },
  ],
  certifications: [
    {
      number: '01',
      title: 'Python with Machine Learning',
      issuer: 'RVNS Solutions · AICTE',
      date: 'Feb–May 2026',
      url: 'https://charvithaaa.github.io/rvns-certificate.png',
    },
    {
      number: '02',
      title: 'AI/ML Internship',
      issuer: 'InternPe',
      date: 'May–June 2026',
      url: 'https://charvithaaa.github.io/internpe-certificate.png',
    },
    {
      number: '03',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      date: 'December 2025',
      url: 'https://charvithaaa.github.io/intro%20to%20cybersec.pdf',
    },
    {
      number: '04',
      title: 'Networking Basics',
      issuer: 'Cisco Networking Academy',
      date: 'March 2025',
      url: 'https://charvithaaa.github.io/networking%20basics.pdf',
    },
    {
      number: '05',
      title: 'Cyber Job Simulation',
      issuer: 'Deloitte · Forage',
      date: 'December 2025',
      url: 'https://charvithaaa.github.io/cyber%20job.pdf',
    },
    {
      number: '06',
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte · Forage',
      date: 'November 2025',
      url: 'https://charvithaaa.github.io/data%20analyst.pdf',
    },
  ],
  stickyNote: 'make yourself at home. you can move things around.',
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'aeacs-rl',
    title: 'Adaptive Emotion-Aware Coping System',
    shortNote:
      'an AI/ML framework combining NLP-based emotion detection with a Q-learning agent for personalized recommendations.',
    description:
      'An AI/ML framework combining NLP-based emotion detection with a Q-learning reinforcement learning agent to deliver personalized coping recommendations that adapt over time based on user feedback.',
    category: 'ai & ml',
    year: '2026',
    role: 'ai / ml & design',
    tools: ['Python', 'NLP', 'Q-Learning', 'Reinforcement Learning'],
    previewKind: 'aeacs-rl',
    accentHex: '#5c7a61',
    repoUrl: 'https://github.com/charvithaaa/AEACS-RL',
    highlights: [
      'Detects emotional state from short check-in text using keyword & tone scoring.',
      'Selects personalized coping strategies with a Q-learning policy you can reward right here.',
    ],
  },
  {
    id: 'ai-agent-arena',
    title: 'AI Agent Arena',
    shortNote:
      'a real-time full-stack app where AI agents compete using BFS, DFS, A*, and Greedy search algorithms.',
    description:
      'A real-time full-stack application where AI agents compete head-to-head on a grid maze using BFS, DFS, A*, and Greedy best-first search algorithms so you can compare exploration paths and efficiency live.',
    category: 'full-stack',
    year: '2026',
    role: 'full-stack & algorithms',
    tools: ['Python', 'Flask', 'Socket.IO', 'JavaScript', 'Canvas'],
    previewKind: 'agent-arena',
    accentHex: '#b03a35',
    repoUrl: 'https://github.com/charvithaaa/AI-AGENT-ARENA',
    highlights: [
      'Run BFS, DFS, A*, and Greedy search algorithms live across the same maze.',
      'Click cells to draw walls, regenerate obstacles, and compare nodes explored.',
    ],
  },
  {
    id: 'ai-interview-prep',
    title: 'AI Agent Interview Prep Kit',
    shortNote:
      'a full-stack interview prep platform for AI and software engineering candidates.',
    description:
      'A full-stack interview preparation platform designed to help candidates practice and prepare for AI, ML, and software engineering technical interviews with structured topics and recall checks.',
    category: 'full-stack',
    year: '2026',
    role: 'full-stack engineering',
    tools: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    previewKind: 'interview-prep',
    accentHex: '#b58d3d',
    repoUrl: 'https://github.com/charvithaaa/ai-interview-prep',
    highlights: [
      'Filter flashcards across AI/ML, DSA, and Full-Stack engineering topics.',
      'Reveal answers, track ready vs. review cards, and cycle smoothly with one click.',
    ],
  },
];

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    id: 'window',
    label: 'the window',
    xPercent: 16,
    yPercent: 40,
    title: 'daylight & focus',
    note: 'A calm workspace matters when debugging search algorithms or tuning a reinforcement learning loop. Switch between morning, golden hour, and evening above to shift the light.',
  },
  {
    id: 'painting',
    label: 'meadow painting',
    xPercent: 55,
    yPercent: 31,
    title: 'inspiration away from code',
    note: 'Pairing software engineering with visual warmth makes technical work feel approachable, curious, and human.',
  },
  {
    id: 'sofa',
    label: 'reading corner',
    xPercent: 45,
    yPercent: 60,
    title: 'thinking through problems',
    note: 'Most architecture ideas and data-structure breakthroughs happen away from the keyboard — sketching flows by hand with a warm cup nearby.',
  },
  {
    id: 'bookcase',
    label: 'bookcase',
    xPercent: 74,
    yPercent: 55,
    title: 'certifications & milestones',
    note: 'A shelf of continuous learning across AI/ML, data analytics, networking, and cybersecurity.',
    items: [
      'Python with Machine Learning — RVNS Solutions · AICTE',
      'AI/ML Internship — InternPe (2026)',
      'Introduction to Cybersecurity — Cisco Networking Academy',
      'Cyber & Data Analytics Job Simulations — Deloitte · Forage',
    ],
  },
  {
    id: 'desk',
    label: 'study desk',
    xPercent: 93,
    yPercent: 52,
    title: 'currently building',
    note: 'Working across Python, Flask, React, TypeScript, and MongoDB — exploring NLP, Q-learning, and interactive full-stack apps.',
  },
];

export const ICON_META: Record<IconKey, { label: string; image: string; alt: string }> = {
  work: {
    label: 'projects',
    image: ASSETS.workIcon,
    alt: 'Impressionistic painted green folder holding papers',
  },
  room: {
    label: 'my room',
    image: ASSETS.roomIcon,
    alt: 'Impressionistic painted terracotta potted houseplant',
  },
  notes: {
    label: 'about',
    image: ASSETS.notesIcon,
    alt: 'Impressionistic painted floral sketchbook with pencil',
  },
  contact: {
    label: 'contact',
    image: ASSETS.contactIcon,
    alt: 'Impressionistic painted crimson rotary telephone',
  },
};

export function getInitialPolaroidPosition(width: number, height: number): Position {
  const safeW = Math.max(width, 1024);
  const safeH = Math.max(height, 680);
  return {
    x: Math.max(24, Math.round(safeW * 0.032)),
    y: Math.max(58, Math.round(safeH * 0.11)),
  };
}

export function getInitialStickyPosition(width: number, height: number): Position {
  const safeW = Math.max(width, 1024);
  const safeH = Math.max(height, 680);
  return {
    x: Math.round(safeW * 0.34),
    y: Math.max(50, Math.round(safeH * 0.095)),
  };
}

export function getInitialHelloPosition(width: number, height: number): Position {
  const safeW = Math.max(width, 1024);
  const safeH = Math.max(height, 680);
  const cardW = Math.min(540, Math.round(safeW * 0.44));
  return {
    x: Math.max(300, Math.min(safeW - cardW - 260, Math.round(safeW * 0.36))),
    y: Math.max(250, Math.min(safeH - 310, Math.round(safeH * 0.44))),
  };
}

export function getInitialIconPositions(width: number, height: number): Record<IconKey, Position> {
  const safeW = Math.max(width, 1024);
  const safeH = Math.max(height, 680);
  const col1 = Math.max(safeW - 270, Math.round(safeW * 0.77));
  const col2 = Math.max(safeW - 144, Math.round(safeW * 0.875));
  const row1 = Math.max(76, Math.round(safeH * 0.12));
  const row2 = Math.max(236, Math.round(safeH * 0.35));

  return {
    work: { x: col1, y: row1 },
    notes: { x: col2, y: row1 + 24 },
    room: { x: col1 - 4, y: row2 },
    contact: { x: col2, y: row2 + 28 },
  };
}
