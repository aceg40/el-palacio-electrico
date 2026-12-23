// Toma fotos de la página completa en cada pantalla.
// Se corre con:  npm run fotos   → quedan en la carpeta capturas/
const { test } = require("@playwright/test");

test("captura de la página completa", async ({ page }, info) => {
  await page.addInitScript(() => sessionStorage.setItem("intro", "1"));
  await page.goto("/");
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.screenshot({ path: `capturas/${info.project.name}.png`, fullPage: true });
});
