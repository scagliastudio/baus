MANUAL.capitulos.find(c => c.id === "estrategia").secciones = [
  {
    id: "ecosistema", nombre: "Ecosistema", estado: "aprobado",
    titulo: "Una familia,", acento: "un mismo núcleo.",
    texto: "BausPet es la primera solución de un ecosistema en proyección. «Baus» es el apellido común y el segundo término dice qué hace cada una. Este manual trata solo sobre BausPet.",
    bloques: [
      { tipo: "ecosistema", items: [
        { img: "contenido/img/bausgroup.png", alt: "BausGroup", rol: "Marca madre" },
        { img: "descargas/logos/bauspet-positivo.svg", alt: "BausPet", rol: "En desarrollo", activa: true },
        { img: "contenido/img/bausvet.png", alt: "BausVet", rol: "En proyección" }
      ] }
    ]
  },
  {
    id: "logotipo", nombre: "Logotipo", estado: "aprobado",
    titulo: "Una marca que se lee,", acento: "sin vueltas.",
    bloques: [
      { tipo: "muestra", logo: "bauspet-positivo", alt: "Logotipo BausPet" },
      { tipo: "puntos", items: [
        { titulo: "Tipográfico", texto: "Sin huellas, cruces, corazones ni siluetas genéricas." },
        { titulo: "Una sola voz", texto: "Compuesto en Atkinson SemiBold, la tipografía de la marca: logo y mensaje hablan igual." },
        { titulo: "Dos partes", texto: "«Baus» en noche (#0B0E3A) es el núcleo estable. «Pet» en verde (#005951) nombra la solución." },
        { titulo: "Preparado para crecer", texto: "Se entiende en cinco segundos y escala a nuevas soluciones." }
      ] }
    ]
  },
  {
    id: "resguardo", nombre: "Área de resguardo", estado: "aprobado",
    titulo: "La «B»", acento: "marca la distancia.",
    texto: "La «B» del logotipo, ubicada en todo su perímetro, define el espacio libre mínimo. Ningún texto, imagen o borde entra en esa área.",
    bloques: [
      { tipo: "resguardo", items: [
        { logo: "bauspet-positivo", alt: "BausPet", ancho: 1168, alto: 219 },
        { logo: "bpet-positivo", alt: "BPet", ancho: 660, alto: 218 },
        { logo: "bp-positivo", alt: "BP", ancho: 373, alto: 214 }
      ] },
      { tipo: "puntos", items: [
        { titulo: "Arriba y abajo", texto: "El alto de una «B»." },
        { titulo: "A los costados", texto: "El ancho de una «B»." },
        { titulo: "Siempre proporcional", texto: "La «B» es la del mismo logotipo: el área crece y se achica con él." },
        { titulo: "En todas las versiones", texto: "BPet y BP siguen la misma regla." }
      ] }
    ]
  },
  {
    id: "minimos", nombre: "Tamaños mínimos", estado: "aprobado",
    titulo: "Chico,", acento: "pero legible.",
    texto: "Una misma altura de mayúscula en las tres versiones sin descriptor. Asegura que las minúsculas del logotipo no bajen del límite de lectura fluida: 0,2° de ángulo visual, o 1,4 mm a 40 cm.",
    bloques: [
      { tipo: "tabla", columnas: ["Versión", "Pantalla", "Impreso"], filas: [
        ["Con descriptor", "168 px de ancho", "37 mm de ancho"],
        ["BausPet", "72 px de ancho", "11 mm de ancho"],
        ["BPet", "40 px de ancho", "6 mm de ancho"],
        ["BP", "24 px de ancho", "4 mm de ancho"]
      ], nota: "Más chico que eso, el descriptor no se lee: pasar a BausPet. En el encabezado de la landing, el logotipo mide 128 px. Bordado y grabado tienen su propio mínimo, según el proveedor. Criterio: Legge y Bigelow (2011), citado en <a href=\"#partido-tamanos\">Límites y fuentes</a>." }
    ]
  },
  {
    id: "versiones", nombre: "Versiones", estado: "aprobado",
    titulo: "Una marca,", acento: "cuatro ajustes.",
    texto: "Cuando baja el espacio, baja la información. El núcleo y el color se mantienen.",
    bloques: [
      { tipo: "fichas", items: [
        { logo: "bauspet-descriptor-positivo", alt: "BausPet con descriptor", ancho: 72, titulo: "Con descriptor", texto: "Lanzamiento y primeros contactos: dice qué es.", descarga: true },
        { logo: "bauspet-positivo", alt: "BausPet", ancho: 72, titulo: "Principal", texto: "Uso general. En el encabezado del sitio va sin descriptor: la portada lo dice, arriba del titular.", descarga: true },
        { logo: "bpet-positivo", alt: "BPet", ancho: 41, titulo: "BPet", texto: "Espacios reducidos: redes y firmas.", descarga: true },
        { logo: "bp-positivo", alt: "BP", ancho: 23, titulo: "BP", texto: "Mínimo: avatar, favicon y base para el ícono de app.", descarga: true }
      ] }
    ]
  },
  {
    id: "usos", nombre: "Usos sobre fondos", estado: "aprobado",
    titulo: "Legible", acento: "sobre cualquier fondo.",
    texto: "El fondo define la versión. Sobre noche, «Pet» pasa de verde a menta: el contraste sube de 2,2:1 a 12,7:1.",
    bloques: [
      { tipo: "fichas", items: [
        { logo: "bauspet-positivo", alt: "BausPet en positivo", fondo: "blanco", ancho: 64, titulo: "Positivo", texto: "Versión principal, sobre blanco.", descarga: true },
        { logo: "bauspet-negativo", alt: "BausPet en negativo", fondo: "noche", ancho: 64, titulo: "Negativo", texto: "«Pet» en menta, sobre fondos oscuros.", descarga: true },
        { logo: "bauspet-monocromo-blanco", alt: "BausPet monocromo blanco", fondo: "verde", ancho: 64, titulo: "Monocromo", texto: "Blanco, sobre el verde de la solución.", descarga: true },
        { logo: "bauspet-una-tinta", alt: "BausPet a una tinta", fondo: "blanco", ancho: 64, titulo: "Una tinta", texto: "Sellos, grabados y aplicaciones a un color.", descarga: true },
        { logo: "bauspet-positivo", alt: "BausPet en positivo sobre menta", fondo: "menta", ancho: 64, titulo: "Sobre menta", texto: "El positivo. «Pet» en verde mantiene un contraste de 5,7:1.", descarga: true },
        { logo: "bpet-negativo", alt: "BPet en negativo", fondo: "noche", ancho: 41, titulo: "BPet y BP", texto: "Siguen la misma regla, en todas las versiones.", descarga: true }
      ] }
    ]
  },
  {
    id: "incorrectos", nombre: "Usos incorrectos", estado: "aprobado",
    titulo: "Lo que", acento: "no hacemos.",
    texto: "El logotipo se usa siempre desde su archivo, sin cambios.",
    bloques: [
      { tipo: "incorrectos", items: [
        { uso: "deformar", titulo: "No deformarlo", texto: "Se escala en proporción." },
        { uso: "colores", titulo: "No cambiar los colores", texto: "Cada parte tiene el suyo." },
        { uso: "contraste", titulo: "No usar el positivo sobre noche", texto: "Va el negativo." },
        { uso: "efectos", titulo: "No sumar efectos", texto: "Sin sombras, brillos ni contornos." },
        { uso: "separar", titulo: "No separarlo", texto: "Es una sola palabra, en una línea." },
        { uso: "foto", titulo: "No apoyarlo sobre una foto", texto: "Va sobre un color de la paleta." }
      ] }
    ]
  }
];
