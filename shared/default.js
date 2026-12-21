import mocha from '../env/mocha.js';
import jsdoc from '../jsdoc/javascript.js';
import correctness from './correctness.js';
import stylistic from './stylistic.js';

export default [
   correctness,
   stylistic,
   mocha,
   {
      name: 'typhonjs/globals',
      languageOptions: { globals: { arguments: 'writable' } }
   },
   ...jsdoc
];
