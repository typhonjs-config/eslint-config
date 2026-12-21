import { defineConfig } from 'eslint/config';
import jsdoc from 'eslint-plugin-jsdoc';

import { javascriptFiles } from '../shared/files.js';
import shared from './shared.js';

export default defineConfig({
   name: 'typhonjs/jsdoc/javascript',
   files: javascriptFiles,
   extends: [jsdoc.configs['flat/recommended-typescript-flavor'], shared]
});
