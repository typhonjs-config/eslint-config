import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

import base from './index.js';
import rules from './rules.js';
import { typescriptFiles } from '../shared/files.js';

export default defineConfig(
   base,
   {
      name: 'typhonjs/typescript/typed',
      files: typescriptFiles,
      extends: [tseslint.configs.recommendedTypeChecked],
      languageOptions: { parserOptions: { projectService: true } },
      rules
   }
);
