![@typhonjs-fvtt/eslint-config-foundry.js](https://i.imgur.com/eVYXP9p.png)

[![NPM](https://img.shields.io/npm/v/@typhonjs-config/eslint-config?style=plastic)](https://www.npmjs.com/package/@typhonjs-config/eslint-config)
[![License](https://img.shields.io/badge/license-MIT-yellowgreen.svg?style=plastic)](https://github.com/typhonjs-config/eslint-config/blob/main/LICENSE)

## Overview

Shareable ESLint 10 flat configurations for TyphonJS projects covering modern ESM, TypeScript-flavored JSDoc,
TypeScript, and Svelte. The package is native ESM and requires Node.js 20 or newer. Version 1.0 removes
public pre-ES2022 presets.
```sh
npm install --save-dev eslint@^10.17.0 @typhonjs-config/eslint-config
```

For TypeScript projects install TypeScript 5.9 or 6.0; for Svelte projects install the project's Svelte compiler
(Svelte 5 is the primary target; the Svelte 4 peer range is retained for legacy consumers). Plugins are dependencies of
this package. npm may install compiler peers transitively even for JavaScript-only projects. TypeScript 7 is outside
this release's supported typescript-eslint compiler range.

## Recommended usage

Create `eslint.config.js`:

```js
import { defineConfig, globalIgnores } from 'eslint/config';

import node from '@typhonjs-config/eslint-config/esm/2022/node';

export default defineConfig(
   globalIgnores(['dist/', 'docs/']),
   node,
   noUndefinedTypes
);
```

The optional `no-undefined-types` preset applies to JavaScript source; TypeScript compiler checks should handle type
resolution in TypeScript. Including it may require [JSDoc import types](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html#import-types)
for references defined in other modules. Apply this preset after the ESM preset. For browser projects use `/browser`
instead of `/node`. The Node preset uses Node ESM globals (not CommonJS-only globals).

### ECMAScript and environment presets

`@typhonjs-config/eslint-config` and `/esm` both select ES2022 without a runtime-specific environment. Explicit
annual presets are available for `2022`, `2023`, `2024`, `2025`, and `2026`. `latest` is a fixed alias to `2026`.

Each `esm/<year>` exports a flat config array. The `browser`, `node`, and `no-undefined-types` subpaths are available
for each edition and `latest`. Additional standalone environment objects are available at `/env/browser`, `/env/node`,
`/env/jquery`, and `/env/mocha`. Mocha globals and the original `arguments` global are preserved in the shared default
for compatibility. Scope environments to individual file groups using ESLint `files` / `extends` if needed. The ESM
preset sets `sourceType: 'module'`; override it explicitly for any CommonJS files.

`ecmaVersion` controls JavaScript syntax and standard globals as supported by ESLint/Espree. It does not configure
TypeScript's `target`/`lib`, Svelte compilation, or bundler targets. ES2026 support depends on installed parsers.

### TypeScript

Append `/typescript` to an annual ESM preset. It applies recommended typescript-eslint rules and TypeScript JSDoc
rules only to `.ts`, `.mts`, `.cts`, and `.tsx` files. The shared JavaScript rules are applied first and conflicting
core rules are disabled or replaced by TypeScript-aware versions. Type-aware linting is opt-in: use
`/typescript/typed` **instead of** `/typescript` to enable the TypeScript project service and recommended type-checked
rules. Source files must belong to a discoverable `tsconfig.json`; the package does not choose project paths.

```js
import { defineConfig } from 'eslint/config';
import browser from '@typhonjs-config/eslint-config/esm/latest/browser';
import typescript from '@typhonjs-config/eslint-config/typescript';
import stylistic from '@typhonjs-config/eslint-config/typescript/stylistic';

export default defineConfig(browser, typescript, stylistic);
```

`/typescript/stylistic` adds optional TypeScript-specific type annotation, generic, tuple, and member delimiter rules.
It does not impose indentation. `/jsdoc/javascript` and `/jsdoc/typescript` expose the language-scoped documentation
presets separately for advanced composition.

### Svelte

For a JavaScript-only Svelte project append `/svelte`. For a mixed JavaScript / TypeScript Svelte project append
`/svelte/typescript` (it already includes the ordinary TypeScript preset). These configurations support `.svelte`,
`.svelte.js`, and `.svelte.ts` with the upstream Svelte parser and recommended rules, using the TypeScript parser for
TypeScript scripts and rune modules in the mixed preset. Use the mixed preset if any `.svelte.ts` files are present.
Svelte compiler compatibility and rule applicability follow eslint-plugin-svelte.

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import browser from '@typhonjs-config/eslint-config/esm/latest/browser';
import svelte from '@typhonjs-config/eslint-config/svelte/typescript';

export default defineConfig(globalIgnores(['dist/']), browser, svelte);
```

Use `/svelte/typed` **instead of** `/svelte/typescript` for type-aware linting. It configures the same `.svelte` extra
file extension and project service for regular TypeScript and Svelte TypeScript files. `.svelte.js` remains syntax
linted. Include all typed files in a consumer TS project (enable `allowJs` if necessary for JS scripts in components).
The Svelte parser still has limitations in cross-component type resolution; use `svelte-check` for compiler diagnostics.
Supply `parserOptions.svelteConfig` in a consumer override where needed. See the upstream
[Svelte user guide](https://sveltejs.github.io/eslint-plugin-svelte/user-guide/).

Mixed `.svelte` files cannot be distinguished by script language using ESLint filename selectors. The mixed preset
uses the TypeScript parser and common TypeScript-flavored JSDoc checks for components, without requiring or forbidding
JSDoc type annotations. Ordinary `.js` and `.ts` files retain their distinct JSDoc policies. The optional
`/svelte/stylistic` preset adds double-quoted HTML attributes and compact mustaches; no indentation or attribute
wrapping is imposed. Some shared stylistic rules may need consumer overrides for template-specific syntax.

### Migration from 0.6.x

- Replace `.eslintrc` with flat configuration and `.eslintignore` with `globalIgnores()`; do not ignore source solely
  because it is TypeScript or Svelte. See `examples/trl-demo/eslint.config.mjs` in the repository archive.
- Import yearly presets instead of naming them in a legacy `extends` array. Put consumer overrides last.
- Formatting rules now use `@stylistic/`; `no-spaced-func` becomes `@stylistic/function-call-spacing` and
  `no-new-object` becomes `no-object-constructor`. Allman braces, semicolons, spacing and optional quote style remain.
  The two deprecated array/object bracket spacing rules remain in Stylistic 6 for parity; no formatter is required.
- ESLint and plugin recommended rules have evolved since v8; diagnostics can differ even with the preserved policy.
- The `rules/no-undefined-types` utility still accumulates the original year collections from 2015 onward; newer
  collections are curated additions rather than an exhaustive replacement for compiler standard library types.
  ES2026 has an explicit collection pending verification of additional named declarations in TS 7.1 libraries.
  Pass additional `definedTypes` in a consumer override as necessary. This option is not an ECMAScript runtime check.

## Development

```sh
npm install
npm test
npm run lint
npm pack --dry-run
```

The tests exercise public exports, rule configuration, language scoping, JavaScript/TypeScript/Svelte parsing,
optional type-aware linting, and the cumulative JSDoc utility. The complete repository archive includes the tests;
they are intentionally not included in the published package. Run the full suite before publication.
