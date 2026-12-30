MANUAL.niveles = {
  titular:   { nombre: "Titular", peso: 500, alto: 0.98, inter: "-.035em", detalle: "Atkinson Medium, acento en Lora", muestra: "Para cuidarlos <span>siempre.</span>" },
  pagina:    { nombre: "Título de página interna", peso: 500, alto: 1.04, inter: "-.025em", detalle: "Atkinson Medium, acento en Lora", muestra: "Notas <span>para cuidarlos</span>" },
  cifra:     { nombre: "Cifra", peso: 400, alto: 1, detalle: "Lora Regular en pasos, Atkinson Medium en precios", muestra: "<span>1 2 3</span>" },
  dato:      { nombre: "Dato destacado", peso: 700, alto: 1.1, inter: "-.02em", detalle: "Atkinson Bold", muestra: "Cecilia Gazcón" },
  seccion:   { nombre: "Título de sección", peso: 500, alto: 1.04, inter: "-.025em", detalle: "Atkinson Medium, acento en Lora", muestra: "Tres pasos." },
  bloque:    { nombre: "Título de apoyo", peso: 500, alto: 1.04, inter: "-.025em", detalle: "Atkinson Medium, acento en Lora", muestra: "Antes de <span>que preguntes</span>" },
  entrada:   { nombre: "Entrada", peso: 400, alto: 1.38, inter: "-.01em", detalle: "Atkinson Regular, destacados en bold", muestra: "Que usás con <b>tu veterinario de confianza.</b>" },
  bajada:    { nombre: "Bajada", peso: 400, alto: 1.5, detalle: "Atkinson Regular", muestra: "Seguí yendo a quien ya los conoce." },
  subtitulo: { nombre: "Subtítulo", peso: 700, alto: 1.2, detalle: "Atkinson Bold", muestra: "Elegís tu veterinario" },
  cuerpo:    { nombre: "Cuerpo", peso: 400, alto: 1.55, detalle: "Atkinson Regular", muestra: "Prevenir es parte de la rutina." },
  boton:     { nombre: "Botón", peso: 700, alto: 1, detalle: "Atkinson Bold", muestra: "Calculá cuánto sale" },
  etiqueta:  { nombre: "Etiqueta", peso: 500, alto: 1.2, detalle: "Atkinson Medium", muestra: "Sin cartilla" },
  nota:      { nombre: "Nota", peso: 400, alto: 1.45, detalle: "Atkinson Regular", muestra: "Las condiciones de cada plan se informan antes de contratar." },
  apoyo:     { nombre: "Apoyo", peso: 500, alto: 1.2, detalle: "Atkinson Medium", muestra: "Libre elección de veterinario" },
  detalle:   { nombre: "Detalle y legales", peso: 400, alto: 1.45, detalle: "Atkinson Regular", muestra: "Las condiciones de cada plan se informan antes de contratar." }
};
{
  const cap = MANUAL.capitulos.find(c => c.id === "partido");
  cap.secciones = [
    {
      id: "criterios", nombre: "Criterios", estado: "aprobado",
      titulo: "Primero el aire,", acento: "después el mensaje.",
      texto: "Lo que ordena cualquier pieza, en pantalla o impresa. Las secciones que siguen lo detallan.",
      bloques: [
        { tipo: "tabla", titulo: "Qué se lee primero", columnas: ["Orden", "Qué es", "Cómo se resuelve"], filas: [
          ["1", "Titular", "Uno por pieza o por página, y siempre lo más grande. Empieza en Atkinson y termina en Lora."],
          ["2", "Entrada", "Una frase que dice qué es. Lo importante, en negrita."],
          ["3", "Acción", "Un solo botón principal por bloque."],
          ["4", "Apoyos", "Datos breves, con punto menta o en una etiqueta. Orientan sin competir con el titular."]
        ] },
        { tipo: "tabla", titulo: "Qué recurso usar", columnas: ["Recurso", "Para qué", "Límite"], filas: [
          ["Máscara de foto", "Contener una imagen.", "Es sutil: no compite con la foto. <a href=\"#partido-mascaras\">Ver máscaras</a>"],
          ["Formas orgánicas", "Sumar un gesto propio, en línea.", "Nunca contienen una foto. <a href=\"#partido-formas\">Ver formas</a>"],
          ["Elipses", "Dar ritmo, acompañar la foto y cerrar la pieza.", "Pasan por detrás de la foto y nunca pisan el texto. <a href=\"#partido-miscelanea\">Ver miscelánea</a>"],
          ["Menta", "Destacar.", "No corta la pantalla en franjas. <a href=\"#partido-color\">Ver color</a>"],
          ["Etiqueta", "Sumar un dato breve.", "Solo cuando aporta. Un dato importante va en el texto. <a href=\"#partido-recursos\">Ver recursos</a>"]
        ] },
        { tipo: "puntos", items: [
          { titulo: "Aire", texto: "Siempre prima en la composición." },
          { titulo: "Sutil, pero intencional", texto: "Cada recurso cumple una función. Si no la tiene, no va." },
          { titulo: "Líneas que se leen bien", texto: "Sin cortes abruptos: cada línea termina donde termina una idea, y no queda una palabra sola." },
          { titulo: "Una lectura rápida", texto: "Título, subtítulo, texto y destacados se distinguen por tamaño y peso, no por sumar colores." }
        ] }
      ]
    },
    {
      id: "mascaras", nombre: "Máscaras de foto", estado: "aprobado",
      titulo: "Un rectángulo", acento: "apenas suave.",
      texto: "Contiene una imagen, por eso es sutil: esquinas levemente redondeadas y lados casi rectos. Lo que se mira es la foto.",
      bloques: [
        { tipo: "piezas", items: [
          { pieza: "mascaraVertical", titulo: "Vertical", texto: "Para personas con su mascota, retratos y portadas.", datos: ["Proporción 4:5"], recurso: "mascara-vertical" },
          { pieza: "mascaraHorizontal", titulo: "Horizontal", texto: "Para escenas, consultorio y notas.", datos: ["Proporción 4:3"], recurso: "mascara-horizontal" }
        ] },
        { tipo: "puntos", items: [
          { titulo: "Sujetos completos", texto: "La máscara no corta a las personas ni a las mascotas principales." },
          { titulo: "Sin deformar", texto: "Se escala en proporción. Para otra medida se vuelve a dibujar: no se estira." },
          { titulo: "Dos proporciones", texto: "Vertical u horizontal. Las <a href=\"#partido-formas\">formas orgánicas</a> son otra familia y no llevan foto." },
          { titulo: "Texto afuera", texto: "Lo único que se apoya en la foto es una etiqueta, sobre su borde inferior." }
        ] },
        { tipo: "tabla", titulo: "Construcción", columnas: ["Medida", "Valor"], filas: [
          ["Radio de las esquinas", "11 % del lado menor"],
          ["Curva de los lados", "0,6 % de su largo, hacia afuera"]
        ] }
      ]
    },
    {
      id: "miscelanea", nombre: "Miscelánea", estado: "aprobado",
      titulo: "Elipses que acompañan,", acento: "sin contener.",
      texto: "Recurso visual de la marca. Es más complejo y sinuoso que una máscara, por eso nunca lleva una foto adentro: la acompaña desde atrás.",
      bloques: [
        { tipo: "tabla", titulo: "Dos familias, dos funciones", columnas: ["", "Máscaras de foto", "Miscelánea"], filas: [
          ["Qué son", "Rectángulos de esquinas suaves", "Elipses y formas orgánicas"],
          ["Carácter", "Sutil", "Complejo y sinuoso"],
          ["Función", "Contener una imagen", "Dar ritmo y gesto"],
          ["Trazo", "No se ve: recorta", "Línea de 2 px. Solo las elipses van también plenas"],
          ["Carpeta", "mascaras", "miscelanea"]
        ] },
        { tipo: "piezas", items: [
          { pieza: "miscelanea", titulo: "En la portada", texto: "La misma banda, en dos esquinas opuestas de la foto. Arriba va girada media vuelta.", datos: ["Línea de 2 px, en verde", "Cada banda mide un 79 % del ancho de la foto y asoma un 12 % por el costado"], recurso: "elipses-linea-verde" }
        ] },
        { tipo: "tabla", titulo: "Dónde va, en la landing", columnas: ["Sección", "Recurso", "Posición"], filas: [
          ["Portada", "Elipses en línea, verde", "Detrás de la foto, en dos esquinas opuestas."],
          ["Cómo funciona", "Elipses en línea, menta", "Arriba a la derecha, lejos del texto. Sale por el borde."],
          ["Tu veterinaria", "Elipses en línea, noche", "Detrás de la foto, a los dos lados."],
          ["Quiénes somos", "Elipses en línea, noche", "La misma banda, espejada, detrás de la foto de Baus."],
          ["Lista de lanzamiento", "Etiqueta en línea, menta", "En la primera línea del titular."],
          ["Pie", "Elipses plenas, menta sobre noche", "De borde a borde."]
        ], nota: "El resto de las fotos va sin miscelánea. El aire también es parte del sistema." },
        { tipo: "imagenes", items: [
          { img: "contenido/img/landing-noche.jpg", alt: "«Cómo funciona»: bloque noche con elipses en línea menta arriba a la derecha", ancho: 1440, alto: 673 },
          { img: "contenido/img/landing-menta.jpg", alt: "«Tu veterinaria está en Baus»: bloque menta con elipses en línea noche detrás de la foto", ancho: 1440, alto: 694 },
          { img: "contenido/img/landing-historia.jpg", alt: "«Quiénes somos»: fondo blanco con la misma banda, espejada, detrás de la foto de un perro", ancho: 1440, alto: 720 },
          { img: "contenido/img/landing-pie.jpg", alt: "Pie de la landing con la banda de elipses plenas sobre noche", ancho: 1440, alto: 491 }
        ] },
        { tipo: "puntos", items: [
          { titulo: "Por detrás", texto: "Pasa por detrás de la foto y asoma apenas. Nunca pisa el texto." },
          { titulo: "Color según el fondo", texto: "Verde o noche sobre blanco, noche sobre menta y menta sobre noche." },
          { titulo: "Bordes", texto: "En la portada queda dentro de la pantalla. En el resto, una banda larga puede salir por el costado." },
          { titulo: "Equilibrio", texto: "En un bloque sin foto, gana peso del lado opuesto al texto." },
          { titulo: "Un solo grosor", texto: "2 px en toda línea de la miscelánea, sin importar su tamaño. Al ampliar un archivo, mantener el trazo en 2 px." },
          { titulo: "Una sola escala", texto: "La banda larga mide 834 px de ancho, y 448 px en mobile. La de portada acompaña a la foto. La plena va una sola vez, en el cierre." }
        ] },
        { tipo: "recursos", grupos: ["elipses-linea", "elipses-plenas"] }
      ]
    },
    {
      id: "formas", nombre: "Formas orgánicas", estado: "aprobado",
      titulo: "Un gesto propio,", acento: "siempre en línea.",
      texto: "Un kit de trece formas irregulares, para variar con las elipses en piezas nuevas. Son miscelánea: siguen las mismas reglas de grosor, color y posición.",
      bloques: [
        { tipo: "puntos", items: [
          { titulo: "Nunca con una foto adentro", texto: "Para eso están las <a href=\"#partido-mascaras\">máscaras de foto</a>, que son más sutiles." },
          { titulo: "Sin relleno", texto: "Solo línea de 2 px." },
          { titulo: "Sin mezclar", texto: "En una misma pieza, o formas o elipses. En los <a href=\"#partido-composiciones\">banners</a>, van en esquinas opuestas." },
          { titulo: "En la landing no van", texto: "Ahí la miscelánea son solo las elipses." }
        ] },
        { tipo: "formas" }
      ]
    },
    {
      id: "recursos", nombre: "Etiquetas y líneas", estado: "aprobado",
      titulo: "Detalles", acento: "que orientan.",
      texto: "Señalan un tema o un dato. No decoran.",
      bloques: [
        { tipo: "puntos", items: [
          { titulo: "Etiqueta menta", texto: "El tema de una nota, un servicio o una opción recomendada." },
          { titulo: "Etiqueta noche con punto", texto: "Un dato breve sobre la foto, como el año y la ciudad. Una por foto, y solo cuando suma." },
          { titulo: "Etiqueta en línea", texto: "Primera línea del titular, sobre noche." },
          { titulo: "Punto menta", texto: "Marca los datos de apoyo, el descriptor y las listas." },
          { titulo: "Datos importantes", texto: "Una matrícula o una condición van en el texto, bien claras. Nunca sobre la foto." }
        ] },
        { tipo: "tabla", titulo: "Grosor de línea", columnas: ["Uso", "Grosor"], filas: [
          ["Miscelánea, etiqueta en línea, botones, campos, enlaces e íconos", "2 px"],
          ["Separadores y contornos de tarjeta", "1 px"],
          ["Foco del teclado y errores", "3 px"]
        ] },
        { tipo: "recursos", grupos: ["etiquetas"] }
      ]
    },
    {
      id: "composiciones", nombre: "Composiciones", estado: "aprobado",
      titulo: "Un mensaje", acento: "por pieza.",
      texto: "Logotipo grande, alto contraste y un solo mensaje. Lo demás se adapta al formato.",
      bloques: [
        { tipo: "pestanas", id: "composiciones", items: [
          { nombre: "Redes", bloques: [
            { tipo: "tira", titulo: "Statements", texto: "Una frase de marca por pieza. Se entiende sola, sin deslizar ni leer el pie.", items: [
              { img: "contenido/img/statement-1.jpg", nombre: "Blanco", alt: "Pieza blanca: «Cuidar es una forma de estar presente», con banda de elipses en la base" },
              { img: "contenido/img/statement-2.jpg", nombre: "Noche", alt: "Pieza noche: dos veterinarios con un cachorro y «Tu veterinario de siempre, ahora con Baus»" },
              { img: "contenido/img/statement-3.jpg", nombre: "Menta", alt: "Pieza menta: una pareja abraza a su perro y «Cuidarlos nos mueve»" }
            ] },
            { tipo: "puntos", items: [
              { titulo: "Tres fondos", texto: "Blanco, noche o menta. En noche, con el degradado." },
              { titulo: "Con foto, o con banda", texto: "La foto ocupa la mitad superior. Sin foto, la banda de elipses va en la base." },
              { titulo: "Etiquetas", texto: "Hasta dos por pieza, en menta, una pegada a la otra. Sobre la foto, una sola, en noche." },
              { titulo: "Pie fijo", texto: "Logotipo a la izquierda y sitio a la derecha." }
            ] },
            { tipo: "tira", titulo: "Carruseles editoriales", texto: "Contenido útil, contado en placas. La estructura no cambia: cambian el tema y la cantidad de placas.", items: [
              { img: "contenido/img/carrusel-1.jpg", nombre: "Portada", alt: "Portada: «Nuevas vacunas para tu mascota: ¿cuál conviene?», con firma y foto de la autora" },
              { img: "contenido/img/carrusel-2.jpg", nombre: "Desarrollo", alt: "Placa con titular y un párrafo: «Una antirrábica nueva, hecha en Santa Fe»" },
              { img: "contenido/img/carrusel-3.jpg", nombre: "Comparación", alt: "Placa con dos grupos: cachorros y adultos" },
              { img: "contenido/img/carrusel-4.jpg", nombre: "Lista", alt: "Placa con tres puntos numerados: «Antes del próximo control, anotá estas tres cosas»" },
              { img: "contenido/img/carrusel-5.jpg", nombre: "Cierre", alt: "Cierre en noche: «Guardá este carrusel para tu próxima consulta»" }
            ] },
            { tipo: "puntos", items: [
              { titulo: "Encabezado fijo", texto: "Nombre de la serie a la izquierda y sección a la derecha, en todas las placas menos el cierre." },
              { titulo: "Titular en dos voces", texto: "Empieza en Atkinson y termina en Lora. En las placas internas, Lora va en verde." },
              { titulo: "Una idea por placa", texto: "Un párrafo, dos grupos o una lista corta. El resto queda en blanco." },
              { titulo: "Portada con firma", texto: "Nombre, rol y matrícula, junto a la foto de quien escribe, en un rectángulo de esquinas redondeadas." },
              { titulo: "Cierre en noche", texto: "Un solo pedido, centrado, con el logotipo en negativo." }
            ] },
            { tipo: "tira", titulo: "Portadas de Reels", texto: "El tema del video, en una frase corta y centrada. Miden 1080 × 1920 px.", medidas: [1080, 1920], items: [
              { img: "contenido/img/reel-1.jpg", nombre: "Con elipses en línea", alt: "Portada noche con dos bandas de elipses en línea y «Este es el juguete definitivo para tu mascota»" },
              { img: "contenido/img/reel-2.jpg", nombre: "Con recuadro", alt: "Portada blanca con la etiqueta «Verano para mascotas» y un recuadro noche: «¿Cómo evitar los golpes de calor?»" },
              { img: "contenido/img/reel-3.jpg", nombre: "Con tema", alt: "Portada noche con «Pirotecnia y mascotas» en una píldora en línea y «¿qué recomiendan los profesionales?»" },
              { img: "contenido/img/reel-1.jpg", nombre: "Lo que se ve en la grilla", guia: true, alt: "La primera portada con las franjas que la grilla del perfil recorta arriba y abajo" }
            ] },
            { tipo: "puntos", items: [
              { titulo: "Todo en el centro", texto: "La grilla del perfil recorta a 3:4: se pierden 240 px arriba y 240 px abajo. Textos y recursos van en los 1080 × 1440 px centrales. <a href=\"https://www.hopperhq.com/blog/instagram-reel-size/\" target=\"_blank\" rel=\"noopener\">Ver fuente</a>" },
              { titulo: "Fondo liso", texto: "Blanco, o noche con el degradado para Reels." },
              { titulo: "Hasta tres líneas", texto: "Con un titular de 81 a 96 px, se lee también en miniatura." },
              { titulo: "Destacado", texto: "Sobre noche, en menta y con Atkinson itálica." },
              { titulo: "El tema, en una píldora", texto: "Opcional, arriba del titular. Plena en menta sobre blanco, o en línea sobre noche." },
              { titulo: "Sin logotipo ni sitio", texto: "La portada se ve dentro del perfil, junto al nombre y al avatar." }
            ] },
            { tipo: "recursos", grupos: ["perfiles", "banners"] },
            { tipo: "puntos", items: [
              { titulo: "Perfil: BPet o BP", texto: "Las versiones cortas del logotipo, centradas y con aire alrededor. Miden 500 × 500 px." },
              { titulo: "Tres fondos de perfil", texto: "Noche con el degradado, menta o blanco." },
              { titulo: "Banner: un solo mensaje", texto: "Logotipo y «Cuidarlos nos mueve», centrados. Miden 851 × 315 px." },
              { titulo: "Formas en las esquinas", texto: "En línea y en dos esquinas opuestas: menta sobre noche, verde sobre blanco." }
            ] } ] },
          { nombre: "Vía pública", bloques: [
            { tipo: "imagenes", items: [
              { img: "contenido/img/cartelera.jpg", alt: "Cartelera horizontal con texto a la izquierda y foto a la derecha", ancho: 1600, alto: 1067 },
              { img: "contenido/img/pendon.jpg", alt: "Pendón vertical con la foto arriba y el texto abajo", ancho: 1000, alto: 1250 }
            ] },
            { tipo: "puntos", items: [
              { titulo: "Horizontal", texto: "Texto a la izquierda, foto a la derecha y banda en la base." },
              { titulo: "Vertical", texto: "Foto arriba y texto abajo. Las elipses pasan por detrás de la foto." },
              { titulo: "Un mensaje", texto: "Desde 30 m de distancia, hasta siete palabras. <a href=\"#partido-impreso\">Ver tamaños</a>" }
            ] }] },
          { nombre: "Landing", bloques: [
            { tipo: "imagenes", items: [{ img: "contenido/img/landing-desktop.jpg", alt: "Portada de la landing en desktop", ancho: 1440, alto: 900 }] },
            { tipo: "puntos", items: [
              { titulo: "Dos columnas", texto: "Texto a la izquierda y foto a la derecha. En mobile, el texto va primero." },
              { titulo: "Descriptor arriba del titular", texto: "«Salud y bienestar para mascotas», con punto menta. Ancla la portada." },
              { titulo: "Foto en equilibrio", texto: "En la portada, con elipses en línea verdes en dos esquinas opuestas." },
              { titulo: "Tres datos de apoyo", texto: "Debajo de la portada, con punto menta. Orientan antes de seguir bajando." },
              { titulo: "Fondos que se alternan", texto: "Blanco para presentar y leer, noche para explicar y calcular, y menta una sola vez." }
            ] }] }
        ] }
      ]
    },
    {
      id: "color", nombre: "Color", estado: "revision",
      titulo: "Luminosa,", acento: "sin infantilizar.",
      texto: "Cuatro colores. El blanco manda, la noche sostiene y la menta aparece como pulso. El ancho de cada franja indica cuánto se usa.",
      bloques: [
        { tipo: "paleta", items: [
          { nombre: "Blanco", token: "blanco", hex: "#FEF9F1", parte: 41, texto: "Fondo. Un blanco cálido.", cmyk: "0 / 3 / 7 / 0", pantone: "Lo da el papel" },
          { nombre: "Noche", token: "noche", hex: "#0B0E3A", parte: 27, texto: "Logotipo, textos y fondos de acento.", cmyk: "100 / 90 / 15 / 65", pantone: "2765 C" },
          { nombre: "Menta", token: "menta", hex: "#7CECA9", parte: 18, texto: "Elipses, etiquetas y apoyos.", cmyk: "45 / 0 / 50 / 0", pantone: "353 C" },
          { nombre: "Verde", token: "verde", hex: "#005951", parte: 14, texto: "«Pet» en el logotipo, y acentos.", cmyk: "88 / 20 / 55 / 55", pantone: "561 C" }
        ] },
        { tipo: "tabla", titulo: "Del color de pantalla a la tinta", columnas: ["Color", "Papel estucado", "Papel sin estucar", "Diferencia con la pantalla"], filas: [
          ["Menta", "Pantone 353 C", "Pantone 352 U", "Leve en Pantone (ΔE 4). Visible en CMYK (ΔE 10): más apagada."],
          ["Verde", "Pantone 561 C", "Usar CMYK", "Casi nula, en Pantone (ΔE 2) y en CMYK. Sin estucar, ninguna tinta plana se acerca."],
          ["Noche", "Pantone 2765 C", "Usar CMYK", "Leve sobre estucado (ΔE 4). Sin estucar, ninguna tinta plana se acerca."],
          ["Blanco", "Sin tinta", "Sin tinta", "Elegir un papel cálido. Si el papel es blanco puro, imprimir el fondo en CMYK."]
        ], nota: "Son equivalencias aproximadas, calculadas desde el valor de pantalla: el Pantone más cercano por ΔE 2000, y CMYK con el perfil ISO Coated v2 300 %. Antes de imprimir, comparar con la guía Pantone física y pedir una prueba de color. Si la menta es protagonista, conviene la tinta plana." },
        { tipo: "tabla", titulo: "Neutros de apoyo, solo en pantalla", columnas: ["Uso", "Valor", "De dónde sale"], filas: [
          ["Texto secundario", "#4A4E6E", "Noche aclarado. Contraste de 7,7:1 sobre blanco."],
          ["Separadores", "#D6D1C8", "Blanco oscurecido. Líneas de 1 px."],
          ["Panel destacado", "Menta al 16 % sobre blanco", "Destaca un bloque sin cortar la pantalla."]
        ], nota: "No son colores de marca: no van en el logotipo, en titulares ni en piezas de redes." },
        { tipo: "puntos", titulo: "La menta destaca, no invade", items: [
          { titulo: "En pantalla", texto: "Sin franjas de menta de lado a lado que corten el recorrido." },
          { titulo: "Para leer tranquilo", texto: "Los textos largos, como «Quiénes somos», van sobre blanco." },
          { titulo: "Bloque pleno", texto: "Uno solo por página. En la landing, «Tu veterinaria está en Baus»." },
          { titulo: "Destacado suave", texto: "Un panel con menta al 16 % sobre blanco, dentro de los márgenes." }
        ] },
        { tipo: "degradados", titulo: "Degradados", items: [
          { token: "degradado", archivo: "degradado-noche", nombre: "Noche", texto: "Fondos oscuros en pantalla. Sale de la landing.", pasos: "#0A0C23, #0B0E2F al 42 % y #101243" },
          { token: "degradado-reels", archivo: "degradado-reels", formato: "png", nombre: "Noche para Reels", texto: "Portadas verticales. Más oscuro arriba a la izquierda.", pasos: "De #0E1737 a #0F1246" }
        ] },
        { tipo: "contraste", titulo: "Colores que se pueden leer", items: [
          { texto: "noche", fondo: "blanco", nombre: "Noche sobre blanco", valor: "17,6:1", uso: "Texto en cualquier tamaño." },
          { texto: "noche", fondo: "menta", nombre: "Noche sobre menta", valor: "12,7:1", uso: "Texto en apoyos y fondos menta." },
          { texto: "menta", fondo: "noche", nombre: "Menta sobre noche", valor: "12,7:1", uso: "Acentos en piezas oscuras." },
          { texto: "verde", fondo: "blanco", nombre: "Verde sobre blanco", valor: "7,9:1", uso: "Titulares y destacados." },
          { texto: "verde", fondo: "menta", nombre: "Verde sobre menta", valor: "5,7:1", uso: "«Pet» en el logotipo. El texto va en noche." },
          { texto: "menta", fondo: "blanco", nombre: "Menta sobre blanco", valor: "1,4:1", uso: "Nunca en texto ni en líneas finas: solo formas plenas." }
        ], nota: "Contraste según WCAG, que pide 4,5:1 para texto y 3:1 para texto grande. Sobre el tono más claro del degradado, el blanco da 16,9:1 y la menta, 12,1:1." }
      ]
    },
    {
      id: "tipografia", nombre: "Tipografía", estado: "aprobado",
      titulo: "Dos voces,", acento: "un mismo tono.",
      texto: "Atkinson informa. Lora acompaña, solo en frases cortas: nunca en textos largos ni en información contractual.",
      bloques: [
        { tipo: "familias", items: [
          { id: "atkinson-hyperlegible-next", voz: "informativa", nombre: "Atkinson Hyperlegible Next", rol: "Voz informativa", texto: "Titulares, interfaz, datos y condiciones." },
          { id: "lora", voz: "afectiva", nombre: "Lora", rol: "Voz afectiva", texto: "Frases de acento y momentos de marca." }
        ] }
      ]
    },
    {
      id: "digital", nombre: "Jerarquías digitales", estado: "aprobado",
      titulo: "En pantalla,", acento: "según el formato.",
      texto: "Una misma escala que se ajusta a cada pantalla. Desktop, tablet y mobile son los valores de la landing.",
      bloques: [
        { tipo: "formatos", id: "digital", formatos: [
          { nombre: "Desktop", dato: "1440 px de ancho", muestra: 110, unidad: "px",
            medidas: { titular: 110, pagina: 92, cifra: 72, seccion: 66, bloque: 50, dato: 40, subtitulo: 28, entrada: 28, bajada: 22, cuerpo: 18, boton: 17, etiqueta: 15, nota: 15 } },
          { nombre: "Tablet", dato: "834 px de ancho", muestra: 61, unidad: "px",
            medidas: { titular: 61, pagina: 54, cifra: 55, seccion: 47, bloque: 39, dato: 32, subtitulo: 25, entrada: 25, bajada: 20, cuerpo: 17, boton: 17, etiqueta: 15, nota: 15 } },
          { nombre: "Mobile", dato: "390 px de ancho", muestra: 55, unidad: "px",
            medidas: { titular: 55, pagina: 40, cifra: 48, seccion: 38, bloque: 32, dato: 28, subtitulo: 22, entrada: 21, bajada: 18, cuerpo: 16, boton: 17, etiqueta: 15, nota: 15 } },
          { nombre: "Redes", dato: "Piezas de 1080 px de ancho", muestra: 64, unidad: "px",
            medidas: { titular: [80, 110], cuerpo: [44, 48], apoyo: [32, 42] },
            nota: "Una pieza de 1080 px se ve a unos 390 px en el teléfono: 44 px de cuerpo equivalen a 16, y 32 px de apoyo, a 11,5." }
        ] }
      ]
    },
    {
      id: "impreso", nombre: "Jerarquías impresas", estado: "aprobado",
      titulo: "En papel y objetos,", acento: "según la distancia.",
      texto: "Cuanto más lejos se lee, más grande es la letra: 20 pt de cuerpo por cada metro. El titular mide entre 2,5 y 4,2 veces el cuerpo, menos que en pantalla.",
      bloques: [
        { tipo: "formatos", id: "impreso", formatos: [
          { nombre: "Papelería", dato: "Tarjetas, hojas y sobres. Se lee a 40 o 50 cm", muestra: 56, unidad: "pt",
            medidas: { titular: [20, 42], seccion: [18, 36], bajada: [9, 12], cuerpo: [8, 10], detalle: [7, 9] } },
          { nombre: "Folletería", dato: "Folletos, volantes y guías. Se lee a 40 o 60 cm", muestra: 56, unidad: "pt",
            medidas: { titular: [20, 50], seccion: [18, 43], bajada: [9, 14], cuerpo: [8, 12], detalle: [7, 11] } },
          { nombre: "Merch", dato: "Remeras, bolsas y tazas. Se lee de 50 cm a 1 m", muestra: 56, unidad: "pt",
            medidas: { titular: [25, 84], bajada: [11, 23], detalle: [9, 18] },
            nota: "Bordado, grabado y serigrafía tienen su propio mínimo, según el proveedor." },
          { nombre: "Cartelería", dato: "Afiches y señalética interior. Se lee de 1 a 3 m", muestra: 64, unidad: "pt",
            medidas: { titular: [50, 250], seccion: [45, 215], bajada: [21, 70], cuerpo: [20, 60], detalle: [18, 53] } },
          { nombre: "Vía pública", dato: "Se mide por la altura de la mayúscula, según la distancia", muestra: 64, unidad: "cm",
            tabla: { columnas: ["Pieza", "Distancia", "Titular", "Apoyo"], filas: [
              ["Pendón y mobiliario urbano", "15 a 30 m", "10 cm", "5 cm"],
              ["Afiche en calle", "30 a 60 m", "20 cm", "10 cm"],
              ["Cartelera", "60 a 105 m", "38 cm", "20 cm"]
            ] },
            nota: "Un mensaje por pieza, de hasta 7 palabras desde los 30 m. Tamaños de la guía de la OAAA, convertidos de pulgadas [6]." }
        ] }
      ]
    },
    {
      id: "tamanos", nombre: "Límites y fuentes", estado: "aprobado",
      titulo: "Tamaños que", acento: "se leen bien.",
      texto: "Los límites que sostienen las dos escalas. Las equivalencias están calculadas con la altura de la «x» de Atkinson: 0,496 del cuerpo.",
      bloques: [
        { tipo: "tabla", titulo: "Digital", columnas: ["Uso", "Mínimo", "Máximo", "Por qué"], filas: [
          ["Texto corrido", "16 px", "18 px", "Coincide con el cuerpo de Material (16) y se acerca al de Apple (17). Para textos largos, preferir 18. [2, 3]"],
          ["Cualquier texto", "15 px", "110 px", "15 supera los mínimos de Apple y Material (11). 110 es el titular de la landing, lejos del límite de lectura fluida, cerca de 190 px. [1, 2, 3]"],
          ["Ancho de línea", "Sin mínimo", "80 caracteres", "Recomendación de accesibilidad, nivel AAA. [4]"],
          ["Contraste", "4,5:1", "Sin máximo", "Alcanza con 3:1 desde 24 px, o desde 18,5 px en bold. [4]"],
          ["Ampliación", "200 %", "Sin máximo", "El texto se tiene que poder ampliar sin perder contenido. [4]"]
        ] },
        { tipo: "tabla", titulo: "Impreso", columnas: ["Uso", "Mínimo", "Máximo", "Por qué"], filas: [
          ["Texto corrido", "20 pt por metro", "200 pt por metro", "Límites de la lectura fluida. A 40 cm, de 8 a 80 pt. [1]"],
          ["Legales y notas", "7 pt", "Según la pieza", "«x» de 1,2 mm, el mínimo europeo para etiquetas de alimentos, tomado como referencia. [5]"],
          ["Vía pública", "1 cm cada 3,6 m", "Según la pieza", "Estimación de la señalización vial de Estados Unidos, usada como control. [7]"]
        ] },
        { tipo: "fuentes", items: [
          { texto: "Legge y Bigelow (2011), «Does print size matter for reading?», Journal of Vision. Lectura fluida con una «x» de 0,2° a 2° de ángulo visual. El tamaño crítico varía entre 0,15° y 0,3°.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264" },
          { texto: "Apple, Human Interface Guidelines, Typography. En iOS, 17 pt por defecto y 11 pt como mínimo.", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
          { texto: "Google, Material Design 3, escala tipográfica. Cuerpo de 16, etiqueta más chica de 11, titular más grande de 57.", url: "https://developer.android.com/develop/ui/compose/themes" },
          { texto: "W3C, WCAG 2.2, criterios 1.4.3, 1.4.4 y 1.4.8. No fija un tamaño mínimo de texto.", url: "https://www.w3.org/TR/WCAG22/" },
          { texto: "Unión Europea, Reglamento 1169/2011, artículo 13.", url: "https://www.legislation.gov.uk/eur/2011/1169/article/13/data.html" },
          { texto: "OAAA, asociación de publicidad exterior de Estados Unidos, Creative Best Practices.", url: "https://thoughtleadership.oaaa.org/wp-content/uploads/2021/09/OAAA-Creative-Best-Practices-.pdf" },
          { texto: "FHWA, Estados Unidos, informe HRT-15-027, capítulo 3: 30 pies por pulgada de letra.", url: "https://www.fhwa.dot.gov/publications/research/safety/15027/004.cfm" }
        ] }
      ]
    },
    {
      id: "imagenes", nombre: "Imágenes", estado: "aprobado",
      titulo: "Momentos cotidianos,", acento: "nunca alarma.",
      texto: "Fotografía real y espontánea. La marca habla desde la rutina, no desde la emergencia.",
      bloques: [
        { tipo: "imagenes", items: [
          { img: "contenido/img/foto-gato-perro.jpg", alt: "Un gato atigrado y un cachorro descansan juntos sobre el pasto", ancho: 1200, alto: 774 },
          { img: "contenido/img/foto-familia.jpg", alt: "Una pareja abraza a su labrador junto a una ventana", ancho: 1200, alto: 800 }
        ] },
        { tipo: "puntos", items: [
          { titulo: "Presencia", texto: "Vínculo entre personas y mascotas, en escenas de todos los días." },
          { titulo: "Perros y gatos por igual", texto: "Si una pieza muestra solo perros, la siguiente muestra gatos." },
          { titulo: "Luz", texto: "Natural y clara." },
          { titulo: "Realismo", texto: "Buena calidad, gestos espontáneos y piel, pelo y texturas reales. Nada posado ni artificial." },
          { titulo: "Coherencia", texto: "Cada foto muestra lo que dice el texto que acompaña." },
          { titulo: "Consultorio", texto: "De barrio, limpio y claro. Institucional, pero cercano." },
          { titulo: "Recorte", texto: "Personas y mascotas quedan completas, con aire alrededor. <a href=\"#partido-mascaras\">Ver máscaras</a>" },
          { titulo: "La excepción: Baus", texto: "Su foto lleva un tratamiento de copia en papel de los años 80, porque cuenta el origen. Ninguna otra foto usa filtros." }
        ] }
      ]
    },
    {
      id: "motion", nombre: "Motion", estado: "aprobado",
      titulo: "Un gesto breve,", acento: "y después calma.",
      texto: "El movimiento ordena la lectura: aparece una vez, cuando el bloque entra en pantalla, y no se repite.",
      bloques: [
        { tipo: "firma", titulo: "Firma animada", texto: "Apertura y cierre para videos y reels. El logotipo no gira, no rebota y no se deforma.", items: [
          { escena: "apertura", nombre: "Apertura", texto: "El logotipo entra letra por letra y se queda quieto.", videos: [{ nombre: "horizontal", archivo: "bauspet-apertura-horizontal" }, { nombre: "vertical", archivo: "bauspet-apertura-vertical" }] },
          { escena: "cierre", nombre: "Cierre", texto: "El logotipo aparece, sube y deja lugar a la frase. Termina con «Cuidarlos nos mueve».", videos: [{ nombre: "horizontal", archivo: "bauspet-cierre-horizontal" }, { nombre: "vertical", archivo: "bauspet-cierre-vertical" }] }
        ] },
        { tipo: "tabla", titulo: "Tiempos de la firma", columnas: ["Paso", "Movimiento", "Duración"], filas: [
          ["Apertura, letras", "Suben apenas y aparecen, de la B a la t", "0,9 s, con 0,07 s entre cada una"],
          ["Cierre, logotipo", "Aparece entero, sin desplazarse", "0,9 s"],
          ["Cierre, espacio", "El logotipo sube hasta su lugar", "1 s, después de 1,3 s"],
          ["Cierre, frase", "Entra «Cuidarlos» y después «nos mueve»", "0,9 s, con 0,35 s entre las dos"],
          ["Final", "Todo queda quieto", "2 s como mínimo"]
        ], nota: "Videos en MP4, sin sonido, a 30 cuadros por segundo: 1920 × 1080 y 1080 × 1920 px." },
        { tipo: "motion", titulo: "Movimiento en la landing" },
        { tipo: "tabla", columnas: ["Elemento", "Movimiento", "Duración"], filas: [
          ["Titulares", "Entran palabra por palabra", "0,8 s, con 0,045 s entre cada una"],
          ["Bloques y tarjetas", "Suben 28 px y aparecen, uno detrás del otro", "0,7 s, con 0,09 s entre cada uno"],
          ["Fotos", "Crecen apenas, del 94 al 100 %", "0,9 s"],
          ["Elipses de portada", "Aparecen al final, sin desplazarse", "1,2 s, después de 0,5 s"],
          ["Elipses en el resto", "Entran 70 px desde el costado", "1,1 s"],
          ["Porcentajes y precios", "Cuentan hasta el valor", "1,2 s los porcentajes"],
          ["Menú", "Se despliega y los enlaces entran de a uno", "0,45 s"],
          ["Botones", "Cambian de color", "0,25 s"]
        ], nota: "Medido en la landing. Construido con <a href=\"https://reactbits.dev\" target=\"_blank\" rel=\"noopener\">React Bits</a>: SplitText, AnimatedContent, CountUp, ScrollReveal y Carousel. Si la persona pidió menos movimiento en su dispositivo, no hay animación." }
      ]
    }
  ];
}
