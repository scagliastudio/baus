/* Arma el manual a partir de contenido/. No contiene textos de marca. */
{
  const ESTADOS = { proximamente: "Próximamente" };
  const $ = s => document.querySelector(s);
  const ruta = (id, f = "svg") => `descargas/logos/${id}.${f}`;
  const slug = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

  // Normaliza: una sección escrita solo con su nombre queda "próximamente".
  for (const c of MANUAL.capitulos) {
    c.secciones = c.secciones.map(s => typeof s === "string" ? { nombre: s, id: slug(s), estado: "proximamente" } : s);
    for (const s of c.secciones) s.ancla = `${c.id}-${s.id}`;
    const e = c.secciones.map(s => s.estado);
    c.estado = e.every(x => x === "proximamente") ? "proximamente" : e.every(x => x !== "revision") ? "aprobado" : "revision";
  }

  // En la entrega solo se muestra lo que falta: "Próximamente". Los demás estados quedan en los contenidos, sin verse.
  const estado = e => e === "proximamente" ? `<span class="estado ${e}">${ESTADOS[e]}</span>` : "";
  const img = (id, alt, ancho) => `<img src="${ruta(id)}" alt="${alt}"${ancho ? ` style="width:${ancho}%"` : ""}>`;
  const enlace = (href, nombre, f) => `<a class="bajar" href="${href}" download="${href.split("/").pop()}" aria-label="Descargar ${nombre} en ${f.toUpperCase()}">${f.toUpperCase()}</a>`;
  const bajar = (id, nombre = id) => `<div class="bajadas">${["svg", "pdf", "png"].map(f => enlace(ruta(id, f), nombre, f)).join("")}</div>`;

  const bajarFamilia = id => `<button class="bajar" data-familia="${id}" aria-label="Descargar ${MANUAL.tipografias.find(t => t.id === id).nombre} en ZIP">Descargar tipografía</button>`;

  // Un dibujo por tipo de bloque. Los demás capítulos reutilizan estos mismos.
  const sub = b => b.titulo ? `<h3 class="sub">${b.titulo}</h3>` : "";
  const CARPETA = Object.fromEntries(MANUAL.recursosGraficos.flatMap(g => g.items.map(i => [i.archivo, g.carpeta])));
  const rutaRecurso = (id, formato = "svg") => `descargas/${CARPETA[id]}/${id}.${formato}`;
  const grupos = b => MANUAL.recursosGraficos.filter(g => !b.grupos || b.grupos.includes(g.id));
  const recurso = (id, nombre, formato = "svg") => `<div class="bajadas">${(formato === "svg" ? ["svg", "png"] : [formato]).map(f => enlace(rutaRecurso(id, f), nombre, f)).join("")}</div>`;
  const muestra = i => `<div class="lamina f-${i.fondo}"><img src="${rutaRecurso(i.archivo, i.formato)}" alt="" style="width:${i.ancho}"></div>`;
  const foto = i => `<img src="${i.img}" alt="${i.alt}" width="${i.ancho}" height="${i.alto}" style="--r:${(i.ancho / i.alto).toFixed(3)}">`;
  // Selector con paneles: lo usan "formatos" y "pestanas".
  const paneles = (id, nombres, panel) => `<div class="formatos"><fieldset><legend class="oculto">Elegir</legend>${nombres.map((t, n) => `<label><input type="radio" name="${id}" value="${n}"${n ? "" : " checked"}><span>${t}</span></label>`).join("")}</fieldset>${nombres.map((_, n) => `<div class="formato"${n ? " hidden" : ""}>${panel(n)}</div>`).join("")}</div>`;
  const BLOQUES = {
    formas: b => `${sub(b)}<ul class="kit">${MANUAL.kitFormas.map(k => `<li><div><h3>${k.nombre}</h3><p>${k.texto}</p></div><ul>${k.ids.map(id => `<li><div class="lamina f-suave"><img src="descargas/miscelanea/formas/${id}.svg" alt="Forma ${id}"></div><div class="bajadas">${["svg", "png"].map(f => enlace(`descargas/miscelanea/formas/${id}.${f}`, id, f)).join("")}</div></li>`).join("")}</ul></li>`).join("")}</ul><button class="bajar" data-kit>Descargar las trece formas en ZIP</button>`,
    lectura: b => `<div class="lectura">${sub(b)}${b.parrafos.map(p => `<p>${p}</p>`).join("")}</div>`,
    cita: b => `<figure class="cita"><blockquote>${b.texto}</blockquote><figcaption><strong>Dónde se usa.</strong> ${b.uso}</figcaption></figure>`,
    manifiesto: b => `<div class="manifiesto">${sub(b)}${b.estrofas.map(e => `<p>${e.join("<br>")}</p>`).join("")}<p class="cierre">${b.cierre}</p></div>`,
    acrostico: b => `${sub(b)}<ul class="acrostico">${b.items.map(([l, t]) => `<li><span aria-hidden="true">${l}</span><p>${t}</p></li>`).join("")}</ul>`,
    frases: b => `${sub(b)}<ul class="frases">${b.items.map(t => `<li>${t}</li>`).join("")}</ul>`,
    pestanas: b => paneles(b.id, b.items.map(i => i.nombre), n => b.items[n].bloques.map(x => BLOQUES[x.tipo](x)).join("")) + (b.nota ? `<p class="nota">${b.nota}</p>` : ""),
    perfil: b => `<div class="perfil"><div><h3>${b.nombre}</h3><p>${b.quien}</p></div><div><h4>Qué le preocupa</h4><ul>${b.preocupa.map(t => `<li>${t}</li>`).join("")}</ul></div><div><h4>Qué le da Baus</h4><ul>${b.da.map(t => `<li>${t}</li>`).join("")}</ul></div><p class="decimos">${b.decimos}</p></div>`,
    recursos: b => grupos(b).map(g => `<h3 class="sub">${g.titulo}</h3><ul class="fichas recursos${g.pieza ? ` piezas-${g.id}` : ""}">${g.items.map(i => `<li>${muestra(i)}<h4>${i.nombre}</h4><p>${i.texto}</p>${recurso(i.archivo, i.nombre, i.formato)}</li>`).join("")}</ul>`).join(""),
    recursosArchivos: b => grupos(b).map(g => `<h3 class="sub">${g.titulo}</h3><ul class="archivos recursos${g.pieza ? " con-piezas" : ""}">${g.items.map(i => `<li>${muestra(i)}<div><h4>${i.nombre}</h4><p>${i.texto}</p></div>${recurso(i.archivo, i.nombre, i.formato)}</li>`).join("")}</ul>`).join(""),
    tira: b => `<div class="tira">${sub(b)}<p>${b.texto}</p><ol style="--n:${b.items.length}">${b.items.map(i => `<li><div${i.guia ? ' class="guia"' : ""}><img src="${i.img}" alt="${i.alt}" width="${(b.medidas || [1080])[0]}" height="${(b.medidas || [0, 1350])[1]}"></div><span>${i.nombre}</span></li>`).join("")}</ol></div>`,
    imagenes: b => `<div class="imagenes${b.fila ? " fila" : ""}">${b.items.map(foto).join("")}</div>`,
    pantallas: b => `<div class="pantallas">${b.items.map(i => `<figure style="--r:${(i.ancho / i.alto).toFixed(3)}">${foto(i)}<figcaption>${i.nombre}</figcaption></figure>`).join("")}</div>`,
    paleta: b => {
      const rgb = h => [1, 3, 5].map(n => parseInt(h.slice(n, n + 2), 16)).join(", ");
      return `<div class="franjas" aria-hidden="true">${b.items.map(i => `<span style="flex:${i.parte};background:var(--${i.token})"></span>`).join("")}</div>
        <ul class="paleta">${b.items.map(i => `<li><span class="punto" style="background:var(--${i.token})"></span><h3>${i.nombre}, ${i.parte} %</h3><p>${i.texto}</p><dl class="valores"><div><dt>RGB</dt><dd>${rgb(i.hex)}</dd></div><div><dt>CMYK</dt><dd>${i.cmyk}</dd></div><div><dt>Pantone</dt><dd>${i.pantone}</dd></div></dl><button class="copiar" data-copiar="${i.hex}" aria-label="Copiar ${i.hex}">${i.hex}</button></li>`).join("")}</ul>`;
    },
    degradados: b => `${sub(b)}<ul class="fichas degradados">${b.items.map(i => `<li><div class="degradado ${i.token}"></div><h3>${i.nombre}</h3><p>${i.texto}</p><p>${i.pasos}</p>${recurso(i.archivo, i.nombre, i.formato)}</li>`).join("")}</ul>`,
    contraste: b => `${sub(b)}<ul class="contraste">${b.items.map(i => `<li><span class="aa-par" style="color:var(--${i.texto});background:var(--${i.fondo})" aria-hidden="true">Aa</span><strong>${i.nombre}</strong><span>${i.valor}</span><p>${i.uso}</p></li>`).join("")}</ul><p class="nota">${b.nota}</p>`,
    piezas: b => `<ul class="piezas">${b.items.map(i => `<li><div class="ficha-pieza"><h3>${i.titulo}</h3><p>${i.texto}</p><ul>${i.datos.map(d => `<li>${d}</li>`).join("")}</ul>${i.recurso ? recurso(i.recurso, i.titulo) : ""}</div><div class="escenas">${PIEZAS[i.pieza]()}</div></li>`).join("")}</ul>`,
    // Apertura y cierre del logotipo. Se mueven al entrar en pantalla y con el botón; en video, para descargar.
    firma: b => `${sub(b)}<div class="motion firmas"><p class="firmas-texto">${b.texto}</p><ul class="fichas">${b.items.map(i => `<li>${FIRMA[i.escena]()}<h3>${i.nombre}</h3><p>${i.texto}</p><div class="bajadas">${i.videos.map(v => `<a class="bajar" href="descargas/motion/${v.archivo}.mp4" download="${v.archivo}.mp4" aria-label="Descargar ${i.nombre}, ${v.nombre}, en MP4">MP4 ${v.nombre}</a>`).join("")}</div></li>`).join("")}</ul><button type="button" class="p-boton secundario" data-repetir>Ver de nuevo</button></div>`,
    motion: b => `${sub(b)}<div class="motion"><div class="escena animada">${PIEZAS.conMiscelanea()}</div><button type="button" class="p-boton secundario" data-repetir>Ver de nuevo</button></div>`,
    ecosistema: b => `<ul class="ecosistema">${b.items.map(i => `<li${i.activa ? ' class="activa"' : ""}><p>${i.rol}</p><img src="${i.img}" alt="${i.alt}"></li>`).join("")}</ul>`,
    // El área se dibuja con la "B" del propio archivo: sus primeros 174 × 214 px.
    resguardo: b => `<div class="resguardos">${b.items.map(({ logo, alt, ancho: w, alto: h }) => {
      const B = { w: 174, h: 214 }, W = w + 2 * B.w, H = h + 2 * B.h, cx = B.w + (w - B.w) / 2;
      const letra = (x, y) => `<svg x="${x}" y="${y}" width="${B.w}" height="${B.h}" viewBox="0 0 ${B.w} ${B.h}"><image href="${ruta(logo)}" width="${w}" height="${h}"/></svg>`;
      return `<figure style="--w:${W}"><svg viewBox="-3 -3 ${W + 6} ${H + 6}" role="img" aria-label="${alt} con su área de resguardo">
        <rect class="area" width="${W}" height="${H}"/><rect class="signo" x="${B.w}" y="${B.h}" width="${w}" height="${h}"/>
        <g class="modulo">${letra(0, B.h)}${letra(B.w + w, B.h)}${letra(cx, 0)}${letra(cx, B.h + h)}</g>
        <image href="${ruta(logo)}" x="${B.w}" y="${B.h}" width="${w}" height="${h}"/></svg></figure>`;
    }).join("")}</div>`,
    familias: b => `<ul class="familias">${b.items.map(i => `<li style="font-family:var(--${i.voz})"><p class="aa" aria-hidden="true">Aa</p><p class="abc">ABCDEFGHIJKLMNÑOPQRSTUVWXYZ<br>abcdefghijklmnñopqrstuvwxyz<br>0123456789</p><div><h3>${i.nombre}</h3><p>${i.rol}. ${i.texto}</p>${bajarFamilia(i.id)}</div></li>`).join("")}</ul>`,
    // Un selector por grupo. La muestra respeta la proporción entre niveles y se achica si no entra.
    formatos: b => paneles(b.id, b.formatos.map(f => f.nombre), n => {
      const f = b.formatos[n], base = x => Array.isArray(x) ? x[0] : x;
      return `<p class="dato">${f.dato}.</p>${f.tabla ? BLOQUES.tabla(f.tabla) : `<ul class="escala">${Object.entries(f.medidas).map(([k, m]) => {
        const v = MANUAL.niveles[k];
        return `<li><div class="medidas"><h3>${v.nombre}</h3><p><strong>${Array.isArray(m) ? m.join(" a ") : m} ${f.unidad}</strong></p><p>${v.detalle}. Interlineado&nbsp;${String(v.alto).replace(".", ",")}</p></div>
          <p class="muestra-tipo" style="--p:${(base(m) / base(f.medidas.titular)).toFixed(4)};--t:${f.muestra}px;font-weight:${v.peso};line-height:${v.alto};letter-spacing:${v.inter || 0}">${v.muestra}</p></li>`;
      }).join("")}</ul>`}${f.nota ? `<p class="nota">${f.nota}</p>` : ""}`;
    }),
    tabla: b => `<div class="tabla">${b.titulo ? `<h3>${b.titulo}</h3>` : ""}<table><thead><tr>${b.columnas.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${b.filas.map(f => `<tr>${f.map((t, n) => n ? `<td data-l="${b.columnas[n]}">${t}</td>` : `<th scope="row">${t}</th>`).join("")}</tr>`).join("")}</tbody></table>${b.nota ? `<p class="nota">${b.nota}</p>` : ""}</div>`,
    fuentes: b => `<div class="fuentes"><h3>Fuentes</h3><ol>${b.items.map(i => `<li>${i.texto} <a href="${i.url}" target="_blank" rel="noopener">Ver fuente</a></li>`).join("")}</ol></div>`,
    muestra: b => `<div class="muestra">${img(b.logo, b.alt)}</div>`,
    puntos: b => `${sub(b)}<dl class="puntos">${b.items.map(i => `<div><dt>${i.titulo}</dt><dd>${i.texto}</dd></div>`).join("")}</dl>`,
    fichas: b => `<ul class="fichas">${b.items.map(i => `<li><div class="lamina f-${i.fondo || "suave"}"><div class="firma" style="width:${i.ancho}%">${img(i.logo, i.alt, 100)}</div></div><h3>${i.titulo}</h3><p>${i.texto}</p>${i.descarga ? bajar(i.logo, i.alt) : ""}</li>`).join("")}</ul>`,
    // Cada mal uso se dibuja con el logotipo real, alterado desde estilos.css.
    incorrectos: b => `<ul class="fichas incorrectos">${b.items.map(i => `<li><div class="lamina mal-${i.uso}">${i.uso === "separar" ? `<div class="partido"><i></i><i></i></div>` : img("bauspet-positivo", "", 62)}</div><h3>${i.titulo}</h3><p>${i.texto}</p></li>`).join("")}</ul>`,
    pendientes: b => `${sub(b)}<dl class="puntos pendientes">${b.items.map(i => `<div><dt>${i.titulo}</dt><dd>${i.texto}</dd></div>`).join("")}</dl>`,
    archivos: () => `<ul class="archivos">${MANUAL.archivos.map(a => `<li><div class="lamina f-${a.fondo}">${img(a.id, "", a.ancho || 74)}</div><div><h3>${a.nombre}</h3><p>${a.texto}</p></div>${bajar(a.id, a.nombre)}</li>`).join("")}</ul>`,
    tipografias: () => `<ul class="archivos">${MANUAL.tipografias.map(t => `<li><div class="lamina f-blanco aa-chica" style="font-family:var(--${t.voz})" aria-hidden="true">Aa</div><div><h3>${t.nombre}</h3><p>${t.texto}</p></div>${bajarFamilia(t.id)}</li>`).join("")}</ul>`,
    historial: b => `<dl class="puntos">${b.items.map(i => `<div><dt>Versión ${i.version}</dt><dd>${i.texto}<br><span class="fecha">${i.fecha}</span></dd></div>`).join("")}</dl>`
  };

  // Ritmo de elipses: altura constante, ancho que se comprime y se expande.
  const elipses = () => {
    let x = 0, s = "";
    for (let i = 0; x < 1500; i++) {
      const r = 16 + 38 * (0.5 + 0.5 * Math.sin(i * 0.55));
      x += r; s += `<ellipse cx="${x.toFixed(1)}" cy="60" rx="${(r + 1).toFixed(1)}" ry="54"/>`; x += r;
    }
    return `<svg class="elipses" viewBox="0 0 1440 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  };

  const inicio = () => `
    <section class="portada">
      <div class="portada-texto"><h1>Manual de marca</h1><p>${MANUAL.bajada}</p></div>
      ${elipses()}
      <img class="portada-logo" src="${ruta("bauspet-negativo")}" alt="BausPet">
    </section>
    <ol class="capitulos">${MANUAL.capitulos.map(c => `
      <li><a href="#${c.id}"><span class="num">${c.numero}</span><span class="cap"><strong>${c.titulo}</strong><span>${c.resumen}</span></span>${estado(c.estado)}</a></li>`).join("")}
    </ol>
    <p class="pie">Versión ${MANUAL.version}, ${MANUAL.fecha}</p>`;

  const seccion = s => s.bloques ? `
    <section class="seccion" id="${s.ancla}" aria-labelledby="t-${s.ancla}">
      <header><div class="etiqueta">${s.titulo === `${s.nombre}.` ? "" : `<span>${s.nombre}</span>`}${estado(s.estado)}</div>
      <h2 id="t-${s.ancla}">${s.titulo}${s.acento ? ` <em>${s.acento}</em>` : ""}</h2>
      ${s.texto ? `<p class="texto">${s.texto}</p>` : ""}</header>
      ${s.bloques.map(b => BLOQUES[b.tipo](b)).join("")}
    </section>` : `
    <section class="seccion vacia" id="${s.ancla}"><h2>${s.nombre}</h2>${estado(s.estado)}</section>`;

  const capitulo = c => {
    const sig = MANUAL.capitulos[MANUAL.capitulos.indexOf(c) + 1];
    return `<header class="apertura"><p class="num">${c.numero}</p><h1>${c.titulo}</h1><p>${c.resumen}</p></header>
      ${c.secciones.map(seccion).join("")}
      ${sig ? `<a class="siguiente" href="#${sig.id}"><span>Siguiente capítulo</span><strong>${sig.titulo}</strong></a>` : `<a class="siguiente" href="#inicio"><span>Volver al</span><strong>Inicio</strong></a>`}`;
  };

  $("#menu").innerHTML = `<ol>${MANUAL.capitulos.map(c => `<li data-cap="${c.id}"><a href="#${c.id}">${c.numero}. ${c.titulo}</a>
    <ol>${c.secciones.map(s => `<li><a href="#${s.ancla}">${s.nombre}</a></li>`).join("")}</ol></li>`).join("")}</ol>`;

  const menu = abierto => { document.body.classList.toggle("menu-abierto", abierto); $("#abrir-menu").setAttribute("aria-expanded", abierto); };
  $("#abrir-menu").onclick = () => menu(!document.body.classList.contains("menu-abierto"));
  addEventListener("keydown", e => { if (e.key === "Escape") { menu(false); } });

  const marcar = ancla => {
    for (const a of document.querySelectorAll("#menu a")) {
      if (a.hash === "#" + ancla) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    }
  };
  const mirar = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) marcar(e.target.id); }, { rootMargin: "-20% 0px -70% 0px" });

  const entrar = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add("animada"); entrar.unobserve(e.target); } }, { threshold: .5 });

  document.addEventListener("change", e => {
    const g = e.target.closest(".formatos");
    if (g) g.querySelectorAll(".formato").forEach((f, n) => { f.hidden = n !== +e.target.value; });
  });

  let actual = null;
  const ir = () => {
    const h = location.hash.slice(1);
    if (h === "contenido") return;
    const cap = MANUAL.capitulos.find(c => c.id === h || c.secciones.some(s => s.ancla === h));
    const vista = cap ? cap.id : "inicio";
    const primera = actual === null;
    if (vista !== actual) {
      actual = vista;
      mirar.disconnect();
      $("#contenido").innerHTML = cap ? capitulo(cap) : inicio();
      document.body.dataset.vista = cap ? "capitulo" : "inicio";
      document.title = cap ? `${cap.titulo} | Manual de marca BausPet` : "Manual de marca BausPet";
      for (const li of document.querySelectorAll("#menu [data-cap]")) li.classList.toggle("activo", li.dataset.cap === vista);
      for (const s of document.querySelectorAll(".seccion")) mirar.observe(s);
      entrar.disconnect();
      for (const f of document.querySelectorAll(".firma-escena")) entrar.observe(f);
      if (!primera) $("#contenido").focus({ preventScroll: true });
    }
    menu(false);
    const destino = cap && h !== cap.id && document.getElementById(h);
    if (destino) {
      const llegar = () => destino.scrollIntoView();
      llegar();
      // Las imágenes cambian la altura al cargar: se corrige una vez.
      Promise.all([...document.images].map(i => i.decode().catch(() => {}))).then(() => { if (location.hash.slice(1) === h) llegar(); });
    } else scrollTo(0, 0);
    marcar(h);
  };
  addEventListener("hashchange", ir);

  // En un sitio común alcanza con el enlace. En la vista previa de Claude se usa su propia descarga.
  const avisar = t => { $("#aviso").textContent = t; clearTimeout(avisar.t); avisar.t = setTimeout(() => { $("#aviso").textContent = ""; }, 4000); };
  const guardar = async (nombre, blob) => {
    if (window.claude?.use) {
      const d = await window.claude.use("downloads");
      if (!d) return avisar("La descarga no está disponible en esta vista.");
      return d.save({ filename: nombre, data: blob });
    }
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: nombre });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  const traer = async url => {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    return r.blob();
  };

  // ZIP sin compresión: alcanza para juntar los archivos de una familia.
  const TABLA = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc32 = b => { let c = ~0; for (const x of b) c = TABLA[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const bytes = campos => { // [valor, tamaño] en little endian
    const v = new DataView(new ArrayBuffer(campos.reduce((n, c) => n + c[1], 0)));
    let p = 0;
    for (const [x, n] of campos) { if (n === 2) v.setUint16(p, x, true); else v.setUint32(p, x, true); p += n; }
    return v.buffer;
  };
  const zip = archivos => {
    const cuerpo = [], indice = [], f = new Date();
    const hora = f.getHours() << 11 | f.getMinutes() << 5 | f.getSeconds() >> 1, dia = (f.getFullYear() - 1980) << 9 | (f.getMonth() + 1) << 5 | f.getDate();
    let pos = 0, largo = 0;
    for (const { nombre, datos } of archivos) {
      const n = new TextEncoder().encode(nombre);
      const comun = [[20, 2], [0x800, 2], [0, 2], [hora, 2], [dia, 2], [crc32(datos), 4], [datos.length, 4], [datos.length, 4], [n.length, 2], [0, 2]];
      cuerpo.push(bytes([[0x04034b50, 4], ...comun]), n, datos);
      indice.push(bytes([[0x02014b50, 4], [20, 2], ...comun, [0, 2], [0, 2], [0, 2], [0, 4], [pos, 4]]), n);
      pos += 30 + n.length + datos.length;
      largo += 46 + n.length;
    }
    return new Blob([...cuerpo, ...indice, bytes([[0x06054b50, 4], [0, 2], [0, 2], [archivos.length, 2], [archivos.length, 2], [largo, 4], [pos, 4], [0, 2]])], { type: "application/zip" });
  };

  document.addEventListener("click", async e => {
    const c = e.target.closest("[data-copiar]"), r = e.target.closest("[data-repetir]");
    if (c) return navigator.clipboard.writeText(c.dataset.copiar).then(() => avisar(`${c.dataset.copiar} copiado`), () => avisar("No se pudo copiar. Seleccioná el código."));
    if (r) { for (const x of r.closest(".motion").querySelectorAll(".escena")) {
      x.classList.remove("animada"); void x.offsetWidth; x.classList.add("animada");
      for (const a of x.getAnimations({ subtree: true })) { a.currentTime = 0; a.play(); }
    } return; }
    const b = e.target.closest(".bajar");
    if (!b || (b.localName === "a" && !window.claude?.use)) return;
    e.preventDefault();
    try {
      if ("kit" in b.dataset) {
        const ids = MANUAL.kitFormas.flatMap(k => k.ids);
        const archivos = await Promise.all(ids.flatMap(id => [`${id}.svg`, `${id}.png`]).map(async n => ({ nombre: `formas/${n}`, datos: new Uint8Array(await (await traer(`descargas/miscelanea/formas/${n}`)).arrayBuffer()) })));
        await guardar("bauspet-formas.zip", zip(archivos));
      } else if (b.dataset.familia) {
        const t = MANUAL.tipografias.find(x => x.id === b.dataset.familia);
        const archivos = await Promise.all(t.archivos.map(async a => ({ nombre: `${t.id}/${a}`, datos: new Uint8Array(await (await traer(`descargas/tipografias/${t.id}/${a}`)).arrayBuffer()) })));
        await guardar(`${t.id}.zip`, zip(archivos));
      } else await guardar(b.download, await traer(b.getAttribute("href")));
    } catch (error) {
      if (error?.code !== "declined") avisar("No se descargó el archivo. Probá de nuevo.");
    }
  });

  ir();
}
