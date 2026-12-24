import type { ProjectId } from '../data/projects';
import type { Group } from '../data/stack';

export type Lang = 'en' | 'ca' | 'es';

export interface ProjectText {
  name: string;
  context: string;
  summary: string;
  points: string[];
}

export interface Job {
  /** File name in src/assets/jobs, without the extension. */
  id: 'teixido' | 'voltes';
  role: string;
  company: string;
  dates: string;
  place: string;
  tasks: { icon: 'bot' | 'app' | 'workflow' | 'support' | 'devices' | 'research' | 'repair'; text: string }[];
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    label: string;
    home: string;
    projects: string;
    stack: string;
    experience: string;
    contact: string;
    skip: string;
    language: string;
    theme: string;
    search: string;
  };
  hero: {
    /** Strings are words of the headline. Objects are the small live pictures between them. */
    title: (string | { chip: 'server' | 'agent' })[];
    intro: string;
    cv: string;
    email: string;
    portrait: string;
  };
  projects: {
    title: string;
    intro: string;
    details: string;
    close: string;
    code: string;
    visit: string;
    items: Record<ProjectId, ProjectText>;
  };
  solar: { map: string; year: string; play: string; pause: string; total: string; top: string; source: string; drag: string };
  watch: {
    label: string;
    try: string;
    phrases: { said: string; days: number | null; hour: string | null }[];
    yes: string;
    no: string;
    steps: { understood: string; checked: string; confirmed: string };
    note: string;
  };
  sat: { label: string; broken: string; flips: string; again: string; solved: string; running: string };
  api: { label: string; request: string; response: string };
  stack: { title: string; intro: string; all: string; groups: Record<Group, string>; usedIn: string; filter: string };
  experience: {
    title: string;
    now: string;
    jobs: Job[];
    educationTitle: string;
    education: { title: string; place: string; dates: string }[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  contact: { title: string; text: string; word: string; copy: string; copied: string; cvTitle: string; download: string };
  palette: { title: string; placeholder: string; empty: string; go: string; actions: string; copyEmail: string; cv: string; theme: string };
  notFound: { title: string; text: string; back: string };
}
