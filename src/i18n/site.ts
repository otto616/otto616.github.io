import type { Lang } from './types';

export const email = 'ottobielrodenas@gmail.com';
export const github = 'https://github.com/otto616';
export const linkedin = 'https://www.linkedin.com/in/otto616';
export const apiUrl = 'https://ai-creator-api.onrender.com';
/** The API fails while its Hugging Face account has no credits. Turn on once the four tools answer. */
export const demoEnabled: boolean = false;

export const languages: Record<Lang, { name: string; path: string; cv: string }> = {
  en: { name: 'English', path: '/', cv: '/cv_otto_en.pdf' },
  ca: { name: 'Català', path: '/ca/', cv: '/cv_otto_ca.pdf' },
  es: { name: 'Español', path: '/es/', cv: '/cv_otto_es.pdf' },
};

export const repos = {
  watt: 'https://github.com/otto616/WattPerWeather',
  voice: 'https://github.com/EliasBalcells/reto_vallcompanys',
  onTrack: 'https://github.com/otto616/onTrack',
  epis: 'https://github.com/sergibarios/gestioepis',
  api: 'https://github.com/otto616/ai-creator-api',
  sat: 'https://github.com/otto616/SolverRace',
  dealHunter: 'https://github.com/DealHunterOrgan/DealHunter',
};
