// Pruebas de la página. Se corren con:  npm test
const { test, expect } = require("@playwright/test");

// Salta la pantalla de historia en todas las pruebas, menos en la suya.
async function abrirSinIntro(page) {
  await page.addInitScript(() => sessionStorage.setItem("intro", "1"));
  await page.goto("/");
}

test("la pantalla de historia aparece y se puede cerrar", async ({ page }) => {
  await page.goto("/");
  const loader = page.locator("#loader");
  await expect(loader).toBeVisible();
  await expect(page.locator("#loaderText")).not.toBeEmpty();
  await page.getByRole("button", { name: /Entrar al sitio/ }).click();
  await expect(loader).toBeHidden();
});

test("no hay errores en la consola", async ({ page }) => {
  const errores = [];
  page.on("pageerror", (e) => errores.push(e.message));
  await abrirSinIntro(page);
  await page.waitForLoadState("load");
  expect(errores).toEqual([]);
});

test("están todas las secciones", async ({ page }) => {
  await abrirSinIntro(page);
  for (const id of ["inicio", "categorias", "productos", "marcas", "empresas", "nosotros", "galeria", "opiniones", "faq", "contacto"]) {
    await expect(page.locator(`#${id}`), `falta la sección #${id}`).toBeAttached();
  }
});

test("el menú lleva a cada sección", async ({ page, isMobile }) => {
  await abrirSinIntro(page);
  if (isMobile) await page.locator("#menuBtn").click();
  await page.locator("#nav").getByRole("link", { name: "Contacto", exact: true }).click();
  await expect(page.locator("#contacto")).toBeInViewport();
});

test("los filtros y el buscador de productos funcionan", async ({ page }) => {
  await abrirSinIntro(page);
  const productos = page.locator("#prodGrid .prod");
  const total = await productos.count();
  expect(total).toBeGreaterThan(0);

  await page.locator("#filters").getByRole("button", { name: "Herramientas" }).click();
  await expect(productos.first()).toContainText(/herramientas/i);
  expect(await productos.count()).toBeLessThan(total);

  await page.locator("#filters").getByRole("button", { name: "Todos" }).click();
  await page.locator("#search").fill("taladro");
  await expect(productos).toHaveCount(1);
  await expect(productos.first()).toContainText("Taladro");
});

test("las subcategorías filtran el catálogo", async ({ page }) => {
  await abrirSinIntro(page);
  const subfiltros = page.locator("#subfilters");
  await expect(subfiltros).toBeHidden(); // con "Todos" no hay subcategorías

  await page.locator("#filters").getByRole("button", { name: "Iluminación" }).click();
  await expect(subfiltros).toBeVisible();
  await subfiltros.getByRole("button", { name: /Bombillos/ }).click();
  const productos = page.locator("#prodGrid .prod");
  await expect(productos).toHaveCount(3);
  for (const p of await productos.all()) await expect(p).toContainText("Bombillo");
  await expect(page.locator("#prodCount")).toHaveText("3 productos");
});

test("las tarjetas de categoría abren su parte del catálogo", async ({ page }) => {
  await abrirSinIntro(page);
  await page.locator('#catGrid [data-cat="seguridad"]').click();
  await expect(page.locator("#filters .is-active")).toHaveText("Seguridad");
  await expect(page.locator("#subfilters")).toContainText("Cerraduras inteligentes");
});

test("el buscador encuentra palabras sin tildes", async ({ page }) => {
  await abrirSinIntro(page);
  await page.locator("#search").fill("lampara");
  await expect(page.locator("#prodGrid .prod").first()).toContainText("Lámpara");
});

test("si falta la foto se ve el ícono, y si está se puede ampliar", async ({ page }) => {
  // Finge que existe la foto de un producto, usando una foto de la tienda
  await page.route("**/img/catalogo/iluminacion/panel-led-redondo-empotrable.jpg", (r) => r.fulfill({ path: "img/tienda.jpg" }));
  // Y finge que falta la de otro
  await page.route("**/img/catalogo/iluminacion/panel-led-60x60.jpg", (r) => r.fulfill({ status: 404 }));
  await abrirSinIntro(page);
  await page.locator("#filters").getByRole("button", { name: "Iluminación" }).click();
  await page.locator("#subfilters").getByRole("button", { name: /Paneles/ }).click();

  const conFoto = page.locator(".prod", { hasText: "Panel LED redondo empotrable" });
  const sinFoto = page.locator(".prod", { hasText: "Panel LED 60x60" });
  await expect(conFoto.locator("img")).toBeVisible();
  await expect(sinFoto.locator("img")).toHaveCount(0);
  await expect(sinFoto.locator(".prod__icon")).toBeVisible();

  await conFoto.locator("img").click();
  await expect(page.locator("#zoom")).toBeVisible();
  await expect(page.locator("#zoomCaption")).toHaveText("Panel LED redondo empotrable");
  await page.locator("#zoom [data-close]").click();
  await expect(page.locator("#zoom")).toBeHidden();
});

test("la lista de cotización suma productos y arma el mensaje de WhatsApp", async ({ page }) => {
  // Guarda el enlace en vez de abrir WhatsApp de verdad
  await page.addInitScript(() => { window.open = (url) => { window.__ultimoEnlace = url; }; });
  await abrirSinIntro(page);
  await page.locator("#search").fill("taladro");
  await page.getByRole("button", { name: "+ Agregar" }).first().click();
  await expect(page.locator("#cartCount")).toHaveText("1");

  await page.locator("#cartBtn").click();
  await expect(page.locator("#cartList")).toContainText("Taladro");
  await page.getByRole("button", { name: /Enviar por WhatsApp/ }).click();
  const enlace = await page.evaluate(() => window.__ultimoEnlace);
  expect(enlace).toContain("wa.me/573235806860");
  expect(decodeURIComponent(enlace)).toContain("1 x Taladro percutor inalámbrico");
});

