MANUAL.archivos = [
  { id: "bauspet-positivo", nombre: "BausPet, positivo", fondo: "blanco", texto: "Versión principal." },
  { id: "bauspet-negativo", nombre: "BausPet, negativo", fondo: "noche", texto: "Sobre noche." },
  { id: "bauspet-monocromo-blanco", nombre: "BausPet, monocromo blanco", fondo: "verde", texto: "Sobre verde." },
  { id: "bauspet-una-tinta", nombre: "BausPet, una tinta", fondo: "blanco", texto: "Sellos y grabados." },
  { id: "bauspet-descriptor-positivo", nombre: "Con descriptor, positivo", fondo: "blanco", texto: "Lanzamiento y primeros contactos." },
  { id: "bauspet-descriptor-negativo", nombre: "Con descriptor, negativo", fondo: "noche", texto: "Sobre noche." },
  { id: "bpet-positivo", nombre: "BPet, positivo", fondo: "blanco", texto: "Espacios reducidos.", ancho: 42 },
  { id: "bpet-negativo", nombre: "BPet, negativo", fondo: "noche", texto: "Sobre noche.", ancho: 42 },
  { id: "bpet-monocromo-blanco", nombre: "BPet, monocromo blanco", fondo: "verde", texto: "Sobre verde.", ancho: 42 },
  { id: "bpet-una-tinta", nombre: "BPet, una tinta", fondo: "blanco", texto: "Sellos y grabados.", ancho: 42 },
  { id: "bp-positivo", nombre: "BP, positivo", fondo: "blanco", texto: "Avatar y favicon.", ancho: 24 },
  { id: "bp-negativo", nombre: "BP, negativo", fondo: "noche", texto: "Sobre noche.", ancho: 24 },
  { id: "bp-monocromo-blanco", nombre: "BP, monocromo blanco", fondo: "verde", texto: "Sobre verde.", ancho: 24 },
  { id: "bp-una-tinta", nombre: "BP, una tinta", fondo: "blanco", texto: "Sellos y grabados.", ancho: 24 }
];
MANUAL.tipografias = [
  { id: "atkinson-hyperlegible-next", voz: "informativa", nombre: "Atkinson Hyperlegible Next", texto: "Voz informativa. Regular e itálica, de Extra Light a Extra Bold.",
    archivos: ["AtkinsonHyperlegibleNext-Variable.ttf", "AtkinsonHyperlegibleNext-Italic-Variable.ttf", "OFL.txt"] },
  { id: "lora", voz: "afectiva", nombre: "Lora", texto: "Voz afectiva. Regular e itálica, de Regular a Bold.",
    archivos: ["Lora-Variable.ttf", "Lora-Italic-Variable.ttf", "OFL.txt"] }
];
MANUAL.kitFormas = [
  { nombre: "Almohadón", texto: "Un cuadrado blando y otro más apaisado.", ids: ["almohadon-1", "almohadon-2"] },
  { nombre: "Cuarto", texto: "Una curva amplia y tres esquinas más llenas, en las cuatro orientaciones.", ids: ["cuarto-1", "cuarto-2", "cuarto-3", "cuarto-4"] },
  { nombre: "Colina", texto: "Base ancha y parte alta redonda, hacia cada lado.", ids: ["colina-1", "colina-2"] },
  { nombre: "Guijarro", texto: "Apaisado e irregular, hacia cada lado.", ids: ["guijarro-1", "guijarro-2"] },
  { nombre: "Hoja", texto: "Una diagonal suave, hacia cada lado.", ids: ["hoja-1", "hoja-2"] },
  { nombre: "Redondo", texto: "Casi un círculo.", ids: ["redondo"] }
];
MANUAL.capitulos.find(c => c.id === "descargas").secciones = [
  { id: "logotipos", nombre: "Logotipos", estado: "aprobado", titulo: "Logotipos.",
    texto: "SVG para pantalla, PDF en vector para imprenta y PNG para lo demás, con fondo transparente. Los colores están en RGB: para imprimir, pasarlos a los <a href=\"#partido-color\">valores de tinta</a>.",
    bloques: [{ tipo: "archivos" }] },
  { id: "tipografias", nombre: "Tipografías", estado: "aprobado", titulo: "Tipografías.",
    texto: "Archivos TTF variables: un solo archivo trae todos los pesos. Son libres para web, app e impresión, con licencia SIL Open Font License.",
    bloques: [{ tipo: "tipografias" }] },
  { id: "mascaras", nombre: "Máscaras de foto", estado: "aprobado", titulo: "Máscaras de foto.",
    texto: "En SVG y PNG. Son las únicas formas que contienen una imagen.",
    bloques: [{ tipo: "recursosArchivos", grupos: ["mascaras"] }] },
  { id: "miscelanea", nombre: "Miscelánea", estado: "aprobado", titulo: "Miscelánea.",
    texto: "Elipses y formas orgánicas, en SVG y PNG. Recurso visual: nunca llevan una foto adentro.",
    bloques: [{ tipo: "recursosArchivos", grupos: ["elipses-linea", "elipses-plenas"] }, { tipo: "formas", titulo: "Formas orgánicas" }] },
  { id: "recursos", nombre: "Etiquetas y degradados", estado: "aprobado", titulo: "Etiquetas y degradados.",
    texto: "SVG editables y PNG con fondo transparente. El degradado de Reels va solo en PNG.",
    bloques: [{ tipo: "recursosArchivos", grupos: ["etiquetas", "degradados"] }] },
  { id: "redes", nombre: "Perfiles y banners", estado: "aprobado", titulo: "Perfiles y banners.",
    texto: "PNG para subir, al doble del tamaño: 1000 × 1000 px los perfiles y 1702 × 630 px los banners. SVG para editar, con los textos en trazos.",
    bloques: [{ tipo: "recursosArchivos", grupos: ["perfiles", "banners"] }] },
  { id: "historial", nombre: "Historial", estado: "aprobado", titulo: "Historial.",
    bloques: [{ tipo: "historial", items: [
      { version: "1.7", fecha: "30 de diciembre de 2026", texto: "Fotos de perfil y banners para redes, en Composiciones y para descargar." },
      { version: "1.6", fecha: "30 de diciembre de 2026", texto: "Historia nueva en Esencia, la misma de la landing." },
      { version: "1.5", fecha: "30 de diciembre de 2026", texto: "«Siempre» en lugar de «toda su vida» en misión, propósito y frases listas para usar." },
      { version: "1.4", fecha: "30 de diciembre de 2026", texto: "Ajustes del cliente: «Para cuidarlos siempre.», más de 20 años en salud, «días de espera» en voz y tono y capturas nuevas de la landing." },
      { version: "1.3", fecha: "30 de diciembre de 2026", texto: "Firma animada: apertura y cierre del logotipo, con video para descargar. Blanco de marca: #FEF9F1." },
      { version: "1.2", fecha: "30 de diciembre de 2026", texto: "Nuevo verde: #005951, con más contraste sobre la menta." },
      { version: "1.1", fecha: "30 de diciembre de 2026", texto: "Nueva menta: #7CECA9, más cerca del Pantone 353 C. Cambia en logotipos, recursos y composiciones." },
      { version: "1.0", fecha: "30 de diciembre de 2026", texto: "Entrega. Alineado con la landing. Logotipos en vector, versión con descriptor, equivalencias de tinta, usos incorrectos y bloques del UI Kit. Las máscaras de foto y la miscelánea quedan separadas." },
      { version: "0.15 a 0.26", fecha: "29 y 30 de diciembre de 2026", texto: "Decisiones de la landing: máscaras rectangulares, líneas de 2 px, uso de la menta, escala digital y reparto de la miscelánea." },
      { version: "0.7 a 0.14", fecha: "28 y 29 de diciembre de 2026", texto: "Formas orgánicas, piezas de redes, recursos para descargar y nuevo blanco: #FFF9F0." },
      { version: "0.2 a 0.6", fecha: "28 de diciembre de 2026", texto: "Área de resguardo, jerarquías tipográficas, capítulos Esencia, Partido gráfico y UI Kit, y paleta de cuatro colores." },
      { version: "0.1", fecha: "28 de diciembre de 2026", texto: "Estructura del manual y capítulo Estrategia de marca gráfica." }
    ] }] }
];
