import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

const baseURL =
  process.env.UI_BASE_URL ||
  process.env.BASE_URL ||
  'http://localhost:5173';

const isEvaluation =
  Boolean(process.env.UI_BASE_URL || process.env.BASE_URL);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [
    ['list'],
    ['json', {
      outputFile: process.env.PLAYWRIGHT_JSON_OUTPUT_FILE || 'test-results/results.json',
    }],
  ],

  use: {
    baseURL,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Start Vite locally, but not when the evaluator provides its own UI server.
  webServer: isEvaluation
    ? undefined
    : {
      command: 'npm start',
      url: 'http://127.0.0.1:5173',
      reuseExistingServer: true,
    },
});