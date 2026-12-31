const AREAS_LABEL = {
  psicomotricidad: "Psicomotricidad",
  lenguaje: "Lenguaje y Comunicación",
  socioemocional: "Socioemocional",
  cognitivo: "Cognitivo",
  autonomia: "Autonomía / Rutinas"
};

const ACTIVIDADES = [
  // --- 0 A 11 MESES ---
  {
    edad: "0-11m",
    area: "socioemocional",
    titulo: "[Título de actividad 0-11m Socioemocional]",
    duracion: "5 a 10 min",
    materiales: "[Materiales caseros]",
    pasos: "[PENDIENTE: Escribe aquí los pasos sencillos para realizar la actividad con el bebé.]",
    fortalece: "[¿Qué habilidad fortalece?]",
    tip: "[Ojo al dato: tip de crianza positiva]"
  },
  {
    edad: "0-11m",
    area: "psicomotricidad",
    titulo: "[Título de actividad 0-11m Psicomotricidad]",
    duracion: "5 min",
    materiales: "[Materiales caseros]",
    pasos: "[PENDIENTE: Escribe aquí los pasos.]",
    fortalece: "[¿Qué habilidad fortalece?]",
    tip: "[Ojo al dato: tip breve]"
  },
  {
    edad: "0-11m",
    area: "lenguaje",
    titulo: "[Título de actividad 0-11m Lenguaje]",
    duracion: "5 min",
    materiales: "[Sin materiales]",
    pasos: "[PENDIENTE: Escribe aquí los pasos.]",
    fortalece: "[¿Qué habilidad fortalece?]",
    tip: "[Ojo al dato: tip breve]"
  },

  // --- 1 A 2 AÑOS ---
  {
    edad: "1-2a",
    area: "cognitivo",
    titulo: "[Título de actividad 1-2 años Cognitivo]",
    duracion: "10 min",
    materiales: "[Materiales caseros]",
    pasos: "[PENDIENTE: Escribe aquí los pasos.]",
    fortalece: "[¿Qué habilidad fortalece?]",
    tip: "[Ojo al dato: tip breve]"
  },
  {
    edad: "1-2a",
    area: "autonomia",
    titulo: "[Título de actividad 1-2 años Autonomía/Rutinas]",
    duracion: "Durante la rutina",
    materiales: "[Objetos de casa]",
    pasos: "[PENDIENTE: Escribe aquí los pasos.]",
    fortalece: "[¿Qué habilidad fortalece?]",
    tip: "[Ojo al dato: tip breve]"
  },

  // --- 3 AÑOS ---
  {
    edad: "3a",
    area: "lenguaje",
    titulo: "[Título de actividad 3 años Lenguaje]",
    duracion: "10 a 15 min",
    materiales: "[Materiales caseros]",
    pasos: "[PENDIENTE: Escribe aquí los pasos.]",
    fortalece: "[¿Qué habilidad fortalece?]",
    tip: "[Ojo al dato: tip breve]"
  },

  // --- 4 A 5 AÑOS ---
  {
    edad: "4-5a",
    area: "socioemocional",
    titulo: "[Título de actividad 4-5 años Socioemocional]",
    duracion: "15 min",
    materiales: "[Materiales caseros]",
    pasos: "[PENDIENTE: Escribe aquí los pasos.]",
    fortalece: "[¿Qué habilidad fortalece?]",
    tip: "[Ojo al dato: tip breve]"
  }
];

const HITOS = {
  "0-11m": [
    {
      etapa: "Próximamente",
      intro: "Estamos preparando los hitos del TPED para bebés de 0 a 11 meses.",
      items: [
        "Mientras tanto, puedes explorar la pestaña de «Actividades para jugar»."
      ]
    }
  ],

  "1-2a": [
    {
      etapa: "12 meses",
      intro: "A esta edad, algunos bebés empiezan a dar sus primeros pasitos:",
      items: [
        "Control de cabeza y tronco de marcha. Camina pero aún no de forma estable, lo hace con las piernas separadas.",
        "Lenguaje: puede decir dos palabras además de “papá” y “mamá”, como “agua” o “teta”.",
        "Ofrece un juguete a otra persona.",
        "Forcejea hasta quitarse los zapatos.",
        "Hace garabatos, aunque parezcan rayones."
      ]
    },
    {
      etapa: "15 meses",
      intro: "En esta etapa, las manitos se vuelven más hábiles:",
      items: [
        "Mete un frijol en un frasco (coordinación fina de sus deditos).",
        "Come en la mesa con otras personas.",
        "Arrastra juguetes con cuerda, como carritos.",
        "Identifica figuras de objetos comunes: si le muestras la foto de un perro y preguntas “¿dónde está el perro?”, señala la imagen o mira hacia él."
      ]
    },
    {
      etapa: "18 meses",
      intro: "A partir de este mes, vemos grandes saltos en su desarrollo:",
      items: [
        "Se para solo desde el suelo sin apoyarse en otros objetos o personas.",
        "Corre: no es solo caminar rápido, ambos pies se despegan del suelo al mismo tiempo.",
        "Arma torres de 3 cubos sin que se caigan.",
        "Distingue entre “tú” y “yo” (entiende la diferencia entre “dame TU zapato” y “dame MI zapato”).",
        "Dice frases de 2 palabras como “mamá teta”.",
        "Imita tareas de la casa: simula cocinar o limpiar.",
        "Avisa sus necesidades, puede decir “pipí” o hacer un gesto.",
        "Defiende su juguete: si otro niño lo agarra, lo recupera.",
        "Usa un objeto para alcanzar otro, por ejemplo, empuja una silla para alcanzar un juguete."
      ]
    },
    {
      etapa: "21 meses",
      intro: "Empiezan a refinarse las habilidades motoras y el juego compartido:",
      items: [
        "Arma torres de 5 cubos.",
        "Comprende dos órdenes seguidas. Por ejemplo: “Recoge el cubo y dámelo”.",
        "Intenta quitarse prendas de ropa, como bajarse el pantalón o jalar las mangas del polo.",
        "Juega con otros niños, no solo al lado de ellos: interactúa y presta sus juguetes."
      ]
    },
    {
      etapa: "24 meses",
      intro: "En este nuevo año, el lenguaje explota:",
      items: [
        "Arma torres de 7 cubos.",
        "Comprende frases más complejas con más de 2 pasos: “Siéntate, quítate los zapatos y dámelos”.",
        "Dice oraciones simples: “Mamá quiero teta”, “Mamá vamo calle”.",
        "Desenrosca una tapa para mirar qué hay adentro."
      ]
    }
  ],

  "3a": [
    {
      etapa: "Próximamente",
      intro: "Estamos preparando los hitos del desarrollo para niñas y niños de 3 años.",
      items: [
        "Mientras tanto, puedes explorar la pestaña de «Actividades para jugar»."
      ]
    }
  ],

  "4-5a": [
    {
      etapa: "Próximamente",
      intro: "Estamos preparando los hitos del desarrollo para niñas y niños de 4 a 5 años.",
      items: [
        "Mientras tanto, puedes explorar la pestaña de «Actividades para jugar»."
      ]
    }
  ]
};
