import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { ESLint } from 'eslint';
import { defineConfig } from 'eslint/config';

import browser from '../esm/2022/browser.js';
import typescript from '../typescript/index.js';
import svelte from '../svelte/typescript.js';
import typed from '../svelte/typed.js';
import tsStyle from '../typescript/stylistic.js';
import svelteStyle from '../svelte/stylistic.js';

const packageName = '@typhonjs-config/eslint-config';
const createESLint = (...configs) => new ESLint({ overrideConfigFile: true, overrideConfig: defineConfig(...configs) });
const severity = (config, rule) => config.rules[rule]?.[0];

/**
 * @param {ESLint} linter -
 *
 * @param {string} source -
 *
 * @param {string} filePath -
 *
 * @returns {Promise} Result messages.
 */
async function lint(linter, source, filePath)
{
   const [result] = await linter.lintText(source, { filePath });
   assert.ok(result, filePath);
   assert.equal(result.fatalErrorCount, 0, JSON.stringify(result.messages));
   return result.messages;
}

test('all package exports resolve', async () =>
{
   const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
   for (const path of Object.keys(pkg.exports))
   {
      if (path === './package.json') { continue; }
      const module = await import(path === '.' ? packageName : packageName + path.slice(1));
      assert.ok(module.default, path);
   }
});

test('annual ECMAScript presets, environments and JSDoc types', async () =>
{
   for (const year of [2022, 2023, 2024, 2025, 2026, 'latest'])
   {
      const prefix = `${packageName}/esm/${year}`;
      const { default: browserPreset } = await import(`${prefix}/browser`);
      const { default: nodePreset } = await import(`${prefix}/node`);
      const { default: extraTypes } = await import(`${prefix}/no-undefined-types`);
      const browserConfig = await createESLint(browserPreset, extraTypes).calculateConfigForFile('index.js');
      const nodeConfig = await createESLint(nodePreset).calculateConfigForFile('index.js');
      assert.equal(browserConfig.languageOptions.ecmaVersion, year === 'latest' ? 2026 : year);
      assert.equal(browserConfig.languageOptions.sourceType, 'module');
      assert.ok(Object.hasOwn(browserConfig.languageOptions.globals, 'window'));
      assert.ok(Object.hasOwn(nodeConfig.languageOptions.globals, 'process'));
      assert.ok(!Object.hasOwn(nodeConfig.languageOptions.globals, 'require'));
      assert.equal(severity(browserConfig, 'jsdoc/no-undefined-types'), 1);
      assert.equal(severity(browserConfig, '@stylistic/brace-style'), 2);
   }
});

test('JS and TS rules and parser remain scoped', async () =>
{
   const linter = createESLint(browser, typescript, tsStyle);
   const jsConfig = await linter.calculateConfigForFile('index.js');
   const tsConfig = await linter.calculateConfigForFile('index.ts');
   assert.equal(severity(jsConfig, 'no-array-constructor'), 2);
   assert.equal(severity(tsConfig, 'no-array-constructor'), 0);
   assert.equal(severity(tsConfig, '@typescript-eslint/no-array-constructor'), 2);
   assert.notEqual(severity(jsConfig, '@typescript-eslint/no-unused-vars'), 2);
   assert.equal(severity(tsConfig, 'no-undef'), 0);
   assert.equal(severity(tsConfig, '@stylistic/type-annotation-spacing'), 2);
   const invalidStyle = await lint(linter, 'export function example() {\n   return 1;\n}\n', 'index.js');
   assert.ok(invalidStyle.some(({ ruleId }) => ruleId === '@stylistic/brace-style'));
   await lint(linter, 'export const value: number = 1;\n', 'index.ts');
});

test('Svelte components and rune modules use the Svelte parser', async () =>
{
   const linter = createESLint(browser, svelte, svelteStyle);
   for (const file of ['Component.svelte', 'state.svelte.js', 'state.svelte.ts'])
   {
      const config = await linter.calculateConfigForFile(file);
      assert.match(config.languageOptions.parser.meta.name, /svelte-eslint-parser/);
   }
   const js = await linter.calculateConfigForFile('ordinary.js');
   assert.ok(!js.plugins.svelte);
   const legacy = await lint(linter, '<script>\n   export let name = "world";\n</script>\n<p>{name}</p>\n', 'Legacy.svelte');
   assert.ok(!legacy.some(({ ruleId }) => ruleId === 'no-unused-vars' || ruleId === '@typescript-eslint/no-unused-vars'));
   await lint(linter, '<script lang="ts">\n   let count: number = $state(0);\n</script>\n<button onclick={() => count++}>{count}</button>\n', 'Runes.svelte');
   await lint(linter, 'export const state = $state({ count: 0 });\n', 'state.svelte.js');
   await lint(linter, 'export const state = $state<{ count: number }>({ count: 0 });\n', 'state.svelte.ts');
});

test('typed presets retain Svelte parser and consistent extension options', async () =>
{
   const linter = createESLint(browser, typed);
   for (const file of ['ordinary.ts', 'state.svelte.ts', 'Component.svelte'])
   {
      const config = await linter.calculateConfigForFile(file);
      assert.equal(config.languageOptions.parserOptions.projectService, true);
      assert.deepEqual(config.languageOptions.parserOptions.extraFileExtensions, ['.svelte']);
      assert.equal(severity(config, '@typescript-eslint/no-floating-promises'), 2);
      if (file.includes('svelte')) { assert.match(config.languageOptions.parser.meta.name, /svelte-eslint-parser/); }
   }
   const js = await linter.calculateConfigForFile('ordinary.js');
   assert.notEqual(js.languageOptions.parserOptions?.projectService, true);

   const [result] = await linter.lintFiles(['test/fixtures/typed/floating.ts']);
   assert.equal(result.fatalErrorCount, 0, JSON.stringify(result.messages));
   assert.ok(result.messages.some(({ ruleId }) => ruleId === '@typescript-eslint/no-floating-promises'));
});
