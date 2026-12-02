import { defineConfig, devices } from '@playwright/test';

// URL bajo prueba: por defecto la demo publicada en GitHub Pages.
const BASE_URL = process.env.BASE_URL ?? 'https://gadgle.github.io/cafecity-demo/';

export default defineConfig({
  testDir: '.',
  testMatch: /.*\.spec\.ts$/,
  testIgnore: '**/node_modules/**',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    locale: 'es-PE',
  },
  projects: [
    {
      name: 'chromium-escritorio',
      use: { ...devices['Desktop Chrome'], ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}) },
    },
    {
      name: 'chromium-movil',
      use: { ...devices['Pixel 7'], ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}) },
    },
  ],
});
