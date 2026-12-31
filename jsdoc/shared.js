// Shared JSDoc policy for JavaScript and TypeScript.
export default {
   name: 'typhonjs/jsdoc/shared',
   settings: { jsdoc: { mode: 'typescript' } },
   rules: {
      /* JSDoc */
      'jsdoc/check-tag-names': ['error', {
         definedTags: [
            'componentDocumentation'
         ]
      }],
      'jsdoc/no-defaults': 'off',
      'jsdoc/no-undefined-types': 'off',
      'jsdoc/tag-lines': ['warn', 'always', {
         applyToEndTag: false,
         startLines: 1,
         tags: {
            hidden: { lines: 'any' },
            ignore: { lines: 'any' },
            inheritDoc: { lines: 'any' },
            link: { lines: 'any' },
            override: { lines: 'any' },
            memberof: { lines: 'any' },
            package: { lines: 'any' },
            private: { lines: 'any' },
            protected: { lines: 'any' },
            public: { lines: 'any' },
            readonly: { lines: 'any' },
            returns: { lines: 'any' },
            see: { lines: 'any' },
            throws: { lines: 'any' },
            type: { lines: 'any' },
            template: { lines: 'any' }
         }
      }]
   }
};
