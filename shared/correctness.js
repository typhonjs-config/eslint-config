import javascript from '@eslint/js';

export default {
   name: 'typhonjs/correctness',
   rules: {
      ...javascript.configs.recommended.rules,

      /* Architecture */
      eqeqeq: "error",
      "no-array-constructor": "error",
      "no-console": "off",
      "no-object-constructor": "error",

      curly: "error",
      "operator-assignment": ["error", "always"],
      "sort-vars": ["error", { ignoreCase: true }],

      /* ESM */
      "arrow-body-style": "off",
      "constructor-super": "error",
      "no-class-assign": "error",
      "no-const-assign": "error",
      "no-dupe-class-members": "error",
      "no-this-before-super": "error",
      "no-useless-constructor": "error",
      "no-var": "error",
      "object-shorthand": ["error", "properties"],
      "prefer-arrow-callback": "error",
      "prefer-const": "error",
      "prefer-spread": "error",
      "prefer-template": "error",
      "require-yield": "error"
   }
};
