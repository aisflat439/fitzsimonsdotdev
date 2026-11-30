import { defineConfig } from "@playwright/test";

const port = 4399;

// Checks the built site, so run `astro build` first. `npm run test:mobile` does both.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}` },
  webServer: {
    command: `npx astro preview --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
});
