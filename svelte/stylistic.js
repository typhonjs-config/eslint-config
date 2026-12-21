import svelte from 'eslint-plugin-svelte';

// Optional template formatting. Do not impose indentation or attribute wrapping.
export default {
   name: 'typhonjs/svelte/stylistic',
   files: ['**/*.svelte'],
   plugins: { svelte },
   rules: {
      'svelte/html-quotes': ['error', { prefer: 'double' }],
      'svelte/mustache-spacing': ['error', { textExpressions: 'never', attributesAndProps: 'never' }]
   }
};
