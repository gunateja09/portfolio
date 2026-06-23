/** Shared data models + content for the portfolio sections. */

export interface Tech {
  name: string;
  tag: string;
  /** Raw inline SVG markup (bypassed through DomSanitizer where rendered). */
  svg: string;
}

export interface Project {
  title: string;
  type: string;
  glyph: string;
  bannerClass: string;
  description: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
}

export interface TimelineEntry {
  date: string;
  role: string;
  company: string;
  description: string;
}

export const TECH_STACK: Tech[] = [
  { name: 'Java', tag: 'Core Language', svg: '<svg viewBox="0 0 24 24" fill="#f89820"><path d="M8.85 18.6s-.92.54.65.71c1.9.22 2.87.19 4.96-.21 0 0 .55.35 1.32.65-4.71 2.02-10.67-.12-6.93-1.15zM8.28 16.2s-1.03.76.54.92c2.03.2 3.64.22 6.4-.32 0 0 .38.39.99.6-5.69 1.67-12.04.13-7.93-1.2zM13.12 12.1c1.16 1.33-.3 2.53-.3 2.53s2.94-1.52 1.59-3.42c-1.26-1.77-2.23-2.65 3.01-5.69 0 0-8.22 2.05-4.3 6.58zM18.4 20.36s.68.56-.75.99c-2.72.82-11.32 1.07-13.71.03-.86-.37.75-.9 1.26-1 .53-.11.83-.09.83-.09-.96-.67-6.18 1.32-2.66 1.89 9.6 1.56 17.5-.7 15.03-1.82zM9.29 13.71s-4.37 1.04-1.55 1.42c1.19.16 3.57.12 5.78-.06 1.81-.15 3.63-.48 3.63-.48s-.64.27-1.1.59c-4.44 1.17-13.02.62-10.55-.57 2.09-1.01 3.79-.9 3.79-.9zM16.71 17.86c4.51-2.35 2.43-4.6.97-4.29-.36.07-.51.14-.51.14s.13-.2.37-.28c2.76-.97 4.88 2.86-.93 4.57 0 0 .07-.06.1-.14zM14.4.96s2.5 2.5-2.37 6.34c-3.9 3.09-.89 4.85 0 6.86-2.28-2.06-3.95-3.87-2.83-5.55C10.85 6.13 15.42 4.93 14.4.96zM9.73 23.91c4.33.28 10.98-.15 11.13-2.2 0 0-.3.78-3.58 1.39-3.7.69-8.26.61-10.96.17 0 0 .55.46 3.41.64z"/></svg>' },
  { name: 'Spring Boot', tag: 'Backend', svg: '<svg viewBox="0 0 24 24" fill="#6db33f"><path d="M20.59 3.42a10.6 10.6 0 0 1-1.27 2.24A11.95 11.95 0 1 0 3.14 22.4l.44.39.07.06a11.92 11.92 0 0 0 7.94 2.13l.06-.4c-3.66.04-6.5-2.06-6.5-2.06 5.07 1.67 8.96.49 8.96.49l.07-.02a8.7 8.7 0 0 0 3.2-1.43c2.59-1.9 4.06-4.86 4.06-8.05 0-1.66-.4-2.98-.65-4.18-.5-2.34.65-4.84 1.4-5.91zm-3.07 14.4c-2.4 3.2-7.55 2.12-10.84 2.27 0 0-.59.03-1.18.13 0 0 .22-.1.51-.2 2.37-.83 3.5-.99 4.94-1.74 2.71-1.38 5.4-4.41 5.96-7.55-1.04 3.04-4.2 5.66-7.07 6.72-1.97.73-5.53 1.43-5.53 1.43l-.14-.08c-2.42-1.18-2.5-6.43 1.9-8.12 1.93-.74 3.78-.33 5.86-.83 2.22-.53 4.8-2.2 5.84-4.38 1.17 3.48 2.58 8.92-.25 12.45z"/></svg>' },
  { name: 'Angular', tag: 'Frontend', svg: '<svg viewBox="0 0 24 24" fill="#dd0031"><path d="M12 2.5 2.5 5.9l1.45 12.6L12 22.5l8.05-4L21.5 5.9 12 2.5zm0 2.2 6.3 14.1h-2.35l-1.27-3.17H9.32L8.05 18.8H5.7L12 4.7zm1.83 8.97L12 9.27l-1.83 4.4h3.66z"/></svg>' },
  { name: 'TypeScript', tag: 'Language', svg: '<svg viewBox="0 0 24 24" fill="#3178c6"><path d="M1.5 1.5h21v21h-21v-21zm11.97 11.2v-1.7H6.3v1.7h2.6v7.3h2.04v-7.3h2.53zm.55 7.05c.33.17.72.3 1.17.39.45.08.92.13 1.42.13.48 0 .95-.05 1.39-.14.44-.1.83-.25 1.16-.46.33-.22.6-.5.78-.85.2-.35.29-.78.29-1.3 0-.37-.06-.7-.17-.98a2.3 2.3 0 0 0-.5-.75 3.7 3.7 0 0 0-.8-.6c-.3-.17-.65-.34-1.04-.5a8.7 8.7 0 0 1-.76-.34 2.4 2.4 0 0 1-.5-.32.97.97 0 0 1-.27-.34.93.93 0 0 1-.08-.4c0-.13.03-.25.1-.36a.85.85 0 0 1 .28-.27c.12-.08.27-.14.45-.18.18-.05.38-.07.6-.07.17 0 .34.01.52.04.18.02.36.06.55.12.18.05.36.12.53.2.17.09.33.19.47.3v-1.9a4.7 4.7 0 0 0-.96-.25 7.9 7.9 0 0 0-1.2-.08c-.48 0-.94.05-1.38.16-.43.1-.81.26-1.14.48-.33.22-.59.5-.78.85-.19.34-.29.76-.29 1.24 0 .61.18 1.13.53 1.56.35.43.89.79 1.6 1.09.3.12.57.24.83.36.25.12.47.24.65.37.18.13.32.27.43.43.1.15.15.33.15.53 0 .12-.03.24-.09.34a.79.79 0 0 1-.27.28c-.12.08-.27.14-.45.18-.18.05-.4.07-.64.07-.41 0-.81-.07-1.21-.21a3.6 3.6 0 0 1-1.12-.65v2.04z"/></svg>' },
  { name: 'PostgreSQL', tag: 'Database', svg: '<svg viewBox="0 0 24 24" fill="#336791"><path d="M17.35 2.6c-1.08 0-2.02.16-2.78.4a9.6 9.6 0 0 0-2.6-.34c-1.06-.02-1.97.21-2.72.6-.74-.26-2.02-.62-3.32-.55-.9.05-1.9.32-2.62 1.12C2.0 4.6 1.6 5.85 1.7 7.5c.1 1.6.55 3.7 1.2 5.55.33.92.68 1.72 1.07 2.32.34.53.82 1.05 1.5 1.08.48.02.86-.2 1.16-.5.22.27.5.5.86.6.4.1.83.06 1.27-.08.01.4.03.78.05 1.1.04.5.1.95.27 1.34.05.13.27.55.5.78.24.23.66.5 1.22.4.4-.07.74-.3.96-.7.21-.4.32-.95.4-1.7.06-.5.12-1.15.16-1.9.34.1.74.15 1.18.13.9-.04 1.92-.27 2.62-.95.6-.58.96-1.46 1.1-2.86.04-.04.08-.07.12-.12.4-.48.6-1.04.74-1.6.13-.55.2-1.13.25-1.6.02-.24.04-.46.05-.65.18-.32.4-.85.45-1.55.04-.5-.02-1.1-.28-1.68-.36-.8-1.04-1.4-1.95-1.78a5.3 5.3 0 0 0-2.05-.4z"/></svg>' },
  { name: 'MongoDB', tag: 'Database', svg: '<svg viewBox="0 0 24 24" fill="#47a248"><path d="M12 2c.5 3.5 3.5 6 5 8.5 1.8 3 1.3 7-1.5 9.5-.7.6-1.4 1.2-1.8 2h-.8c-.1-.6-.3-1.2-.5-1.7-.6-.4-1.2-.9-1.7-1.5-2-2.3-2.6-5.8-1.4-8.6C9.5 7.6 11 5 11.6 2.3c.1-.1.3-.2.4-.3z"/></svg>' },
  { name: 'WebSockets', tag: 'Real-Time', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#2997ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M5 12l4-4M5 12l4 4M19 12l-4-4M19 12l-4 4"/></svg>' },
  { name: 'Docker', tag: 'DevOps', svg: '<svg viewBox="0 0 24 24" fill="#2496ed"><path d="M13.98 11.08h2.12a.19.19 0 0 0 .19-.18V9.01a.19.19 0 0 0-.19-.19h-2.12a.18.18 0 0 0-.18.19v1.89c0 .1.08.18.18.18m-2.95-5.43h2.12c.1 0 .18-.09.18-.19V3.58a.19.19 0 0 0-.18-.19h-2.12a.18.18 0 0 0-.19.19v1.88c0 .1.09.19.19.19m0 2.71h2.12a.19.19 0 0 0 .18-.18V6.29a.19.19 0 0 0-.18-.18h-2.12a.18.18 0 0 0-.19.18v1.89c0 .1.09.18.19.18m-2.93 0h2.12a.18.18 0 0 0 .18-.18V6.29a.18.18 0 0 0-.18-.18H8.1a.19.19 0 0 0-.19.18v1.89c0 .1.09.18.19.18m0 2.72h2.12a.18.18 0 0 0 .18-.18V9.01a.18.18 0 0 0-.18-.19H8.1a.19.19 0 0 0-.19.19v1.89c0 .1.09.18.19.18M5.18 10.9h2.11a.19.19 0 0 0 .19-.18V9.01a.19.19 0 0 0-.19-.19H5.18a.18.18 0 0 0-.18.19v1.89c0 .1.08.18.18.18M23.76 9.9c-.06-.05-.67-.51-1.95-.51-.34 0-.68.03-1.01.09-.25-1.7-1.65-2.53-1.72-2.57l-.34-.2-.23.33c-.28.44-.49.94-.6 1.45-.23.97-.09 1.88.4 2.66-.59.33-1.54.41-1.73.42H1.71a.71.71 0 0 0-.71.71 10.7 10.7 0 0 0 .65 3.81c.51 1.34 1.27 2.33 2.26 2.94 1.11.68 2.92 1.07 4.97 1.07.92 0 1.85-.08 2.77-.25a11.6 11.6 0 0 0 3.62-1.31 9.96 9.96 0 0 0 2.47-2.02c1.18-1.34 1.88-2.83 2.4-4.15h.21c1.37 0 2.21-.55 2.68-1 .31-.3.55-.66.71-1.07l.1-.29z"/></svg>' },
  { name: 'Git', tag: 'Version Control', svg: '<svg viewBox="0 0 24 24" fill="#f05032"><path d="M23.55 11.23 12.77.45a1.53 1.53 0 0 0-2.16 0L8.37 2.68l2.84 2.84a1.82 1.82 0 0 1 2.3 2.32l2.73 2.74a1.82 1.82 0 1 1-1.1 1.03l-2.55-2.55v6.71a1.82 1.82 0 1 1-1.5-.05V8.95a1.82 1.82 0 0 1-.99-2.39L7.4 3.76.45 10.71a1.53 1.53 0 0 0 0 2.16l10.78 10.78a1.53 1.53 0 0 0 2.16 0l10.16-10.16a1.53 1.53 0 0 0 0-2.16z"/></svg>' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Real-Time Chat App',
    type: 'Real-Time Messaging',
    glyph: '💬',
    bannerClass: 'banner-chat',
    description:
      'A mini Slack clone with channels, direct messages, typing indicators, and instant delivery powered by WebSockets — backed by secure JWT authentication.',
    tags: ['Spring Boot', 'Angular', 'WebSockets', 'PostgreSQL', 'JWT Auth'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Live Analytics Dashboard',
    type: 'Live Analytics',
    glyph: '📊',
    bannerClass: 'banner-dash',
    description:
      'An admin panel streaming live charts and metrics in real time, with CSV upload for bulk data ingestion and a flexible document store for fast querying.',
    tags: ['Spring Boot', 'Angular', 'MongoDB', 'WebSockets', 'CSV Upload'],
    demoUrl: '#',
    githubUrl: '#',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    date: '2023 — Present',
    role: 'Senior Full-Stack Developer',
    company: 'Tech Company Inc. · Remote',
    description:
      'Lead development of real-time collaboration features using Spring Boot and Angular. Architected WebSocket infrastructure serving thousands of concurrent users and mentored junior engineers.',
  },
  {
    date: '2021 — 2023',
    role: 'Full-Stack Java Developer',
    company: 'Software Solutions Ltd. · Hybrid',
    description:
      'Built and maintained microservices with Spring Boot and PostgreSQL, and delivered responsive Angular dashboards. Reduced API response times by 40% through query and caching optimizations.',
  },
  {
    date: '2019 — 2021',
    role: 'Junior Software Engineer',
    company: 'Startup Studio · On-site',
    description:
      'Developed RESTful APIs and contributed to front-end features. Gained hands-on experience with Docker, Git workflows, and agile delivery in a fast-paced environment.',
  },
];
