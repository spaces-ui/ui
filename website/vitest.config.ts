import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  css: {
    postcss: { plugins: [] },
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname),
      '@spaces-ui/ui': resolve(import.meta.dirname, '../packages/ui/src/index.ts'),
    },
  },
  test: {
    environment: 'happy-dom',
    include: ['**/*.test.ts', '**/*.test.tsx'],
  },
});
