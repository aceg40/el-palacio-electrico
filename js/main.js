/* Lógica del sitio. El contenido se edita en js/config.js */
(() => {
  const C = CONFIG, N = C.negocio;
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const waLink = (msg) => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(msg)}`;
  // Para Google Maps se busca por el nombre: así sale el perfil real del negocio (con la dirección escrita,
  // Google se confunde y pone el pin lejos). Si algún día falla, se puede cambiar en config.js por "buscarEnMaps"
  const enMaps = encodeURIComponent(N.buscarEnMaps || `${N.nombre}, Manizales`);

  /* ---------- Pantalla de carga ---------- */
  const loader = $("#loader");
  const cerrarLoader = () => { loader.classList.add("is-hidden"); sessionStorage.setItem("intro", "1"); };
  if (sessionStorage.getItem("intro")) {
    loader.remove();
  } else {
    document.body.classList.add("no-scroll");
    const txt = $("#loaderText"), bar = $("#loaderBar");
    let i = 0;
    const paso = () => {
      if (i >= C.historia.length) return;
      txt.innerHTML = `<p class="fade-in">${esc(C.historia[i])}</p>`;
      bar.style.width = `${((i + 1) / C.historia.length) * 100}%`;
      i++;
      setTimeout(i < C.historia.length ? paso : fin, i < C.historia.length ? 2200 : 3000);
    };
    const fin = () => { cerrarLoader(); document.body.classList.remove("no-scroll"); };
    paso();
    $("#loaderSkip").addEventListener("click", fin);
  }

  /* ---------- Menú ---------- */
  const nav = $("#nav");
  $("#menuBtn").addEventListener("click", () => nav.classList.toggle("is-open"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("is-open")));

  /* ---------- Enlaces ---------- */
  document.querySelectorAll(".js-wa").forEach((a) => {
    a.href = waLink(`Hola, quiero información de ${N.nombre}.`);
    a.target = "_blank"; a.rel = "noopener";
  });
  // Redes sociales: si un enlace está vacío en config.js, sus botones no se muestran
  const redes = {
    ig: N.instagram && `https://www.instagram.com/${N.instagram}`,
    tiktok: N.tiktok && `https://www.tiktok.com/@${N.tiktok}`,
    facebook: N.facebook,
  };
  for (const [red, url] of Object.entries(redes)) {
    document.querySelectorAll(`.js-${red}`).forEach((a) => {
      a.hidden = !url;
      if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  /* ---------- Categorías ---------- */
  $("#catGrid").innerHTML = C.categorias.map((c) => `
    <a href="#productos" class="cat-card" data-cat="${c.id}" ${c.img ? `style="background-image:url('${c.img}')"` : ""}>
      <span class="cat-card__label">${esc(c.etiqueta)}</span>
      <strong>${esc(c.nombre)}</strong>
      <small>${esc(c.texto)}</small><span class="cat-card__arrow">↗</span>
    </a>`).join("");
  $("#catExtra").innerHTML = C.categoriasExtra.map((c) =>
    `<a href="#productos" data-cat="${c.id}"><span>${c.icono}</span> ${esc(c.nombre)} ↗</a>`).join("");
  document.querySelectorAll("[data-cat]").forEach((el) => el.addEventListener("click", () => setFiltro(el.dataset.cat)));

  /* ---------- Catálogo (los productos están en js/catalogo.js) ---------- */
  const todas = [...C.categorias, ...C.categoriasExtra];
  const nombreCat = (id) => (todas.find((c) => c.id === id) || {}).nombre || "";
  // Convierte el catálogo en una sola lista: cada producto sabe su categoría y subcategoría
  const productos = Object.entries(CATALOGO).flatMap(([cat, subs]) =>
    subs.flatMap((s) => s.productos.map((p) => ({ ...p, cat, sub: s.id, subNombre: s.nombre, icono: s.icono }))));
  const sinTildes = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  let filtro = "todos", sub = "todas", busqueda = "";
  $("#filters").innerHTML = [`<button data-f="todos">Todos</button>`,
    ...todas.filter((c) => CATALOGO[c.id]).map((c) => `<button data-f="${c.id}">${esc(c.nombre.split(" ")[0])}</button>`)].join("");
  $("#filters").addEventListener("click", (e) => { if (e.target.dataset.f) setFiltro(e.target.dataset.f); });
  $("#subfilters").addEventListener("click", (e) => { if (e.target.dataset.s) { sub = e.target.dataset.s; pintarProductos(); } });
  $("#search").addEventListener("input", (e) => { busqueda = sinTildes(e.target.value.trim()); pintarProductos(); });

  function setFiltro(f) { filtro = f; sub = "todas"; pintarProductos(); }

  function pintarSubfiltros() {
    const subs = CATALOGO[filtro] || [];
    $("#subfilters").hidden = subs.length === 0;
    $("#subfilters").innerHTML = [`<button data-s="todas">Todo ${esc(nombreCat(filtro).toLowerCase())}</button>`,
      ...subs.map((s) => `<button data-s="${s.id}">${s.icono} ${esc(s.nombre)} <small>${s.productos.length}</small></button>`)].join("");
    document.querySelectorAll("#subfilters button").forEach((b) => b.classList.toggle("is-active", b.dataset.s === sub));
  }

  function pintarProductos() {
    document.querySelectorAll("#filters button").forEach((b) => b.classList.toggle("is-active", b.dataset.f === filtro));
    pintarSubfiltros();
    const lista = productos.filter((p) =>
      (filtro === "todos" || p.cat === filtro) &&
      (sub === "todas" || p.sub === sub) &&
      sinTildes(`${p.nombre} ${p.subNombre} ${p.detalle}`).includes(busqueda));
    $("#prodCount").textContent = `${lista.length} ${lista.length === 1 ? "producto" : "productos"}`;
    $("#prodGrid").innerHTML = lista.length ? lista.map((p) => {
      const src = p.foto ? `img/catalogo/${p.cat}/${p.foto}` : "";
      return `
      <article class="prod">
        <div class="prod__img">
          <span class="prod__tag">${esc(p.subNombre)}</span>
          <span class="prod__icon">${p.icono}</span>
          ${src ? `<img src="${src}" alt="${esc(p.nombre)}" loading="lazy" data-zoom onerror="this.remove()">` : ""}
        </div>
        <p class="prod__cat">${esc(nombreCat(p.cat))}</p>
        <h3>${esc(p.nombre)}</h3>
        <p class="prod__detail">${esc(p.detalle || "")}</p>
        <p class="prod__price">Precio a consultar</p>
        <button class="btn btn--primary btn--block" data-add="${esc(p.nombre)}">+ Agregar</button>
      </article>`;
    }).join("") : `<p class="note">No encontramos ese producto. Escríbenos y te ayudamos.</p>`;
  }
  pintarProductos();

  /* ---------- Foto ampliada ---------- */
  const zoom = $("#zoom");
  // Sirve para el catálogo y la galería: cualquier foto con data-zoom (o el botón que la contiene)
  document.addEventListener("click", (e) => {
    const img = e.target.closest(".galeria__foto")?.querySelector("img") || (e.target.matches("img[data-zoom]") && e.target);
    if (!img) return;
    $("#zoomImg").src = img.src;
    $("#zoomImg").alt = img.alt;
    $("#zoomCaption").textContent = img.alt;
    zoom.showModal();
  });
  zoom.addEventListener("click", (e) => { if (e.target === zoom || e.target.matches("[data-close]")) zoom.close(); });

  /* ---------- Lista de cotización ---------- */
  let carrito = JSON.parse(localStorage.getItem("cotizacion") || "{}");
  const guardar = () => { localStorage.setItem("cotizacion", JSON.stringify(carrito)); pintarCarrito(); };
  function pintarCarrito() {
    const items = Object.entries(carrito);
    $("#cartCount").textContent = items.reduce((s, [, n]) => s + n, 0);
    $("#cartEmpty").hidden = items.length > 0;
    $("#cartSend").disabled = items.length === 0;
    $("#cartList").innerHTML = items.map(([nombre, n]) => `
      <li><span>${esc(nombre)}</span>
        <span class="qty"><button data-q="-1" data-n="${esc(nombre)}">−</button>${n}<button data-q="1" data-n="${esc(nombre)}">+</button></span></li>`).join("");
  }
  $("#prodGrid").addEventListener("click", (e) => {
    const n = e.target.dataset.add; if (!n) return;
    carrito[n] = (carrito[n] || 0) + 1; guardar();
    e.target.textContent = "✓ Agregado"; setTimeout(() => (e.target.textContent = "+ Agregar"), 1200);
  });
  $("#cartList").addEventListener("click", (e) => {
    const n = e.target.dataset.n; if (!n) return;
    carrito[n] += Number(e.target.dataset.q); if (carrito[n] <= 0) delete carrito[n]; guardar();
  });
  const abrir = (v) => { $("#cart").classList.toggle("is-open", v); $("#cart").setAttribute("aria-hidden", String(!v)); $("#overlay").classList.toggle("is-open", v); };
  $("#cartBtn").addEventListener("click", () => abrir(true));
  $("#cartClose").addEventListener("click", () => abrir(false));
  $("#overlay").addEventListener("click", () => abrir(false));
  $("#cartSend").addEventListener("click", () => {
    const lineas = Object.entries(carrito).map(([n, q]) => `• ${q} x ${n}`).join("\n");
    window.open(waLink(`Hola, quiero cotizar estos productos:\n${lineas}`), "_blank");
  });
  pintarCarrito();

  /* ---------- Marcas ---------- */
  const marca = (m) => `<span class="brand-chip">${m.logo ? `<img src="${m.logo}" alt="${esc(m.nombre)}">` : esc(m.nombre)}</span>`;
  const chips = C.marcas.map(marca).join("");
  $("#brandTrack").innerHTML = chips + chips; // duplicado para el movimiento continuo

  /* ---------- Historia, opiniones, FAQ ---------- */
  // Si una lista está vacía en config.js, su sección no se muestra
  $("#historia").hidden = C.lineaDeTiempo.length === 0;
  $("#opiniones").hidden = C.opiniones.length === 0;
  const galeria = C.galeria || [];
  $("#galeria").hidden = galeria.length === 0;
  document.querySelectorAll('a[href="#galeria"]').forEach((a) => { a.hidden = galeria.length === 0; });
  $("#galeriaGrid").innerHTML = galeria.map(([f, t]) =>
    `<button type="button" class="galeria__foto" aria-label="Ver foto: ${esc(t)}"><img src="img/galeria/${esc(f)}" alt="${esc(t)}" loading="lazy" data-zoom></button>`).join("");
  $("#timeline").innerHTML = C.lineaDeTiempo.map(([a, t]) => `<li><b>${esc(a)}</b><p>${esc(t)}</p></li>`).join("");
  $("#reviews").innerHTML = C.opiniones.map((o) => `
    <blockquote class="review"><p class="stars">${"★".repeat(o.estrellas)}</p><p>${esc(o.texto)}</p><cite>${esc(o.nombre)}</cite></blockquote>`).join("");
  $("#gPromedio").textContent = `${C.google.promedio} ★`;
  $("#gDetalle").textContent = `(${C.google.cuantas} reseñas, ${C.google.fecha})`;
  $("#gEnlace").href = C.google.enlace || `https://www.google.com/maps/search/?api=1&query=${enMaps}`;
  $("#faqList").innerHTML = C.preguntas.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  /* ---------- Contacto y mapa ---------- */
  $("#cDir").innerHTML = `${esc(N.direccion)}<br>${esc(N.ciudad)}`;
  $("#cMaps").href = `https://www.google.com/maps/dir/?api=1&destination=${enMaps}`; // abre la ruta para llegar
  $("#cMap").src = `https://maps.google.com/maps?q=${enMaps}&z=16&output=embed`;
  $("#cHorario").innerHTML = N.horario.map(([d, h]) => `<li><span>${esc(d)}</span><span>${esc(h)}</span></li>`).join("");
  $("#cDatos").innerHTML = `
    <li><span>WhatsApp</span><a class="hl" href="${waLink("Hola")}" target="_blank" rel="noopener">${esc(N.whatsappVisible)}</a></li>
    <li><span>Teléfono</span><a href="tel:${N.telefono.replace(/[^\d+]/g, "")}">${esc(N.telefono)}</a></li>
    <li><span>Correo</span><a href="mailto:${N.correo}">${esc(N.correo)}</a></li>
    <li><span>Instagram</span><a href="https://instagram.com/${N.instagram}" target="_blank" rel="noopener">@${esc(N.instagram)}</a></li>`;
  $("#year").textContent = new Date().getFullYear();
})();
