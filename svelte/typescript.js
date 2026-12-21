import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import jsdoc from 'eslint-plugin-jsdoc';

import typescript from '../typescript/index.js';
import base from './index.js';
import { svelteTypescriptFiles } from '../shared/files.js';
import { recommended } from './typescript-rules.js';

export default defineConfig(
   typescript,
   base,
   {
      name: 'typhonjs/svelte/typescript',
      files: svelteTypescriptFiles,
      plugins: { '@typescript-eslint': tseslint.plugin },
      languageOptions: { parserOptions: { parser: tseslint.parser } },
      rules: recommended
   },
   {
      // ESLint file selectors cannot distinguish script language inside .svelte files.
      // Keep common documentation checks while allowing both JS JSDoc types and TS annotations.
      name: 'typhonjs/svelte/mixed-jsdoc',
      files: ['**/*.svelte'],
      plugins: { jsdoc },
      rules: {
         'jsdoc/require-param-type': 'off',
         'jsdoc/require-returns-type': 'off',
         'jsdoc/require-property-type': 'off',
         'jsdoc/no-types': 'off'
      }
   }
);
