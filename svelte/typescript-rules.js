import tseslint from 'typescript-eslint';
import rules from '../typescript/rules.js';

/**
 * Collect the rule maps from TypeScript flat configs for Svelte files. Parser / file selectors
 * in the upstream configs target ordinary TypeScript files, not the outer Svelte AST.
 *
 * @param {object[]} configs - TypeScript ESLint flat configs.
 *
 * @returns {object} Combined rules, including TyphonJS extension-rule policy.
 */
export function componentRules(configs)
{
   return Object.assign({}, ...configs.map((config) => config.rules ?? {}), rules);
}

export const recommended = componentRules(tseslint.configs.recommended);
export const recommendedTyped = componentRules(tseslint.configs.recommendedTypeChecked);