test("contacto: WhatsApp, Instagram y Google Maps", async ({ page }) => {
  await abrirSinIntro(page);
  await expect(page.locator(".wa-float")).toHaveAttribute("href", /wa\.me\/573235806860/);
  await expect(page.locator("#cDatos")).toContainText("@elpalacioelectrico");
  await expect(page.locator("#cMaps")).toHaveAttribute("href", /google\.com\/maps\/dir\/.*Palacio/);
  await expect(page.locator("#cMap")).toHaveAttribute("src", /maps\.google\.com.*output=embed/);
});

test("la página no se sale de lado en ninguna pantalla", async ({ page }) => {
  await abrirSinIntro(page);
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ancho).toBeLessThanOrEqual(1);
});

test("todas las imágenes cargan", async ({ page }) => {
  await abrirSinIntro(page);
  const rotas = await page.$$eval("img[src]:not([src=\"\"])", (imgs) =>
    imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src")));
  expect(rotas).toEqual([]);
});

test("no se ven datos de ejemplo", async ({ page }) => {
  await abrirSinIntro(page);
  await expect(page.locator("body")).not.toContainText(/Nombre Apellido|Cliente \d|19XX|20XX|000 0000/);
  // Una sección sin datos en config.js debe estar oculta
  for (const [seccion, lista] of [["#historia", "#timeline"], ["#opiniones", "#reviews"]]) {
    const cuantos = await page.locator(`${lista} > *`).count();
    await expect(page.locator(seccion)).toBeVisible({ visible: cuantos > 0 });
  }
});

test("el pie de página lleva a la política de datos", async ({ page, request }) => {
  // La política no se sube a GitHub mientras sea un borrador: sin el archivo, esta prueba se salta
  test.skip(!(await request.get("/politica-de-datos.html")).ok(), "politica-de-datos.html no está en esta copia");
  await abrirSinIntro(page);
  await page.locator(".footer").getByRole("link", { name: "Política de datos" }).click();
  await expect(page.getByRole("heading", { name: /Política de tratamiento de datos/ })).toBeVisible();
});

test("los botones del inicio están alineados con el título", async ({ page }) => {
  await abrirSinIntro(page);
  const titulo = await page.locator(".hero h1").boundingBox();
  const botones = await page.locator(".hero__btns").boundingBox();
  expect(Math.abs(titulo.x - botones.x)).toBeLessThanOrEqual(1);
});

test("los botones de redes llevan a las páginas del negocio", async ({ page }) => {
  await abrirSinIntro(page);
  const redes = page.locator("#contacto .redes");
  await expect(redes.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://www.instagram.com/elpalacioelectrico");
  await expect(redes.getByRole("link", { name: "TikTok" })).toHaveAttribute("href", "https://www.tiktok.com/@palacio.electrico");
  // Facebook solo aparece cuando su enlace está en config.js
  const fb = await page.evaluate(() => CONFIG.negocio.facebook);
  await expect(redes.locator(".red--facebook")).toBeVisible({ visible: Boolean(fb) });
});

test("el nombre del encabezado no se monta sobre los botones", async ({ page }) => {
  await abrirSinIntro(page);
  const nombre = await page.locator(".header .brand strong").boundingBox();
  const botones = await page.locator(".header__actions").boundingBox();
  expect(nombre.x + nombre.width).toBeLessThan(botones.x);
  // El logo nuevo debe cargar
  expect(await page.locator(".header .brand img").evaluate((i) => i.naturalWidth)).toBeGreaterThan(0);
});

test("tiene vista previa para compartir en WhatsApp y Facebook", async ({ page, request }) => {
  await abrirSinIntro(page);
  for (const p of ["og:title", "og:description", "og:image", "og:url"]) {
    await expect(page.locator(`meta[property="${p}"]`), `falta ${p}`).toHaveAttribute("content", /.+/);
  }
  // La imagen debe existir en el proyecto (en internet va con la dirección completa)
  const imagen = await page.locator('meta[property="og:image"]').getAttribute("content");
  const respuesta = await request.get(new URL(imagen).pathname);
  expect(respuesta.ok(), `no existe ${imagen}`).toBeTruthy();
});

test("la galería muestra las fotos del almacén y se amplían al tocarlas", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('#nav a[href="#galeria"]')).toHaveText("Galería");
  const fotos = page.locator("#galeriaGrid .galeria__foto img");
  await expect(fotos).toHaveCount(16);
  const rotas = await fotos.evaluateAll(async (imgs) => {
    const malas = [];
    for (const i of imgs) { i.loading = "eager"; try { await i.decode(); } catch { malas.push(i.src); } }
    return malas;
  });
  expect(rotas).toEqual([]);
  await page.locator(".loader").evaluate((l) => l.remove()).catch(() => {});
  await page.locator("#galeriaGrid .galeria__foto").first().click();
  await expect(page.locator("#zoom")).toBeVisible();
  await expect(page.locator("#zoomCaption")).toHaveText("Nuestra fachada en el centro de Manizales");
  await page.locator("#zoom [data-close]").click();
  await expect(page.locator("#zoom")).toBeHidden();
});
