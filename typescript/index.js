import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

import jsdoc from '../jsdoc/typescript.js';
import { typescriptFiles } from '../shared/files.js';
import rules from './rules.js';

export default defineConfig(
   {
      name: 'typhonjs/typescript',
      files: typescriptFiles,
      extends: [tseslint.configs.recommended],
      rules
   },
   jsdoc
);
