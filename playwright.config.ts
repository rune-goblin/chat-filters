import { defineFoundryConfig } from 'foundry-test';

// Specs drive the built dist/; `npm run test:e2e` rebuilds it first.
export default defineFoundryConfig({ testDir: './src/tests/e2e', globalSetup: './src/tests/e2e/sweep-setup.ts' });
