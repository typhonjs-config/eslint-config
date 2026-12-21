import { defineConfig } from 'eslint/config';

import base from './typescript.js';
import { typescriptFiles } from '../shared/files.js';
import { recommendedTyped } from './typescript-rules.js';

export default defineConfig(
   base,
   {
      // Apply rule maps only: do not replace the Svelte parser on rune modules / components.
      name: 'typhonjs/svelte/typed',
      files: [...typescriptFiles, '**/*.svelte'],
      languageOptions: { parserOptions: { projectService: true, extraFileExtensions: ['.svelte'] } },
      rules: recommendedTyped
   }
);
