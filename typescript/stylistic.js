import stylistic from '@stylistic/eslint-plugin';
import { typescriptFiles } from '../shared/files.js';

export default {
   name: 'typhonjs/typescript/stylistic',
   files: typescriptFiles,
   plugins: { '@stylistic': stylistic },
   rules: {
      '@stylistic/type-annotation-spacing': 'error',
      '@stylistic/type-generic-spacing': 'error',
      '@stylistic/member-delimiter-style': ['error', {
         multiline: { delimiter: 'semi', requireLast: true },
         singleline: { delimiter: 'semi', requireLast: false }
      }],
      '@stylistic/type-named-tuple-spacing': 'error'
   }
};
