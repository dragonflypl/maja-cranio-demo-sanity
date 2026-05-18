// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://sanity-demo.pages.dev', // PW: podmień na realny URL po deploy
  integrations: [
    react(),
    sanity({
      projectId: '9hhguq8x',
      dataset: 'production',
      useCdn: false,
      studioBasePath: '/admin',
    }),
  ],
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
