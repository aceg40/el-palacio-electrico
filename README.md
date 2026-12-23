# El Palacio Eléctrico — Website

Website for **El Palacio Eléctrico**, an electrical supply store in downtown Manizales, Colombia. It sells lighting, cables, breakers, tools, hardware, LED mirrors and security products.

**Live site:** https://elpalacioelectrico.com

The site is in Spanish, for the store's local customers. Customers can browse the product catalog, build a quote list and send it to the store over WhatsApp in one tap.

![Home page on desktop](docs/screenshots/desktop.jpg)

<table>
  <tr>
    <td width="68%"><img src="docs/screenshots/catalog.jpg" alt="Product catalog with search and filters"></td>
    <td width="32%"><img src="docs/screenshots/mobile.jpg" alt="Home page on a phone"></td>
  </tr>
</table>

![Store photo gallery](docs/screenshots/gallery.jpg)

---

## Features

- **Product catalog** with 52 products in 7 categories and their subcategories. The search ignores accents, so "iluminacion" finds "Iluminación". Tap a photo to enlarge it.
- **Quote list ("Lista de cotización").** Customers add products and quantities. The list is saved in the browser (`localStorage`) and sent as a ready-made WhatsApp message.
- **WhatsApp everywhere:** a floating button plus "Cotizar" buttons in each section, each with its own pre-filled message.
- **Store gallery:** 16 photos of the store, opened full-size in a dialog.
- **Intro screen** that tells the store's story. It appears only once per browser tab (`sessionStorage`).
- **Contact section:** address, opening hours, embedded Google Map, a directions link, and Instagram, TikTok and Facebook buttons.
- **Google reviews, FAQ, brands and a "For businesses" section** for contractors and electricians.
- **Content driven by configuration.** Texts, phone numbers, hours, reviews, FAQ, gallery and catalog live in two JavaScript files. Leaving a list empty hides its section automatically.
- **Responsive and accessible:** mobile-first layout, semantic HTML, alt text on images, keyboard-friendly dialogs and lazy-loaded images.

## SEO and sharing

- **Structured data.** The build script generates `HardwareStore` JSON-LD (address, hours, phone, social profiles) from `js/config.js`.
- **`sitemap.xml` and `robots.txt`**, generated at build time.
- **Open Graph and Twitter Card tags**, with a 1200×630 preview image, so links shared on WhatsApp or Facebook show a rich preview.
- **Canonical URL, theme color and favicon.**
- **301 redirects** from the old WordPress URLs to the new catalog, so existing Google results keep working.
- **Privacy-friendly analytics.** Cloudflare Web Analytics uses no cookies, so the site needs no cookie banner.

## Tech stack

| Layer | Tools |
|---|---|
| Site | HTML5, CSS3 (custom properties, grid), vanilla JavaScript. No framework, no bundler. |
| Font | [Manrope](https://fonts.google.com/specimen/Manrope) from Google Fonts |
| Testing | [Playwright](https://playwright.dev): desktop Chrome, Android (Pixel 7) and iPhone 14 (WebKit) |
| Local server | [http-server](https://github.com/http-party/http-server) |
| Hosting | Cloudflare Workers (static assets), with a custom domain and HTTPS |
| Search | Google Search Console |

## Project structure

```
├── index.html              # All sections of the one-page site
├── css/styles.css          # Styles; colors and sizes in :root
├── js/
│   ├── config.js           # Business data, texts, gallery, brands, reviews, FAQ
│   ├── catalogo.js         # Catalog: category → subcategory → products
│   └── main.js             # Behavior: intro, menu, filters, search, quote list, zoom, map
├── img/
│   ├── catalogo/<category>/  # Product photos (credits in img/catalogo/FUENTES.md)
│   ├── categorias/           # Category card backgrounds
│   └── galeria/              # Store gallery photos
├── tests/
│   ├── sitio.spec.js       # End-to-end tests
│   └── capturas.spec.js    # Full-page screenshots for each device
├── preparar.js             # Build script: creates the folder and ZIP to deploy
├── playwright.config.js
└── docs/screenshots/       # Images used in this README
```

## Getting started

**Requirements:** [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/aceg40/el-palacio-electrico.git
cd el-palacio-electrico
npm install
npm run instalar-navegadores   # downloads Chromium and WebKit for Playwright
npm start                      # opens http://localhost:5500
```

### Scripts

| Command | What it does |
|---|---|
| `npm start` | Serves the site at http://localhost:5500 with caching off |
| `npm test` | Runs every test on desktop, Android and iPhone |
| `npm run test:ui` | Opens Playwright's UI mode |
| `npm run test:ver` | Runs the tests with a visible browser |
| `npm run fotos` | Saves full-page screenshots for each device in `capturas/` |
| `npm run reporte` | Opens the report of the last test run |
| `npm run preparar` | Builds the deployable site (see [Deployment](#deployment)) |

## Testing

The Playwright suite has 21 tests, run on 3 devices: **63 checks in total**. They cover:

- The intro screen opens and closes, there are no console errors, and every section and menu link works.
- Catalog filters, subcategories, category cards, accent-insensitive search, missing-photo fallback and the photo zoom.
- The quote list: adding a product updates the counter and builds the WhatsApp message with the right number and items.
- WhatsApp, map, directions and social links point to the right places.
- Every image loads, and the gallery opens full-size.
- There is no horizontal scrolling at any screen width.
- The header logo never overlaps the buttons on small phones.
- No placeholder data reaches the page.
- Open Graph tags and the share image are present.

```bash
npm test
```

## Editing content

Most changes need no HTML at all:

| To change… | Edit |
|---|---|
| Phone, WhatsApp, address, hours, social links | `js/config.js` → `negocio` |
| Intro story, reviews, FAQ, brands, categories | `js/config.js` |
| Gallery photos and captions | `js/config.js` → `galeria`, plus the files in `img/galeria/` |
| Products | `js/catalogo.js` (`nombre`, `detalle`, `foto`) |
| Colors and spacing | `css/styles.css` → `:root` |

Product photos go in `img/catalogo/<category>/`, named exactly as the `foto` field says. If a photo is missing, the card shows an icon instead.

## Deployment

```bash
npm test
npm run preparar
```

`preparar.js` builds a clean `publicar-palacio/` folder and a `publicar-palacio.zip` next to the project. It contains only the files the site needs. The script also:

- Injects the JSON-LD business data and removes HTML comments.
- Writes `sitemap.xml`, `robots.txt` and the `_redirects` file.
- Leaves out the privacy policy page and its link while it is still a draft.

To publish, upload the ZIP as a new deployment of the Cloudflare Worker. Each deploy is free, and visits are unlimited.

> **Note:** `politica-de-datos.html`, the privacy policy required by Colombia's data protection law (Ley 1581), is not in this repository while it is a draft. The build and the tests skip it automatically.

## Credits and license

- **Design and development:** Juan Giraldo.
- **Brand, logo and store photos** belong to El Palacio Eléctrico. They are **not** licensed for reuse.
- **Stock product photos:** CC0 or public domain. Authors and sources are listed in [`img/catalogo/FUENTES.md`](img/catalogo/FUENTES.md). The other product photos are used with permission.
- **Code:** shared as a portfolio piece. Please contact me before reusing it.
