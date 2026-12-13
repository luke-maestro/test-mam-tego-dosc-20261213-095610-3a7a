import { defineConfig } from "@playwright/test";

// Serwer testów słucha tylko na 127.0.0.1, na porcie innym niż lokalne uruchomienie (3000).
const port = Number(process.env.TEST_PORT || 3100);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    browserName: "chromium",
  },
  projects: [
    { name: "komputer", use: { viewport: { width: 1280, height: 800 } } },
    { name: "telefon", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ],
  webServer: {
    command: `npm run build && npx next start -H 127.0.0.1 -p ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
