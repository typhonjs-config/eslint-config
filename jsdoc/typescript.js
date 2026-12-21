import { defineConfig } from 'eslint/config';
import jsdoc from 'eslint-plugin-jsdoc';

import { typescriptFiles } from '../shared/files.js';
import shared from './shared.js';

export default defineConfig({
   name: 'typhonjs/jsdoc/typescript',
   files: typescriptFiles,
   extends: [jsdoc.configs['flat/recommended-typescript'], shared]
});
