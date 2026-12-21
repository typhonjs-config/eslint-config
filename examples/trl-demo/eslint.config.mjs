// Example consumer config; copy to the TRL demo repository, not its node_modules directory.
import { defineConfig, globalIgnores } from 'eslint/config';

import browser                         from '@typhonjs-config/eslint-config/esm/2022/browser';
import node                            from '@typhonjs-config/eslint-config/env/node';
import svelte                          from '@typhonjs-config/eslint-config/svelte/typescript';

const noShadowOptions = {
   builtinGlobals: true,
   hoist: 'all',
   allow: ['document', 'event', 'isFinite', 'name', 'parent', 'status', 'top']
};

export default defineConfig(
   globalIgnores(['.github/', 'dist/', 'docs/', 'lang/', 'packs/', 'scripts/', 'styles/']),
   browser,
   svelte,
   {
      name: 'trl-demo/javascript',
      files: ['**/*.{js,mjs}'],
      rules: { 'no-shadow': ['error', noShadowOptions] }
   },
   {
      name: 'trl-demo/typescript',
      files: ['**/*.{ts,mts,tsx,svelte}'],
      rules: {
         'no-shadow': 'off',
         '@typescript-eslint/no-shadow': ['error', noShadowOptions]
      }
   },
   {
      name: 'trl-demo/build-config',
      files: ['vite.config.*', 'svelte.config.*', 'eslint.config.*'],
      extends: [node]
   }
);
