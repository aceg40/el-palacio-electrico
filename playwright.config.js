// Configuración de Playwright.
// Playwright prende la página en http://localhost:5500 y la abre en
// computador, Android y iPhone para revisar que todo funcione.
const { defineConfig, devices } = require("@playwright/test");

// Si PW_CHROME=1, usa el Google Chrome instalado en vez del de Playwright.
const chrome = process.env.PW_CHROME ? { channel: "chrome" } : {};

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:5500",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"], ...chrome } },
    { name: "android", use: { ...devices["Pixel 7"], ...chrome } },
    { name: "iphone", use: { ...devices["iPhone 14"] } },
  ],
  // Prende un servidor local antes de las pruebas y lo apaga al terminar.
  webServer: {
    command: "npx http-server . -p 5500 -c-1 --silent",
    url: "http://localhost:5500",
    reuseExistingServer: true,
  },
});
