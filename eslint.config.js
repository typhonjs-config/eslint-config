import { defineConfig, globalIgnores } from 'eslint/config';
import node from './esm/2026/node.js';

export default defineConfig(
   globalIgnores(['coverage/', 'test/fixtures/', 'examples/']),
   node
);
