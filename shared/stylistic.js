import stylistic from '@stylistic/eslint-plugin';

export default {
   name: 'typhonjs/stylistic',
   plugins: { '@stylistic': stylistic },
   rules: {
      /* Styling */
      "@stylistic/block-spacing": "error",
      "@stylistic/brace-style": ["error", "allman", { allowSingleLine: true }],
      "@stylistic/comma-spacing": "error",
      "@stylistic/comma-style": "error",
      "@stylistic/key-spacing": "error",
      "@stylistic/keyword-spacing": "error",

      // TODO: Eventually move to `list-style` rule.

      // "@stylistic/list-style": ["error", {
      //    empty: "never",
      //    overrides: {
      //       "[]": { singleLine: { spacing: "never" } },
      //       "{}": { singleLine: { spacing: "always" } },
      //       "()": "off",
      //       "<>": "off",
      //       ArrayExpression: "off",
      //       ExportNamedDeclaration: "off",
      //       ImportDeclaration: "off",
      //       ObjectPattern: "off"
      //    }
      // }],

      // TODO: list-style is incomplete and doesn't cover `array-bracket-spacing` and `object-curly-spacing`.

      "@stylistic/list-style": "off",
      "@stylistic/array-bracket-spacing": ["error", "never"],
      "@stylistic/object-curly-spacing": ["error", "always"],

      "@stylistic/new-parens": "error",
      "@stylistic/no-multiple-empty-lines": "error",
      "@stylistic/function-call-spacing": "error",
      "@stylistic/operator-linebreak": ["error", "after"],
      "@stylistic/semi": ["error", "always"],
      "@stylistic/space-before-blocks": "error",
      "@stylistic/space-before-function-paren": ["error", {
         anonymous: "never",
         named: "never",
         asyncArrow: "ignore"
      }],
      "@stylistic/space-in-parens": "error",
      "@stylistic/space-infix-ops": "error",
      "@stylistic/space-unary-ops": ["error", { words: true, nonwords: false }],
      "@stylistic/spaced-comment": ["error", "always"],
      "@stylistic/wrap-regex": "error",

      "@stylistic/quotes": "off",
      "@stylistic/quote-props": ["error", "as-needed", { unnecessary: true }],
      "@stylistic/arrow-parens": ["error", "always"],
      "@stylistic/arrow-spacing": "error",
      "@stylistic/generator-star-spacing": ["error", { before: true, after: false }]
   }
};
