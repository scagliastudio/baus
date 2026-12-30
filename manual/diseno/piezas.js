/* Componentes de la landing, con sus medidas reales. Estilos en piezas.css.
   Los usan los bloques "piezas" y "motion" de sitio.js.
   Los trazos son los de descargas/mascaras/ y descargas/miscelanea/: si cambia una máscara, actualizarla también acá. */
const PIEZAS = (() => {
  const MASCARAS = {
    vertical: { w: 800, h: 1000, d: "M94,4.8C297.9,-0.1,502.1,-0.1,706,4.8C754.6,6,792.8,44.2,794,92.8C800.5,364.2,800.5,635.8,794,907.2C792.8,955.8,754.6,994,706,995.2C502.1,1000.1,297.9,1000.1,94,995.2C45.4,994,7.2,955.8,6,907.2C-0.5,635.8,-0.5,364.2,6,92.8C7.2,44.2,45.4,6,94,4.8Z" },
    horizontal: { w: 1200, h: 900, d: "M104.4,7.2C434.7,-0.7,765.3,-0.7,1095.6,7.2C1150.3,8.5,1193.3,51.5,1194.6,106.2C1200.1,335.3,1200.1,564.7,1194.6,793.8C1193.3,848.5,1150.3,891.5,1095.6,892.8C765.3,900.7,434.7,900.7,104.4,892.8C49.7,891.5,6.7,848.5,5.4,793.8C-0.1,564.7,-0.1,335.3,5.4,106.2C6.7,51.5,49.7,8.5,104.4,7.2Z" }
  };
  const BANDA = "M495.7 201.4C485.7 137.7 503.9 84.8 523.3 82.4C543 79.8 556.2 128.2 565.2 191.7C573.8 255.2 575.2 307.8 556.6 310.4C538.3 313.1 505.4 265.1 495.7 201.4Z M405.4 214C394.1 150.2 416.8 96.3 442.2 93C468 89.6 486.4 137.7 496.2 201.3C505.7 265 503.8 318.1 479.5 321.5C455.7 325 416.5 277.9 405.4 214Z M294.8 229.7C281.5 165.7 308.7 110.6 340.5 106.5C372.7 102.2 396.7 149.9 407.8 213.7C418.4 277.5 413.5 331.1 383.5 335.3C353.9 339.7 307.8 293.6 294.8 229.7Z M126.8 253.7C110.1 189.7 148.7 132.1 196.4 125.8C244.5 119.3 282.1 165.8 295 229.7C307.4 293.7 292.8 348.6 248.6 354.8C204.8 361.2 143.2 317.7 126.8 253.7Z";
  let n = 0;
  const mascara = (tipo, src, alt) => {
    const m = MASCARAS[tipo], id = `mascara-${++n}`;
    return `<svg class="p-mascara" viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="${alt}"><clipPath id="${id}"><path d="${m.d}"/></clipPath><image href="${src}" width="${m.w}" height="${m.h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/></svg>`;
  };
  const banda = clase => `<svg class="p-lineas ${clase}" viewBox="118 78 460 284" aria-hidden="true"><path d="${BANDA}"/></svg>`;
  const portada = () => mascara("vertical", "contenido/img/foto-portada.jpg", "Una mujer sentada en el piso abraza a su perro");
  const escena = (contenido, clase = "") => `<div class="escena ${clase}">${contenido}</div>`;
  const boton = (texto, clase = "") => `<button type="button" class="p-boton ${clase}">${texto}</button>`;
  const dos = contenido => escena(contenido) + escena(contenido, "noche");
  const conMiscelanea = () => `<div class="p-foto con-lineas">${banda("")}${banda("opuesta")}${portada()}</div>`;
  const opciones = (nombre, titulo, items) => `<fieldset class="p-opciones"><legend>${titulo}</legend><div>${items.map((t, i) => `<label><input type="radio" name="${nombre}"${i ? "" : " checked"}><span>${t}</span></label>`).join("")}</div></fieldset>`;
  return {
    conMiscelanea,
    mascaraVertical: () => escena(`<div class="p-foto">${portada()}</div>`),
    mascaraHorizontal: () => escena(`<div class="p-foto ancha">${mascara("horizontal", "contenido/img/foto-familia.jpg", "Una pareja abraza a su labrador junto a una ventana")}</div>`),
    miscelanea: () => escena(conMiscelanea()),
    botones: () => escena(`<div class="p-fila">${boton("Calculá cuánto sale")}${boton("Ir al blog", "secundario")}${boton("Calculá su plan", "chico")}</div>`) + escena(boton("Sumarme a la lista"), "noche"),
    apoyos: () => escena(`<dl class="p-apoyos"><div><dt>Sin cartilla</dt><dd>Si tu veterinario te da factura, sirve.</dd></div><div><dt>En 24 horas</dt><dd>te devolvemos, desde que cargás la factura.</dd></div></dl>`),
    titular: () => dos(`<p class="p-volanta">Cómo funciona</p><p class="p-titular">Vas a tu veterinario de siempre. <span>Nosotros te devolvemos.</span></p>`),
    pasos: () => escena(`<ol class="p-pasos"><li><strong>Lo atiende quien ya lo conoce</strong><p>Vas a tu veterinaria y pagás como siempre.</p></li><li><strong>Le sacás una foto a la factura</strong><p>La cargás desde el celular.</p></li></ol>`, "noche"),
    descriptor: () => escena(`<p class="p-descriptor">Salud y bienestar para mascotas</p><p class="p-titular">Para cuidarlos <span>siempre.</span></p>`),
    etiquetas: () => escena(`<div class="p-fila"><span class="p-etiqueta">Prevención</span><span class="p-etiqueta con-punto">Sin cartilla</span></div>`),
    campos: () => escena(`<div class="p-campos">${opciones("p-especie", "Es", ["Perro", "Gato"])}<label class="p-campo">Mail<input type="email" autocomplete="off"></label></div>`),
    panel: () => escena(`<div class="p-panel"><p class="p-volanta">Lista de espera</p><p>Te avisamos primero, con el valor exacto para tu mascota.</p></div>`),
    deslizante: () => escena(`<label class="p-rango"><span>Edad <output>4 años</output></span><input type="range" min="0" max="20" value="4" style="--avance:20%"></label>`, "noche"),
    filtro: () => escena(`<div class="p-fila p-filtro"><button type="button" aria-pressed="true">Todas</button><button type="button" aria-pressed="false">Prevención</button><button type="button" aria-pressed="false">Gatos</button></div>`),
    plan: () => `<div class="p-planes">${[["Completo", 80, "$2.000.000", "Suma especialista, domicilio, ecografía, radiografía, cirugía e internación.", "$52.000", true], ["Esencial", 60, "$1.000.000", "Consulta general, vacunas, laboratorio y medicamentos.", "$39.000"]].map(([n, p, t, q, d, si]) => `<div class="p-plan${si ? " noche" : ""}"><h4>${n}${si ? `<span class="p-etiqueta">Recomendado</span>` : ""}</h4><p class="p-devolucion"><span>Te devolvemos el ${p}%</span> de la factura, hasta ${t} por año.</p><p>${q}</p><p class="p-desde">Desde <b>${d}</b> por mes</p>${boton("Calcular con " + n, si ? "" : "secundario")}</div>`).join("")}</div>`,
    preguntas: () => escena(`<div class="p-preguntas">${[["¿Sirve mi veterinario?", "Sí, el que vos elijas: en tu barrio, en una guardia o de vacaciones. No hay cartilla."], ["¿Hay una edad máxima?", "Por el momento sí. Perros y gatos hasta 10 años pueden entrar a los planes. Estamos trabajando para crear un plan Senior, pensado para sus necesidades."]].map(([q, r], i) => `<details name="p-preguntas"${i ? "" : " open"}><summary>${q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><p>${r}</p></details>`).join("")}</div>`),
    tarjetaNota: () => escena(`<article class="p-nota">${mascara("horizontal", "contenido/img/foto-gato-perro.jpg", "Un gato atigrado y un cachorro descansan juntos sobre el pasto")}<div><span class="p-etiqueta">Prevención</span><h4>El primer año, mes por mes</h4><p>Vacunas, controles y qué preguntar en cada visita.</p></div></article>`),
    cita: () => escena(`<blockquote class="p-cita">El mejor control es el que se hace a tiempo.</blockquote>`),
    valores: () => escena(`<dl class="p-valores"><div><dt>Consulta general</dt><dd>Los tres planes</dd></div><div><dt>Internación</dt><dd>Completo y Total</dd></div><div><dt>Cirugía traumatológica</dt><dd>Total</dd></div></dl>`),
    encabezado: () => `<div class="escena p-marco"><div class="p-encabezado"><img src="descargas/logos/bauspet-positivo.svg" alt="BausPet"><div class="p-nav"><button type="button">Cómo funciona</button><button type="button">Planes</button><button type="button">Preguntas</button>${boton("Calculá su plan", "chico")}</div><button type="button" class="p-menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>Menú</button></div></div>`
  };
})();
