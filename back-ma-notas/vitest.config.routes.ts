import 'dotenv/config';
import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    root: './',
    include: ['test/route-report.ts'],
    pool: 'threads',
    fileParallelism: false,
    hookTimeout: 30000,
    testTimeout: 60000,
    reporters: ['dot'],
  },
});
