import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { plPLLocale } from '@sanity/locale-pl-pl';
import { schemaTypes } from './schemas';

export default defineConfig({
  name: 'maja-cranio-demo',
  title: 'Maja Cranio Demo',

  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || '9hhguq8x',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    plPLLocale(),
  ],

  schema: {
    types: schemaTypes,
  },
});
