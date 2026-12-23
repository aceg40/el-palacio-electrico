// Arma la carpeta "publicar-palacio" (en el Escritorio) solo con lo que necesita la página. Se corre con: npm run preparar
const fs = require("fs"), path = require("path");
const destino = path.join(__dirname, "..", "publicar-palacio");

fs.rmSync(destino, { recursive: true, force: true }); // borra la versión anterior
fs.mkdirSync(destino);
for (const carpeta of ["css", "js", "img"]) {
  fs.cpSync(path.join(__dirname, carpeta), path.join(destino, carpeta), {
    recursive: true,
    // Deja por fuera notas y archivos ocultos
    filter: (ruta) => !path.basename(ruta).startsWith(".") && !ruta.endsWith(".md"),
  });
}
const WEB = "https://elpalacioelectrico.com";
let html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

// Ficha del negocio para Google, con los mismos datos de js/config.js (así no hay que escribirlos dos veces)
const { negocio: N } = require("vm").runInNewContext(fs.readFileSync(path.join(__dirname, "js/config.js"), "utf8") + ";CONFIG");
const ficha = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: N.nombre,
  description: "Materiales eléctricos, iluminación, herramientas, productos industriales y seguridad en el centro de Manizales.",
  url: WEB + "/",
  logo: WEB + "/img/logo.jpg",
  image: [WEB + "/img/compartir.jpg", WEB + "/img/nosotros.jpg"],
  telephone: N.telefono.replace(/\s/g, ""),
  email: N.correo,
  address: { "@type": "PostalAddress", streetAddress: N.direccion, addressLocality: "Manizales", addressRegion: "Caldas", postalCode: "170001", addressCountry: "CO" },
  openingHoursSpecification: N.horario.filter(([, h]) => !/cerrado/i.test(h)).map(([dias, horas]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: diasEnIngles(dias), opens: hora24(horas.split("–")[0]), closes: hora24(horas.split("–")[1]) })),
  sameAs: [N.instagram && `https://www.instagram.com/${N.instagram}`, N.tiktok && `https://www.tiktok.com/@${N.tiktok}`, N.facebook].filter(Boolean),
};
if (!html.includes("FICHA-GOOGLE")) throw new Error("Falta el comentario FICHA-GOOGLE en index.html");
html = html.replace(/[ \t]*<!-- FICHA-GOOGLE[\s\S]*?-->/, `  <script type="application/ld+json">${JSON.stringify(ficha)}</script>`);

// Quita los comentarios del HTML, que cualquiera podría leer
html = html.replace(/[ \t]*<!--[\s\S]*?-->\n?/g, "");

// La política y su enlace solo se publican cuando ya no sea un borrador
// (si el archivo no existe, por ejemplo en una copia de GitHub, se trata como borrador)
const archivoPolitica = path.join(__dirname, "politica-de-datos.html");
const politica = fs.existsSync(archivoPolitica) ? fs.readFileSync(archivoPolitica, "utf8") : "BORRADOR";
if (/BORRADOR|____/.test(politica)) {
  html = html.replace(/<span class="js-politica">.*?<\/span>/, "");
  console.log("Aviso: la política de datos sigue en borrador. No se incluyó, ni tampoco su enlace.");
} else {
  fs.writeFileSync(path.join(destino, "politica-de-datos.html"), politica);
}
fs.writeFileSync(path.join(destino, "index.html"), html);

// Las direcciones de la página vieja (WordPress) llevan al catálogo nuevo, para no perder visitas de Google
const viejas = ["iluminacion", "industrial", "herrajes", "herramientas"];
fs.writeFileSync(path.join(destino, "_redirects"), viejas.map((v) => `/${v}/* /#productos 301`).join("\n") + "\n");

// Le dice a Google qué páginas revisar
const paginas = ["/", ...(fs.existsSync(path.join(destino, "politica-de-datos.html")) ? ["/politica-de-datos"] : [])];
const hoy = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(destino, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.map((p) => `  <url><loc>${WEB}${p}</loc><lastmod>${hoy}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(destino, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${WEB}/sitemap.xml\n`);

// Crea también el ZIP, por si no se puede arrastrar la carpeta
fs.rmSync(destino + ".zip", { force: true });
require("child_process").execFileSync("zip", ["-rqX", destino + ".zip", "."], { cwd: destino });

console.log("Listo: sube publicar-palacio.zip (o la carpeta), del Escritorio, a Cloudflare.");

// "Lunes a viernes" -> ["Monday", ..., "Friday"]; "Sábados" -> ["Saturday"]
function diasEnIngles(texto) {
  const dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
  const ingles = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const t = texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hallados = dias.map((d, i) => (t.includes(d) ? i : -1)).filter((i) => i >= 0);
  if (!hallados.length) throw new Error(`No entiendo los días "${texto}" del horario en js/config.js`);
  const [desde, hasta] = [hallados[0], hallados[hallados.length - 1]];
  return ingles.slice(desde, t.includes(" a ") ? hasta + 1 : desde + 1);
}
// "8:00 a. m." -> "08:00"; "5:30 p. m." -> "17:30"; "12:00 m." (mediodía) -> "12:00"
function hora24(texto) {
  const m = /(\d{1,2}):(\d{2})\s*(a|p)?/i.exec(texto || "");
  if (!m) throw new Error(`No entiendo la hora "${texto}" del horario en js/config.js`);
  let h = Number(m[1]);
  if (m[3] && m[3].toLowerCase() === "p" && h < 12) h += 12;
  if (m[3] && m[3].toLowerCase() === "a" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}
