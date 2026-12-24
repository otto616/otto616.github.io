// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://otto616.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ca', 'es'],
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ca: 'ca', es: 'es' } },
    }),
  ],
});
