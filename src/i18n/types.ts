import type { ImageMetadata } from 'astro';

export type Lang = 'en' | 'ca' | 'es';

export interface Link {
  label: string;
  href: string;
}

export interface FeaturedProject {
  name: string;
  image: ImageMetadata;
  alt: string;
  context: string;
  summary: string;
  points: string[];
  stack: string[];
  links: Link[];
}

export interface SmallProject {
  name: string;
  summary: string;
  stack: string;
  link?: Link;
}

export interface Job {
  role: string;
  company: string;
  dates: string;
  place: string;
  points: string[];
}

export interface Content {
  /** Shown in the browser tab and in search results. */
  meta: { title: string; description: string };
  nav: { label: string; work: string; experience: string; contact: string; skip: string; language: string };
  hero: { title: string; intro: string; cv: string; email: string; photoAlt: string };
  work: { title: string; featured: FeaturedProject[]; moreTitle: string; more: SmallProject[] };
  demo: {
    title: string;
    intro: string;
    toolLabel: string;
    tools: { summarize: string; titles: string; hashtags: string; translate: string };
    inputLabel: string;
    placeholder: string;
    sampleButton: string;
    sample: string;
    submit: string;
    copy: string;
    copied: string;
    result: string;
    status: {
      tooShort: string;
      working: string;
      waking: string;
      rateLimited: string;
      timeout: string;
      failed: string;
    };
  };
  experience: {
    title: string;
    jobs: Job[];
    educationTitle: string;
    education: { title: string; place: string; dates: string }[];
    languagesTitle: string;
    languages: string[];
    skillsTitle: string;
    skills: { name: string; items: string }[];
  };
  contact: { title: string; text: string; copyEmail: string; copied: string; cv: string };
  notFound: { title: string; text: string; back: string };
}
