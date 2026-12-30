MANUAL.capitulos.find(c => c.id === "esencia").secciones = [
  {
    id: "historia", nombre: "Historia", estado: "aprobado",
    titulo: "Baus fue nuestra mascota.<br>", acento: "Por eso esta marca lleva su nombre.",
    bloques: [
      { tipo: "lectura", parrafos: [
        "Esta marca lleva su nombre porque fue Baus quien nos enseñó que cuidar también significa anticiparse, estar presentes y saber cómo actuar cuando algo no está bien.",
        "Trabajamos en salud desde hace más de 20 años. Conocemos el valor de la prevención, de la continuidad del cuidado y de contar con alguien que nos acompañe en los momentos difíciles. Cuando necesitamos eso mismo para Baus, no lo encontramos.",
        "Por eso decidimos crearlo. Un plan de salud pensado para acompañar a las mascotas en cada etapa de su vida, respetando el vínculo con su veterinario de confianza.",
        "Lo que alguna vez quisimos para Baus, hoy queremos que esté al alcance de otras familias."
      ] },
      { tipo: "tabla", titulo: "Somos y no somos", columnas: ["Somos", "No somos"], filas: [
        ["Un plan de salud y bienestar para perros y gatos", "Un seguro, una prepaga adaptada ni un club de descuentos"],
        ["Los que respetan a tu veterinario de siempre", "Una cartilla que te dice a dónde ir"],
        ["Claros con lo que cubrimos y con lo que no", "Letra chica y asteriscos"],
        ["Gente de salud", "Una oficina de trámites"],
        ["Cálidos", "Infantiles"],
        ["Expertos que explican simple", "Técnicos o fríos"],
        ["Tranquilos cuando hay una urgencia", "Alarmistas"],
        ["Compañía de todos los días", "Un número al que llamás solo cuando algo sale mal"],
        ["Para perros y para gatos", "Una marca de perros que también acepta gatos"],
        ["Aliados de las veterinarias", "Intermediarios que ponen condiciones"]
      ] }
    ]
  },
  {
    id: "mision", nombre: "Misión", estado: "aprobado",
    titulo: "Qué hacemos", acento: "todos los días.",
    bloques: [{ tipo: "cita", texto: "Cuidar siempre a tu mascota y darle el bienestar que merece, sin que tengas que elegir entre su salud y tu bolsillo.", uso: "En la web y en el kit de bienvenida. Hacia adentro, ordena qué servicios sumamos y cuáles no." }]
  },
  {
    id: "vision", nombre: "Visión", estado: "aprobado",
    titulo: "A dónde", acento: "queremos llegar.",
    bloques: [{ tipo: "cita", texto: "Ser la plataforma de referencia regional en salud y bienestar animal, conectando a todos los actores del ecosistema.", uso: "Hacia adentro, con inversores y con socios. No va en publicidad." }]
  },
  {
    id: "proposito", nombre: "Propósito", estado: "aprobado",
    titulo: "Por qué", acento: "existimos.",
    bloques: [
      { tipo: "cita", texto: "Hacer posible que cada mascota reciba siempre el cuidado que necesita.", uso: "Presentaciones institucionales, prensa, la sección «Quiénes somos» y el ingreso de personas al equipo." },
      { tipo: "lectura", parrafos: [
        "Porque una urgencia no debería terminar en una cuenta. Cuando una mascota se enferma, hay que decidir rápido. Muchas familias lo hacen mirando dos cosas a la vez: cómo está ella y cuánto hay en el banco.",
        "Existimos para sacar la segunda de esa escena. Y para estar también los días en que no pasa nada: la vacuna, el control, el alimento, la duda de un martes a la noche."
      ] }
    ]
  },
  {
    id: "promesa", nombre: "Promesa", estado: "aprobado",
    titulo: "Lo que alguien", acento: "se lleva de Baus.",
    bloques: [
      { tipo: "cita", texto: "Cuidar mejor conectando mejor.", uso: "Es la promesa de la marca madre. Va en piezas institucionales." },
      { tipo: "puntos", items: [
        { titulo: "Cómo se la decimos a los tutores", texto: "Si pasa algo, no vas a tener que elegir entre su salud y tu bolsillo." },
        { titulo: "Tagline: «Cuidarlos nos mueve.»", texto: "Cierra piezas de campaña. Va sin el descriptor solo cuando el contexto ya explica el servicio." },
        { titulo: "Descriptor: «Salud y bienestar para mascotas»", texto: "El nombre no dice por sí solo qué hacemos. Durante el lanzamiento va siempre cerca del logo: debajo, en la versión con descriptor, o arriba del titular, como en la landing." }
      ] }
    ]
  },
  {
    id: "valores", nombre: "Valores", estado: "aprobado",
    titulo: "Cinco valores,", acento: "una misma manera de cuidar.",
    bloques: [{ tipo: "puntos", items: [
      { titulo: "Cuidado", texto: "La mascota en el centro de cada decisión. Antes de definir algo nos preguntamos si le hace bien a ella." },
      { titulo: "Confianza", texto: "Vínculo y resguardo de la información de cada mascota y su tutor. Nos cuentan cosas importantes y las cuidamos." },
      { titulo: "Innovación", texto: "Tecnología aplicada para resolver y decisiones basadas en datos, no en suposiciones." },
      { titulo: "Colaboración", texto: "Cuidar mejor conectando a todos los actores del ecosistema. Trabajar por separado le hace perder tiempo a la mascota." },
      { titulo: "Responsabilidad y transparencia", texto: "Claridad en reglas, datos y compromisos. Decimos cuánto cuesta, qué cubre y qué no antes de que alguien pague." }
    ] }]
  },
  {
    id: "manifiestos", nombre: "Manifiestos", estado: "aprobado",
    titulo: "Lo que creemos,", acento: "dicho en voz alta.",
    bloques: [
      { tipo: "manifiesto", titulo: "Manifiesto de marca", estrofas: [
        ["Hay alguien que conoce tus horarios mejor que tu jefe.", "Que ocupa la mitad de la cama y no lo discute.", "Que estuvo en todas las mudanzas."],
        ["Es parte de la familia.", "Y a la familia se la cuida siempre: con la vacuna que toca este mes, con el control que venís pateando, con la guardia de un domingo a la madrugada."],
        ["Nosotros también pasamos por eso, con Baus.", "Por eso hicimos el plan que nos hubiera gustado tener.", "Con tu veterinario de siempre. Con las cuentas claras. Con la plata de vuelta en 24 horas."],
        ["Para que, si pasa algo, pienses en tu mascota.", "De lo demás nos ocupamos nosotros."]
      ], cierre: "Baus. Cuidarlos nos mueve." },
      { tipo: "acrostico", titulo: "Manifiesto del equipo", items: [
        ["B", "Buscamos primero lo que la mascota necesita."],
        ["A", "Acompañamos hasta resolver, también cuando la noticia es mala."],
        ["U", "Usamos palabras que cualquiera entiende."],
        ["S", "Sostenemos lo que prometemos."]
      ] },
      { tipo: "lectura", titulo: "Manifiesto de valores", parrafos: ["Ponemos a la mascota en el centro. Cuidamos lo que nos confían. Usamos la tecnología para resolver. Trabajamos junto a las veterinarias. Y decimos las cosas como son, sobre todo cuando se trata de lo que no cubrimos."] }
    ]
  },
  {
    id: "voz-y-tono", nombre: "Voz y tono", estado: "aprobado",
    titulo: "Como un amigo", acento: "que trabajó toda la vida en salud.",
    texto: "Cercano, claro y con criterio. Le hablamos a un adulto que quiere a su mascota y quiere entender qué está contratando.",
    bloques: [
      { tipo: "puntos", items: [
        { titulo: "Cuidador, ante todo", texto: "Protege y acompaña. No reta, no da culpa." },
        { titulo: "Con algo de sabio", texto: "Explica con evidencia y en palabras simples. No da cátedra." },
        { titulo: "Y mucho de barrio", texto: "Habla como hablamos todos, conoce a tu mascota por su nombre." },
        { titulo: "En cinco palabras", texto: "Cálido, claro, experto, resolutivo, honesto." }
      ] },
      { tipo: "tabla", titulo: "Decimos y no decimos", columnas: ["Decimos", "No decimos"], filas: [
        ["Parte de la familia", "Perrhijo, hijo peludo, bebé"],
        ["Tutor, tutora", "Dueño, amo"],
        ["Tu veterinario de siempre", "Prestador, profesional adherido"],
        ["Plan de salud para tu mascota", "Seguro, póliza, siniestro"],
        ["Te devolvemos en 24 horas", "Reintegro sujeto a evaluación"],
        ["No está cubierto", "No aplica, queda excluido"],
        ["Días de espera", "Carencia, período de carencia"],
        ["Preexistencia, lo que ya tenía al ingresar", "Patología previa"],
        ["Perro, gata, o su nombre", "Perrito, michi, peludo"]
      ], nota: "«Cartilla» se usa solo para decir que no hay: «Sin cartilla». «Obra social» y «prepaga» se usan solo en anuncios de búsqueda." },
      { tipo: "puntos", titulo: "Reglas de escritura", items: [
        { titulo: "De vos", texto: "Contratá, pedí, sumá." },
        { titulo: "Una idea por frase", texto: "Si tiene más de 25 palabras, son dos frases." },
        { titulo: "Números completos", texto: "Con su unidad: $52.000 por mes, 24 horas, 80%." },
        { titulo: "Sin asteriscos", texto: "Si hay una condición, va en el mismo texto y al mismo tamaño." },
        { titulo: "Perros y gatos por igual", texto: "Si una pieza muestra solo perros, la siguiente muestra gatos." },
        { titulo: "«Tu mascota» o su nombre", texto: "Evitamos cargar el texto de barras y arrobas." }
      ] },
      { tipo: "frases", titulo: "Frases listas para usar", items: [
        "Tu veterinario de siempre, ahora con Baus.",
        "Lo que no cubrimos, te lo decimos antes.",
        "Es parte de la familia. Su salud también merece un plan.",
        "Una foto de la factura. 24 horas. Listo.",
        "El mejor control es el que se hace a tiempo.",
        "Vos la conocés mejor que nadie. Nosotros te ayudamos a cuidarla.",
        "Que esté bien también se cuida.",
        "Te lo explicamos como nos gustaría que nos lo expliquen a nosotros.",
        "Te acompaña todos los días. Acompañémoslo juntos.",
        "Desde que llegó a tu casa, siempre.",
        "Lo pensamos para Baus. Ahora es para tu mascota."
      ] },
      { tipo: "frases", titulo: "Antes de publicar, preguntate", items: [
        "¿Se lo diría así a un amigo?",
        "¿Queda claro qué cubre, qué no o cuánto cuesta?",
        "¿Da tranquilidad o mete miedo?",
        "¿Podemos cumplir todo lo que dice?"
      ] },
      { tipo: "puntos", titulo: "Cómo se nombra", items: [
        { titulo: "«Baus» a secas", texto: "Con el público, siempre que se pueda. Con mayúscula inicial, sin artículo y sin traducir: «con Baus»." },
        { titulo: "«BausPet», junto", texto: "Cuando hay que nombrar la solución. Una sola palabra, con dos mayúsculas, igual que el logotipo." }
      ] }
    ]
  },
  {
    id: "publicos", nombre: "Públicos", estado: "aprobado",
    titulo: "Dicen «somos tres»", acento: "y cuentan al gato.",
    texto: "Los perfiles salen de la investigación y del plan de marketing. Los nombres, edades e historias son personajes inventados para ilustrarlos.",
    bloques: [
      { tipo: "pestanas", id: "publicos", items: [
        { nombre: "Parte de la familia", bloques: [{ tipo: "perfil", nombre: "Julieta, 32 años", quien: "Diseñadora. Vive en Villa Urquiza con su pareja y con Olivia, una perra mestiza de 4 años. Organiza las vacaciones según dónde aceptan a Olivia y no se saltea un control.",
          preocupa: ["Una urgencia cara en un mal mes.", "Tener que cambiar de veterinaria: con la suya tiene confianza.", "Contratar algo y descubrir después que no cubría."],
          da: ["Sigue yendo a su veterinaria.", "Si hay una urgencia, le devolvemos en 24 horas.", "Usa el plan todo el año, con vacunas y controles."],
          decimos: "Es parte de la familia. Su salud también merece un plan." }] },
        { nombre: "Mi perro senior", bloques: [{ tipo: "perfil", nombre: "Martín, 38 años", quien: "Profesor. Vive en La Plata con Tango, un perro de 11 años que está con él desde que se mudó solo. Quiere que esté cómodo y que lo que venga lo encuentre preparado.",
          preocupa: ["Que no lo acepten por la edad.", "Que le digan que sí y después no le cubran nada.", "No saber cómo va a ser el final."],
          da: ["Tango puede entrar: no hay edad máxima.", "Antes de pagar sabe qué cubrimos para Tango y qué no, incluido lo que ya tenía.", "Acompañamiento en la despedida, con cremación o sepelio."],
          decimos: "No importa su edad. Te decimos desde el primer día qué cubrimos para él." }] },
        { nombre: "Los gateros", bloques: [{ tipo: "perfil", nombre: "Camila, 29 años", quien: "Analista de sistemas. Vive sola en Palermo con dos gatos, Lola y Pipo. Siente que todo lo pet está pensado para perros y está atenta a los detalles: si comieron, si tomaron agua.",
          preocupa: ["Darse cuenta tarde.", "El estrés de moverlos hasta la veterinaria sin necesidad.", "Pagar doble por ser dos."],
          da: ["Videoconsulta las 24 horas para saber si hay que salir o esperar.", "Contenido hecho para gatos.", "Un plan para cada uno, con descuento desde la segunda mascota."],
          decimos: "Los gatos no avisan. Una cistitis a la madrugada, tampoco." }] },
        { nombre: "Los costo-eficientes", bloques: [{ tipo: "perfil", nombre: "Diego, 36 años", quien: "Público secundario. Administra un comercio y vive en San Isidro con su familia y con Rocco, un labrador de 5 años. Lo cuida bien, y antes de contratar algo abre una planilla.",
          preocupa: ["Pagar todos los meses por algo que no usa.", "Los aumentos sin aviso.", "Que darse de baja sea un trámite."],
          da: ["La cuenta de un año completo, con y sin Baus.", "El precio exacto antes de contratar.", "Aviso previo de cada aumento y baja online."],
          decimos: "Hacé la cuenta con nosotros: vacunas, controles y alimento en un año." }] }
      ], nota: "Antes de mencionar una prestación en una pieza, confirmar que siga vigente." }
    ]
  }
];
