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
    tip: "Observar si lo disfruta, respeta su cuerpo y fortalece un vínculo basado en el buen trato."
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
const tarjetasEstimulacion = [
  // 1. ÁREA: PSICOMOTRICIDAD
  {
    id: 1,
    area: "Psicomotricidad",
    edad: "1 a 2 años",
    titulo: "El camino de las estrellas",
    materiales: [
      "Estrellas grandes de cartulina protegidas con papel adhesivo",
      "Cinta masking tape",
      "Aros grandes y pequeños",
      "Conos"
    ],
    comoJugar: "Arma un recorrido pegando las estrellas en el suelo y ubicando aros y conos en zigzag. Invita al niño a caminar o gatear pisando las estrellas, entrando y saliendo de los aros y rodeando los conos mientras lo acompañas con frases de ánimo.",
    fortalece: "Control postural, equilibrio dinámico, coordinación del desplazamiento y motricidad gruesa.",
    ojoAlDato: "Adapta el recorrido según sus posibilidades; si aún no camina con seguridad, permítele hacerlo gateando o de tu mano sin apurar su ritmo."
  },
  {
    id: 2,
    area: "Psicomotricidad",
    edad: "1 a 2 años",
    titulo: "Jala y descubre el arbolito",
    materiales: [
      "Un árbol de Navidad de cartulina",
      "Tiras anchas de papel crepé o papel verde"
    ],
    comoJugar: "Pega tiras de papel sobre el árbol de cartulina y acompaña al niño hasta él (gateando o caminando). Muéstrale una tira y anímalo a jalarla hasta desprenderla; luego regresen y vayan por otra hasta que caigan todas.",
    fortalece: "Agarre, coordinación óculo-manual y control de las manos al alcanzar y jalar.",
    ojoAlDato: "Cuida que no se lleve el papel a la boca; si le cuesta iniciar el movimiento, ayúdalo suavemente sosteniendo la punta de la tira."
  },

  // 2. ÁREA: LENGUAJE
  {
    id: 3,
    area: "Lenguaje",
    edad: "1 a 2 años",
    titulo: "La bolsa de las frutas misteriosas",
    materiales: [
      "Una bolsa negra u opaca pequeña",
      "Figuras o imágenes de frutas en cartón (manzana, plátano, zanahoria)"
    ],
    comoJugar: "Guarda las frutas dentro de la bolsa y hazle un nudo. Anima al niño a tocarla preguntando '¿Qué hay ahí?'. Cuando intente meter la mano y no pueda, haz el gesto de abrir y pregunta '¿Quieres que lo ABRA?'. Espera a que te mire, haga un gesto o emita un sonido antes de desatar la bolsa y nombrar la fruta que descubre.",
    fortalece: "Lenguaje funcional, intención comunicativa y aprendizaje de palabras clave para pedir ayuda sin frustración.",
    ojoAlDato: "Aplica la espera estructurada: no abras la bolsa de inmediato, dale al menos 3 segundos para que sienta la necesidad de comunicarse contigo."
  },
  {
    id: 4,
    area: "Lenguaje",
    edad: "1 a 2 años",
    titulo: "Delivery para animales",
    materiales: [
      "Paletas pequeñas con la cara de un animal (conejo o mono) con una ranura en la boca",
      "3 o 4 piezas de 'comida' (zanahorias o plátanos)"
    ],
    comoJugar: "Invita al niño a llevarle la comida al animal. Tras la primera pieza, cubre la boca del animal con tu mano y pregunta '¿El mono quiere MÁS?', modelando la palabra. Espera a que intente decir 'más' o hacer un gesto para quitar la mano y permitirle seguir alimentándolo.",
    fortalece: "Vocabulario de petición ('más' / 'toma'), contacto visual y turnos comunicativos.",
    ojoAlDato: "Si aún no dice la palabra clara, valida y celebra cualquier sonido, mirada o gesto que use con la intención de pedir más."
  },

  // 3. ÁREA: SOCIOEMOCIONAL
  {
    id: 5,
    area: "Socioemocional",
    edad: "1 a 2 años",
    titulo: "Abrazo de peluches",
    materiales: [
      "Una caja decorada",
      "El peluche favorito del niño",
      "Música suave"
    ],
    comoJugar: "Saca el peluche de la caja y abrázalo de forma expresiva diciendo '¡Aaaah, abrazo!' (cruzando los brazos sobre el pecho). Entrégaselo al niño y motívalo a abrazarlo con frases cariñosas ('¡Qué lindo abrazo!', 'Dile: te quiero, oso'). Luego, pon música y al detenerla di '¡abrazo!' para que abrace a su muñeco.",
    fortalece: "Vínculo afectivo, expresión de emociones y asociación de gestos de cariño con palabras.",
    ojoAlDato: "Acompaña siempre la palabra con un gesto exagerado y una sonrisa; los gestos son el puente natural para que el niño empiece a usar palabras."
  },
  {
    id: 6,
    area: "Socioemocional",
    edad: "1 a 2 años",
    titulo: "Camino de los gestos",
    materiales: [
      "Dos aros o marcas en el suelo para delimitar estaciones"
    ],
    comoJugar: "Crea un pequeño circuito de dos estaciones. En la primera, pon tu mano frente al niño diciendo '¡Hola! ¡Chócala!' para que responda chocando los cinco. En la segunda, espéralo con los brazos abiertos haciendo el gesto de abrazar y diciendo '¡Dame un abrazo!'. Al lograrlo, celébralo con palabras de afecto.",
    fortalece: "Habilidades sociales de saludo y despedida, seguridad emocional e imitación social.",
    ojoAlDato: "Practica estos 'mensajes de amor' en las rutinas diarias de casa al llegar, saludar o despedirse para reforzar su confianza."
  },

  // 4. ÁREA: COGNITIVO
  {
    id: 7,
    area: "Cognitivo",
    edad: "1 a 2 años",
    titulo: "Alimenta a la granja",
    materiales: [
      "4 vasos decorados con animales (pollito, vaca, chancho, oveja) con un agujero en la tapa",
      "Una caja de zapatos",
      "Canchita (popcorn) o pompones grandes"
    ],
    comoJugar: "Acomoda los 4 vasos dentro de la caja junto a la canchita. Invita al niño a tomar los granos con su mano e introducirlos por los agujeros de los vasos para 'alimentar' a cada animal hasta guardarlos todos.",
    fortalece: "Noción de permanencia del objeto, relación causa-efecto, atención sostenida y pinza digital.",
    ojoAlDato: "Supervisa en todo momento que no se lleve piezas pequeñas a la boca y deja que explore primero qué vaso prefiere llenar."
  },
  {
    id: 8,
    area: "Cognitivo",
    edad: "1 a 2 años",
    titulo: "Trasladamos los regalos",
    materiales: [
      "Canastas",
      "Imágenes grandes de regalos en cartulina de tres colores (azul, rojo, amarillo)",
      "Cinta masking tape"
    ],
    comoJugar: "Coloca una canasta con regalos en un extremo y otra en el extremo opuesto, marcando caminos paralelos por color. Pídele al niño que elija un regalo, recorra el camino correspondiente y lo deposite dentro de la otra canasta.",
    fortalece: "Clasificación básica por colores, seguimiento de secuencias y orientación espacial.",
    ojoAlDato: "Si el niño requiere mayor apoyo, acorta la distancia entre las canastas y enfócate primero en un solo color antes de sumar los demás."
  },

  // 5. ÁREA: AUTONOMÍA / RUTINAS
  {
    id: 9,
    area: "Autonomía / Rutinas",
    edad: "1 a 2 años",
    titulo: "El tesoro del agua",
    materiales: [
      "Un táper transparente con cierre sencillo (que el niño no pueda abrir solo)",
      "Su tomatodo o botella con agua"
    ],
    comoJugar: "Guarda el tomatodo dentro del táper cerrado y entrégaselo. Cuando intente sacarlo y no pueda, espera a que busque tu ayuda con la mirada. Modela el signo de 'agua' (dedos a la barbilla) y pregunta '¿Quieres agua?'. Una vez que haga un gesto o sonido, abre el táper y entrégale su botella para que beba solo.",
    fortalece: "Autonomía para expresar necesidades fisiológicas (sed), resolución de pequeños retos cotidianos y comunicación funcional.",
    ojoAlDato: "No resuelvas el 'obstáculo' antes de que te mire o te lo pida; ese pequeño reto es lo que despierta su iniciativa para pedir ayuda."
  },
  {
    id: 10,
    area: "Autonomía / Rutinas",
    edad: "1 a 2 años",
    titulo: "El descanso de los 'Globos desinflados'",
    materiales: [
      "Un globo sin inflar",
      "El peluche o juguete de apego del niño"
    ],
    comoJugar: "Infla el globo y suéltalo haciendo el sonido '¡Pssss!'. Invítalo a jugar a que son globos que se desinflan: al hacer el sonido, guíalo para que se agache lentamente hasta quedar acostado en el suelo o sobre tu regazo. Entrégale su peluche, dale un beso y susurra '¡A dormir! Shhh... silencio'.",
    fortalece: "Autorregulación, comprensión de rutinas de descanso y transiciones suaves de la acción a la calma.",
    ojoAlDato: "Los sonidos suaves como el '¡Pssss!' ayudan a que el cerebro del niño anticipe y procese la transición hacia el descanso o la siesta sin resistencia."
  }
];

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

