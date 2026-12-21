import { defineConfig } from 'eslint/config';
import svelte from 'eslint-plugin-svelte';
import jsdoc from 'eslint-plugin-jsdoc';

import shared from '../jsdoc/shared.js';
import { svelteFiles } from '../shared/files.js';

export default defineConfig(
   {
      name: 'typhonjs/svelte',
      files: svelteFiles,
      extends: [svelte.configs.recommended]
   },
   {
      name: 'typhonjs/svelte/jsdoc',
      files: ['**/*.svelte'],
      extends: [jsdoc.configs['flat/recommended-typescript-flavor'], shared]
   }
);
