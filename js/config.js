/* =========================================================
   CONFIGURACIÓN DEL SITIO
   Aquí se cambia casi todo el contenido de la página.
   Los datos marcados con  // CAMBIAR  son de ejemplo.
   ========================================================= */

const CONFIG = {
  negocio: {
    nombre: "El Palacio Eléctrico",
    lema: "Todo para tus proyectos",
    whatsapp: "573235806860",            // solo números, con el 57 de Colombia
    whatsappVisible: "+57 323 580 6860",
    telefono: "+57 323 580 6860",
    correo: "gerencia@elpalacioelectrico.com",
    instagram: "elpalacioelectrico",
    tiktok: "palacio.electrico",          // usuario, sin @
    facebook: "https://www.facebook.com/profile.php?id=100094152866600", // enlace completo. Vacío = el botón no se muestra
    direccion: "Carrera 20 #19-61",
    ciudad: "Centro de Manizales, Caldas, Colombia",
    horario: [
      ["Lunes a viernes", "8:00 a. m. – 5:30 p. m."],
      ["Sábados", "8:00 a. m. – 12:00 m."],
      ["Domingos", "Cerrado"],
    ],
  },

  // Pantalla de carga: frases cortas que aparecen una tras otra.
  historia: [
    "Desde hace años iluminamos los proyectos de Manizales.", // CAMBIAR: año real
    "Hoy somos el aliado de hogares, profesionales y empresas.",
  ],

  // Línea de tiempo. Vacía = no se muestra. CAMBIAR: agrega las fechas reales, así:
  //   ["año", "Felipe Giraldo Gil funda El Palacio Eléctrico en Manizales."],
  lineaDeTiempo: [
  ],

  // Tarjetas grandes de categorías
  // Galería: [archivo dentro de img/galeria, descripción]. Lista vacía = la sección no se muestra.
  galeria: [
    ["01.jpg", "Nuestra fachada en el centro de Manizales"],
    ["02.jpg", "Bodega con tubería conduit y herramientas"],
    ["03.jpg", "La esquina del almacén"],
    ["04.jpg", "Entrada al almacén"],
    ["05.jpg", "Mostrador y lámparas en exhibición"],
    ["06.jpg", "Apliques de pared encendidos"],
    ["07.jpg", "Lámparas colgantes decorativas"],
    ["08.jpg", "Lámparas de techo"],
    ["09.jpg", "Pared de apliques y lámparas"],
    ["10.jpg", "Reflectores y luces solares"],
    ["11.jpg", "Cables y rollos"],
    ["12.jpg", "Tubería y material para obra"],
    ["13.jpg", "Estanterías de materiales eléctricos"],
    ["14.jpg", "Rollos de cable por metro"],
    ["15.jpg", "Interior del almacén"],
    ["16.jpg", "Vitrina sobre la calle"],
  ],

  categorias: [
    { id: "iluminacion", nombre: "Iluminación", etiqueta: "01 / Hogar y comercio", texto: "LED, lámparas y decoración", img: "img/categorias/iluminacion.jpg" },
    { id: "herramientas", nombre: "Herramientas", etiqueta: "02 / Trabajo profesional", texto: "Equipos y accesorios", img: "img/categorias/herramientas.jpg" },
    { id: "industriales", nombre: "Industriales", etiqueta: "03 / Proyectos técnicos", texto: "Control y protección", img: "img/categorias/industriales.jpg" },
    { id: "seguridad", nombre: "Seguridad", etiqueta: "04 / Tecnología", texto: "Cerraduras, cámaras y sensores", img: "img/categorias/seguridad.jpg" },
  ],
  // Enlaces pequeños debajo de las tarjetas
  categoriasExtra: [
    { id: "herrajes", nombre: "Herrajes y accesorios", icono: "⛓" },
    { id: "cables", nombre: "Cables y conductores", icono: "〰" },
    { id: "espejos", nombre: "Espejos y decoración LED", icono: "✺" },
  ],

  // Los productos ahora están en js/catalogo.js

  // Marcas que vendemos. Si tienes el logo, pon la ruta en "logo".
  marcas: [
    { nombre: "Sylvania", logo: "" },
    { nombre: "Magnum", logo: "" },
    { nombre: "Truper", logo: "" },
    { nombre: "Bosch", logo: "" },
    { nombre: "DeWalt", logo: "" },
    { nombre: "Vigla Extreme", logo: "" },
    { nombre: "Ilumax", logo: "" },
    { nombre: "Solei", logo: "" },
  ],

  // Opiniones reales de Google Maps, copiadas tal como las escribió el cliente. Vacía = no se muestra.
  opiniones: [
    { nombre: "Danilo C.", texto: "Tienen gran variedad de lámparas, tomas y elementos relacionados con iluminación. Son muy responsables con las garantías y los precios son bajos comparados con otros locales.", estrellas: 5 },
    { nombre: "Fernando A.", texto: "Excelente la atención por parte de los empleados y buenos precios", estrellas: 5 },
    { nombre: "Luis Felipe G.", texto: "Los mejores en temas de electricidad de iluminación 100%recomendados", estrellas: 5 },
  ],
  // Calificación en Google. Actualízala de vez en cuando, con su fecha.
  // enlace: pega el de Maps (Compartir → Copiar enlace). Vacío = busca el negocio en Maps.
  google: { promedio: "4,4", cuantas: 17, fecha: "diciembre de 2026", enlace: "" },

  preguntas: [
    ["¿Hacen domicilios?", "Sí, a todo Manizales en compras superiores a $300.000. Escríbenos por WhatsApp para coordinar."],
    ["¿Qué medios de pago aceptan?", "Todos: efectivo, transferencia, tarjetas débito y crédito, y más."],
    ["¿Expiden factura electrónica?", "Sí, expedimos factura electrónica a personas naturales y empresas."],
    ["¿Los productos tienen garantía?", "Sí. El tiempo depende del producto: por ejemplo, unos tienen 3 meses y otros 1 año. Pregúntanos por la garantía del que te interesa."],
  ],
};
