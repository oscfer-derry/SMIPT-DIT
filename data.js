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
    area: "psicomotricidad",
    titulo: "Pies a la vista y giros suaves (6 a 11 meses)",
    duracion: "5 a 10 min",
    materiales: "Una manta o tapete suave y un juguete llamativo.",
    pasos: "Acuesta al bebé boca arriba sobre la manta y acerca suavemente sus pies hacia su rostro o abdomen mientras le sonríes. Luego, coloca un juguete a un lado de su cuerpo para animarlo a girar desde boca arriba hasta quedar boca abajo.",
    fortalece: "Fuerza abdominal, control corporal y coordinación motora gruesa para rodar.",
    tip: "Hazlo cuando esté despierto y descansado; si se frustra al intentar girar, acompáñalo desde la cadera sin forzar el movimiento."
  },
  {
    edad: "0-11m",
    area: "psicomotricidad",
    titulo: "Tiempo boca abajo (0 a 5 meses)",
    duracion: "5 min",
    materiales: "Una manta o toalla enrollada y un juguete con sonido o alto contraste.",
    pasos: "Cuando el bebé esté despierto y tranquilo, colócalo boca abajo sobre la manta (puedes poner la toalla enrollada bajo su pecho si es muy pequeño). Ubícate frente a él y mueve el juguete de un lado a otro para invitarlo a levantar y girar la cabeza.",
    fortalece: "Control cefálico, fuerza en cuello y espalda y seguimiento visual.",
    tip: "Ponlo boca abajo desde los primeros meses en ratitos cortos de 1 a 3 minutos y ve aumentando poco a poco según lo disfrute."
  },
  {
    edad: "0-11m",
    area: "lenguaje",
    titulo: "¿Quién suena en la granja? (6 a 11 meses)",
    duracion: "5 a 10 min",
    materiales: "Muñecos de animales o imágenes impresas.",
    pasos: "Muéstrale un animalito cerca de su campo visual, nómbralo y haz su sonido ('¡Muuu, es la vaca!'). Haz una pausa de unos segundos mirándolo a los ojos para esperar si emite un balbuceo, sonrisa o sonido, y respóndele con entusiasmo imitándolo.",
    fortalece: "Atención conjunta, anticipación, toma de turnos y primeras vocalizaciones.",
    tip: "Hacer pausas después de hablar es clave: le enseña que en una conversación hay un turno para escuchar y otro para responder."
  },
  {
    edad: "0-11m",
    area: "lenguaje",
    titulo: "Conversaciones cara a cara (0 a 5 meses)",
    duracion: "5 min",
    materiales: "Sin materiales (solo tu voz y tus gestos).",
    pasos: "Ubícate a unos 25-30 cm del rostro del bebé. Háblale con voz suave y pausada, exagerando tus gestos. Cada vez que haga un arrullo, gesto o sonrisa, repítelo y haz una pausa para darle tiempo de 'responderte'.",
    fortalece: "Sonrisa social, vínculo afectivo y las bases de la comunicación por turnos.",
    tip: "Tu rostro es su juguete favorito en esta etapa; responder a sus sonidos le da seguridad y le hace sentir escuchado."
  },
  {
    edad: "0-11m",
    area: "socioemocional",
    titulo: "Masajes con amor (0 a 11 meses)",
    duracion: "5 a 10 min",
    materiales: "Aceite o crema neutra para bebé y una manta suave.",
    pasos: "Frota tus manos para calentarlas, míralo a los ojos y pídele permiso con voz suave. Realiza masajes lentos desde sus brazos hacia las manos y desde sus muslos hacia los pies, describiendo lo que tocas. Termina siempre con un abrazo y un beso.",
    fortalece: "Apego seguro, regulación emocional, relajación y confianza en el cuidador.",
    tip: "Pedirle permiso antes de tocarlo y observar si lo disfruta respeta su cuerpo y fortalece un vínculo basado en el buen trato."
  },
  {
    edad: "0-11m",
    area: "socioemocional",
    titulo: "Ritmo y canción juntos (0 a 11 meses)",
    duracion: "5 min",
    materiales: "Tu voz o música infantil tranquila.",
    pasos: "Siéntate con el bebé en tus brazos o frente a ti, mécelo suavemente al ritmo de una canción y acompaña la letra con gestos o cosquillas leves en sus manos y pies. Repite la parte que más le haga reír.",
    fortalece: "Seguridad afectiva, disfrute compartido y respuesta sensible.",
    tip: "La repetición le da seguridad: cuando el bebé ya sabe qué viene en la canción, disfruta muchísimo más la anticipación."
  },
  {
    edad: "0-11m",
    area: "cognitivo",
    titulo: "¿Qué se esconde debajo? (6 a 11 meses)",
    duracion: "5 a 10 min",
    materiales: "Un juguete seguro y una tela delgada o papel celofán.",
    pasos: "Muéstrale el juguete al bebé y, mientras te observa, cúbrelo parcialmente (y luego por completo) con la tela o el papel. Pregúntale '¿dónde está?' y anímalo a jalar la tela o desenvolverlo para descubrirlo.",
    fortalece: "Permanencia del objeto, relación causa-efecto y exploración sensorial.",
    tip: "Empieza dejando una puntita del juguete a la vista para que logre encontrarlo fácil y se motive a seguir explorando."
  },
  {
    edad: "0-11m",
    area: "cognitivo",
    titulo: "¡Cú-cú, aquí estoy! (0 a 5 meses)",
    duracion: "5 min",
    materiales: "Tus manos o un pañuelo suave.",
    pasos: "Frente al bebé, cubre tu rostro suavemente con tus manos o el pañuelo y di con tono alegre '¿dónde está mamá/papá?'. Luego descúbrete diciendo '¡aquí estoy!' y espera su reacción de sorpresa o sonrisa.",
    fortalece: "Atención visual, anticipación y noción inicial de permanencia.",
    tip: "Este juego clásico también ayuda a que, poco a poco, comprenda que aunque no te vea por un instante, sigues ahí."
  },
  {
    edad: "0-11m",
    area: "autonomia",
    titulo: "Te cuento lo que haremos (0 a 11 meses)",
    duracion: "5 min",
    materiales: "Artículos cotidianos del cambio de pañal o baño.",
    pasos: "Durante el cambio de pañal o el baño, anticípale cada paso con voz tranquila antes de hacerlo ('ahora vamos a sacar el bracito', 'aquí está el agua tibiecita'). Si es más grande, déjalo sostener su pañito o un juguete seguro mientras lo cambias.",
    fortalece: "Seguridad, cooperación durante las rutinas de cuidado y comprensión del lenguaje cotidiano.",
    tip: "Las rutinas de cuidado son grandes momentos de aprendizaje; anticiparle lo que harás evita sustos y construye confianza."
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
