import { defineConfig, devices } from '@playwright/test'

const url = 'http://localhost:4190/science-report-portal/'

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL: url, trace: 'retain-on-failure' },
  webServer: {
    command: 'npx vite build && npx vite preview --port 4190 --strictPort',
    url,
    // Бази за цією адресою немає: запити перехоплює e2e/fake.ts
    env: { VITE_SUPABASE_URL: 'https://example.supabase.co', VITE_SUPABASE_KEY: 'e2e-dummy-key' },
  },
})
