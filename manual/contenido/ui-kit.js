MANUAL.capitulos.find(c => c.id === "ui-kit").secciones = [
  {
    id: "landing", nombre: "Componentes", estado: "aprobado",
    titulo: "Los componentes", acento: "de la landing.",
    texto: "Con sus medidas reales. Se pueden tocar y recorrer con el teclado.",
    bloques: [
      { tipo: "piezas", items: [
        { pieza: "encabezado", titulo: "Encabezado", texto: "Logotipo sin descriptor, navegación y un solo botón. En tablet y mobile, los enlaces pasan a un menú.", datos: ["72 px de alto", "Logotipo: 128 px de ancho, con el área de la «B» libre arriba y abajo", "Menú desde 1023 px hacia abajo"] },
        { pieza: "titular", titulo: "Volanta y titular", texto: "La volanta ubica el tema. El titular suma Lora en la segunda mitad de la frase.", datos: ["Volanta: Atkinson Bold, 17 px", "Título de sección: 66, 47 y 38 px"] },
        { pieza: "descriptor", titulo: "Descriptor", texto: "Dice qué es la marca. Va una sola vez, arriba del titular de la portada.", datos: ["Atkinson Medium, 17 px", "Punto menta de 10 × 18 px"] },
        { pieza: "botones", titulo: "Botones", texto: "Invitan a actuar. Hay uno principal por bloque; el resto va en línea o como enlace.", datos: ["52 px de alto, 44 px en el encabezado", "Atkinson Bold, 17 px", "Al pasar el cursor: verde sobre blanco, blanco sobre noche"] },
        { pieza: "apoyos", titulo: "Datos de apoyo", texto: "Responden rápido las primeras dudas. No se tocan.", datos: ["Dato: subtítulo en bold", "Punto menta oval, de 13 × 22 px", "Hasta tres por fila"] },
        { pieza: "etiquetas", titulo: "Etiquetas", texto: "Menta para temas. Noche con punto para un dato breve sobre una foto.", datos: ["Atkinson Medium, 15 px", "Sobre la foto: a 24 px del costado izquierdo, y 16 px por debajo del borde"] },
        { pieza: "pasos", titulo: "Pasos", texto: "Ordenan un proceso. El número va en Lora y cada paso empieza con una línea.", datos: ["Número: 72, 55 y 48 px", "Título: subtítulo en bold"] },
        { pieza: "campos", titulo: "Campos y selectores", texto: "La etiqueta va siempre visible, arriba del campo.", datos: ["Campo: 52 px de alto, borde de 2 px, radio de 16 px", "Selector: 44 px por opción", "En el error, un borde de 3 px y un texto que lo explica"] },
        { pieza: "deslizante", titulo: "Control deslizante", texto: "Para elegir un valor dentro de un rango, como la edad. El valor se lee siempre al lado.", datos: ["Línea de 4 px", "Control oval de 22 × 32 px, dentro de un área de 44 px"] },
        { pieza: "filtro", titulo: "Filtro", texto: "Ordena las notas por tema. El elegido va pleno.", datos: ["44 px de alto, borde de 2 px"] },
        { pieza: "panel", titulo: "Panel destacado", texto: "Destaca un bloque sin cortar la pantalla. Va dentro de los márgenes.", datos: ["Menta al 16 % sobre blanco", "Radio de 24 a 40 px"] }
      ] }
    ]
  },
  {
    id: "bloques", nombre: "Bloques", estado: "aprobado",
    titulo: "Los bloques", acento: "que arman la página.",
    texto: "Combinan los componentes. Los precios y los topes son de muestra.",
    bloques: [
      { tipo: "piezas", items: [
        { pieza: "plan", titulo: "Plan", texto: "Se lee en este orden: nombre, cuánto devuelve, qué incluye, precio y botón. La devolución es una sola frase, de un mismo tamaño: lo destacado cambia solo de color.", datos: ["Nombre: 50 px", "Devolución: Lora, 28 px", "El recomendado es el único sobre noche, con radio de 28 px", "En desktop, tres columnas sin cajas. En tablet y mobile, un slider con los nombres arriba"] },
        { pieza: "preguntas", titulo: "Preguntas", texto: "La primera está abierta. Al abrir otra, la anterior se cierra.", datos: ["Pregunta: bajada en bold, 64 px de alto como mínimo", "Arriba, línea de 2 px. Entre preguntas, de 1 px"] },
        { pieza: "tarjetaNota", titulo: "Tarjeta de nota", texto: "Foto horizontal, tema, título y una frase. Toda la tarjeta lleva a la nota.", datos: ["Título: subtítulo en bold", "Foto sin miscelánea"] },
        { pieza: "cita", titulo: "Cita", texto: "Destaca una idea dentro de una nota.", datos: ["Lora, 50, 39 y 32 px", "Con punto menta"] },
        { pieza: "valores", titulo: "Lista de valores", texto: "Para comparar precios o prestaciones.", datos: ["Valor en bold, a la derecha", "Separadores de 1 px"] }
      ] },
      { tipo: "imagenes", items: [{ img: "contenido/img/landing-planes.jpg", alt: "Los tres planes de la landing en desktop, con el recomendado sobre noche", ancho: 1312, alto: 504 }] }
    ]
  },
  {
    id: "grilla", nombre: "Grilla y formatos", estado: "aprobado",
    titulo: "Un sistema,", acento: "tres pantallas.",
    texto: "La jerarquía se mantiene en los tres formatos: titular, entrada, acción y datos de apoyo.",
    bloques: [
      { tipo: "pantallas", items: [
        { img: "contenido/img/landing-desktop.jpg", alt: "Portada de la landing en desktop", nombre: "Desktop, 1440 px", ancho: 1440, alto: 900 },
        { img: "contenido/img/landing-tablet.jpg", alt: "Portada de la landing en tablet", nombre: "Tablet, 834 px", ancho: 834, alto: 1112 },
        { img: "contenido/img/landing-mobile.jpg", alt: "Portada de la landing en mobile", nombre: "Mobile, 390 px", ancho: 390, alto: 844 },
        { img: "contenido/img/landing-menu.jpg", alt: "Menú desplegado en mobile", nombre: "Mobile, menú", ancho: 390, alto: 844 }
      ] },
      { tipo: "tabla", columnas: ["Formato", "Portada", "Márgenes", "Aire entre bloques"], filas: [
        ["Desktop, desde 1024 px", "Dos columnas, 1,35 a 1", "De 46 a 64 px", "De 72 a 104 px"],
        ["Tablet, de 768 a 1023 px", "Dos columnas, 1,2 a 1", "De 35 a 46 px", "De 56 a 72 px"],
        ["Mobile, hasta 767 px", "Una columna: texto, botón y foto", "De 20 a 35 px", "56 px"]
      ], nota: "Ancho máximo del contenido: 1312 px. El aire se aplica arriba y abajo de cada bloque. Los tamaños de letra están en <a href=\"#partido-digital\">Jerarquías digitales</a>." }
    ]
  },
  {
    id: "software", nombre: "Software", estado: "proximamente",
    titulo: "Software.",
    texto: "Mi Baus todavía no tiene diseño de producto. Cuando lo tenga, parte de los componentes de este capítulo.",
    bloques: []
  }
];
