/* =========================================================
   CATÁLOGO DE PRODUCTOS
   Organizado así:  categoría → subcategoría → productos.

   FOTOS: guarda cada foto en  img/catalogo/<categoria>/  con el
   nombre que dice "foto". Ejemplo:
     img/catalogo/iluminacion/panel-led-redondo-empotrable.jpg
   Si la foto todavía no existe, se muestra el ícono.

   - Para agregar un producto, copia una línea { ... }, y cambia el
     nombre, el detalle y la foto. No olvides la coma al final.
   - El id de la categoría debe ser igual al de js/config.js.
   ========================================================= */

const CATALOGO = {
  iluminacion: [
    { id: "paneles", nombre: "Paneles LED", icono: "💡", productos: [
      { nombre: "Panel LED redondo empotrable", detalle: "Luz blanca o cálida, varias potencias", foto: "panel-led-redondo-empotrable.jpg" },
      { nombre: "Panel LED cuadrado de sobreponer", detalle: "Para techos sin cielo raso", foto: "panel-led-cuadrado-de-sobreponer.jpg" },
      { nombre: "Panel LED 60x60", detalle: "Ideal para oficinas y locales", foto: "panel-led-60x60.jpg" },
    ]},
    { id: "bombillos", nombre: "Bombillos", icono: "💡", productos: [
      { nombre: "Bombillo LED 9W", detalle: "Rosca E27, bajo consumo", foto: "bombillo-led-9w.jpg" },
      { nombre: "Bombillo LED 12W", detalle: "Más luz para espacios grandes", foto: "bombillo-led-12w.jpg" },
      { nombre: "Bombillo inteligente Wi-Fi", detalle: "Cambia de color desde el celular", foto: "bombillo-inteligente-wi-fi.jpg" },
    ]},
    { id: "cintas", nombre: "Cintas y luces LED", icono: "✨", productos: [
      { nombre: "Cinta LED 5 metros", detalle: "Para muebles, techos y vitrinas", foto: "cinta-led-5-metros.jpg" },
      { nombre: "Manguera LED", detalle: "Para exteriores y fachadas", foto: "manguera-led.jpg" },
      { nombre: "Luces decorativas", detalle: "Para fiestas y temporada navideña", foto: "luces-decorativas.jpg" },
    ]},
    { id: "reflectores", nombre: "Reflectores", icono: "🔦", productos: [
      { nombre: "Reflector LED 50W", detalle: "Para patios, bodegas y parqueaderos", foto: "reflector-led-50w.jpg" },
      { nombre: "Reflector LED 100W", detalle: "Alta potencia para exteriores", foto: "reflector-led-100w.jpg" },
      { nombre: "Reflector solar", detalle: "Se carga con el sol", foto: "reflector-solar-con-sensor.jpg" },
    ]},
    { id: "lamparas", nombre: "Lámparas y tubos", icono: "🏮", productos: [
      { nombre: "Lámpara colgante decorativa", detalle: "Para comedores y salas", foto: "lampara-colgante-decorativa.jpg" },
      { nombre: "Aplique de pared", detalle: "Iluminación de acento", foto: "aplique-de-pared.jpg" },
      { nombre: "Tubo LED T8", detalle: "Reemplazo de tubos fluorescentes", foto: "tubo-led-t8.jpg" },
    ]},
  ],
  herramientas: [
    { id: "electricas", nombre: "Herramientas eléctricas", icono: "🛠", productos: [
      { nombre: "Taladro percutor inalámbrico", detalle: "Con batería y cargador", foto: "taladro-percutor-inalambrico.jpg" },
      { nombre: "Pulidora", detalle: "Para corte y desbaste", foto: "pulidora.jpg" },
      { nombre: "Atornillador inalámbrico", detalle: "Liviano y práctico", foto: "atornillador-inalambrico.jpg" },
    ]},
    { id: "manuales", nombre: "Herramientas manuales", icono: "🔧", productos: [
      { nombre: "Alicate universal", detalle: "Mango aislado", foto: "alicate-universal.jpg" },
      { nombre: "Juego de destornilladores", detalle: "Pala y estrella", foto: "juego-de-destornilladores.jpg" },
      { nombre: "Pelacables", detalle: "Para varios calibres", foto: "pelacables.jpg" },
    ]},
    { id: "medicion", nombre: "Medición", icono: "📟", productos: [
      { nombre: "Pinza amperimétrica digital", detalle: "Mide corriente sin cortar el cable", foto: "pinza-amperimetrica-digital.jpg" },
      { nombre: "Multímetro digital", detalle: "Voltaje, corriente y continuidad", foto: "multimetro-digital.jpg" },
      { nombre: "Detector de voltaje", detalle: "Revisa si hay corriente sin tocar", foto: "detector-de-voltaje.jpg" },
    ]},
  ],
  industriales: [
    { id: "proteccion", nombre: "Protección", icono: "⚡", productos: [
      { nombre: "Breaker termomagnético", detalle: "Varios amperajes", foto: "breaker-termomagnetico.jpg" },
      { nombre: "Totalizador", detalle: "Protección general del tablero", foto: "totalizador.jpg" },
      { nombre: "DPS protector de sobretensión", detalle: "Cuida tus equipos de picos de voltaje", foto: "dps-protector-de-sobretension.jpg" },
    ]},
    { id: "tableros", nombre: "Tableros", icono: "🗄", productos: [
      { nombre: "Caja para breakers", detalle: "De 4 a 24 circuitos", foto: "caja-para-breakers.jpg" },
      { nombre: "Tablero metálico", detalle: "Para instalaciones industriales", foto: "tablero-metalico.jpg" },
    ]},
    { id: "control", nombre: "Control", icono: "🎛", productos: [
      { nombre: "Contactor", detalle: "Para motores y cargas grandes", foto: "contactor.jpg" },
      { nombre: "Relé térmico", detalle: "Protege motores de sobrecarga", foto: "rele-termico.jpg" },
      { nombre: "Temporizador", detalle: "Prende y apaga a la hora que quieras", foto: "temporizador.jpg" },
    ]},
    { id: "instalacion", nombre: "Instalación", icono: "🔌", productos: [
      { nombre: "Tomacorriente doble con polo a tierra", detalle: "Uso residencial y comercial", foto: "tomacorriente-doble-con-polo-a-tierra.jpg" },
      { nombre: "Interruptor sencillo", detalle: "Varios diseños y colores", foto: "interruptor-sencillo.jpg" },
      { nombre: "Tubo conduit", detalle: "Protege el cableado", foto: "tubo-conduit.jpg" },
    ]},
  ],
  seguridad: [
    { id: "cerraduras", nombre: "Cerraduras inteligentes", icono: "🔐", productos: [
      { nombre: "Cerradura digital con huella", detalle: "Huella, clave y tarjeta", foto: "cerradura-digital-con-huella.jpg" },
      { nombre: "Cerradura digital con clave", detalle: "Sin llaves", foto: "cerradura-digital-con-clave.jpg" },
    ]},
    { id: "camaras", nombre: "Cámaras", icono: "📷", productos: [
      { nombre: "Cámara Wi-Fi para interiores", detalle: "Mírala desde el celular", foto: "camara-wi-fi-para-interiores.jpg" },
      { nombre: "Cámara de exteriores", detalle: "Resistente al agua", foto: "camara-de-exteriores.jpg" },
    ]},
    { id: "sensores", nombre: "Sensores y timbres", icono: "📡", productos: [
      { nombre: "Sensor de movimiento", detalle: "Prende la luz al pasar", foto: "sensor-de-movimiento.jpg" },
      { nombre: "Timbre inalámbrico", detalle: "Fácil de instalar", foto: "timbre-inalambrico.jpg" },
    ]},
  ],
  herrajes: [
    { id: "bisagras", nombre: "Bisagras y manijas", icono: "🚪", productos: [
      { nombre: "Bisagras", detalle: "Para puertas y muebles", foto: "bisagras.jpg" },
      { nombre: "Manijas y pomos", detalle: "Varios acabados", foto: "manijas-y-pomos.jpg" },
    ]},
    { id: "fijacion", nombre: "Fijación", icono: "🔩", productos: [
      { nombre: "Chazos y tornillos", detalle: "Para pared y drywall", foto: "chazos-y-tornillos.jpg" },
      { nombre: "Abrazaderas", detalle: "Para tubería y cables", foto: "abrazaderas.jpg" },
    ]},
  ],
  cables: [
    { id: "cableado", nombre: "Cables para instalación", icono: "🧵", productos: [
      { nombre: "Cable THHN calibre 12", detalle: "Por metro o rollo", foto: "cable-thhn-calibre-12.jpg" },
      { nombre: "Cable encauchetado 2x14", detalle: "Para extensiones y equipos", foto: "cable-encauchetado-2x14.jpg" },
    ]},
    { id: "datos", nombre: "Datos y extensiones", icono: "🔗", productos: [
      { nombre: "Cable UTP", detalle: "Para internet y cámaras", foto: "cable-utp.jpg" },
      { nombre: "Extensión eléctrica", detalle: "Varios largos", foto: "extension-electrica.jpg" },
    ]},
  ],
  espejos: [
    { id: "espejos-led", nombre: "Espejos LED", icono: "🪞", productos: [
      { nombre: "Espejo redondo con luz LED", detalle: "Con botón táctil", foto: "espejo-redondo-con-luz-led.jpg" },
      { nombre: "Espejo rectangular con luz LED", detalle: "Para baños y vestiers", foto: "espejo-rectangular-con-luz-led.jpg" },
      { nombre: "Espejo LED antiempañante", detalle: "No se empaña con el vapor", foto: "espejo-led-antiempanante.jpg" },
    ]},
  ],
};
