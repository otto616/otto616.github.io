import type { Lang } from './types';

export const email = 'ottobielrodenas@gmail.com';
export const github = 'https://github.com/otto616';
export const linkedin = 'https://www.linkedin.com/in/otto616';

export const languages: Record<Lang, { name: string; path: string; cv: string }> = {
  en: { name: 'English', path: '/', cv: '/cv_otto_en.pdf' },
  ca: { name: 'Català', path: '/ca/', cv: '/cv_otto_ca.pdf' },
  es: { name: 'Español', path: '/es/', cv: '/cv_otto_es.pdf' },
};
