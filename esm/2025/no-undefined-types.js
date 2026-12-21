import jsdoc from 'eslint-plugin-jsdoc';

import definedTypes from '../../rules/no-undefined-types/index.js';
import { javascriptFiles } from '../../shared/files.js';

export default {
   name: 'typhonjs/jsdoc/no-undefined-types/2025',
   files: javascriptFiles,
   plugins: { jsdoc },
   settings: { jsdoc: { mode: 'typescript' } },
   rules: {
      'jsdoc/no-undefined-types': ['warn', { definedTypes: definedTypes(2025) }]
   }
};
