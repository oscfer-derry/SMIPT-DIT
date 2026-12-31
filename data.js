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
  {
    edad: "1-2a",
    area: "psicomotricidad",
    titulo: "El camino de las estrellas",
    duracion: "10 a 15 min",
    materiales: "Estrellas grandes de cartulina protegidas con papel adhesivo, cinta masking tape, aros grandes y pequeños, y conos.",
    pasos: "Arma un recorrido pegando las estrellas en el suelo y ubicando aros y conos en zigzag. Invita al niño a caminar o gatear pisando las estrellas, entrando y saliendo de los aros y rodeando los conos mientras lo acompañas con frases de ánimo.",
    fortalece: "Control postural, equilibrio dinámico, coordinación del desplazamiento y motricidad gruesa.",
    tip: "Adapta el recorrido según sus posibilidades; si aún no camina con seguridad, permítele hacerlo gateando o de tu mano sin apurar su ritmo."
  },
  {
    edad: "1-2a",
    area: "psicomotricidad",
    titulo: "Jala y descubre el arbolito",
    duracion: "10 min",
    materiales: "Un árbol de Navidad de cartulina y tiras anchas de papel crepé o papel verde.",
    pasos: "Pega tiras de papel sobre el árbol de cartulina y acompaña al niño hasta él (gateando o caminando). Muéstrale una tira y anímalo a jalarla hasta desprenderla; luego regresen y vayan por otra hasta que caigan todas.",
    fortalece: "Agarre, coordinación óculo-manual y control de las manos al alcanzar y jalar.",
    tip: "Cuida que no se lleve el papel a la boca; si le cuesta iniciar el movimiento, ayúdalo suavemente sosteniendo la punta de la tira."
  },
  {
    edad: "1-2a",
    area: "lenguaje",
    titulo: "La bolsa de las frutas misteriosas",
    duracion: "10 min",
    materiales: "Una bolsa negra u opaca pequeña y figuras o imágenes de frutas en cartón (manzana, plátano, zanahoria).",
    pasos: "Guarda las frutas dentro de la bolsa y hazle un nudo. Anima al niño a tocarla preguntando '¿Qué hay ahí?'. Cuando intente meter la mano y no pueda, haz el gesto de abrir y pregunta '¿Quieres que lo ABRA?'. Espera a que te mire, haga un gesto o emita un sonido antes de desatar la bolsa y nombrar la fruta que descubre.",
    fortalece: "Lenguaje funcional, intención comunicativa y aprendizaje de palabras clave para pedir ayuda sin frustración.",
    tip: "Aplica la espera estructurada: no abras la bolsa de inmediato, dale al menos 3 segundos para que sienta la necesidad de comunicarse contigo."
  },
  {
    edad: "1-2a",
    area: "lenguaje",
    titulo: "Delivery para animales",
    duracion: "10 min",
    materiales: "Paletas pequeñas con la cara de un animal (conejo o mono) con una ranura en la boca, y 3 o 4 piezas de 'comida' (zanahorias o plátanos).",
    pasos: "Invita al niño a llevarle la comida al animal. Tras la primera pieza, cubre la boca del animal con tu mano y pregunta '¿El mono quiere MÁS?', modelando la palabra. Espera a que intente decir 'más' o hacer un gesto para quitar la mano y permitirle seguir alimentándolo.",
    fortalece: "Vocabulario de petición ('más' / 'toma'), contacto visual y turnos comunicativos.",
    tip: "Si aún no dice la palabra clara, valida y celebra cualquier sonido, mirada o gesto que use con la intención de pedir más."
  },
  {
    edad: "1-2a",
    area: "socioemocional",
    titulo: "Abrazo de peluches",
    duracion: "10 min",
    materiales: "Una caja decorada, el peluche favorito del niño y música suave.",
    pasos: "Saca el peluche de la caja y abrázalo de forma expresiva diciendo '¡Aaaah, abrazo!' (cruzando los brazos sobre el pecho). Entrégaselo al niño y motívalo a abrazarlo con frases cariñosas ('¡Qué lindo abrazo!', 'Dile: te quiero, oso'). Luego, pon música y al detenerla di '¡abrazo!' para que abrace a su muñeco.",
    fortalece: "Vínculo afectivo, expresión de emociones y asociación de gestos de cariño con palabras.",
    tip: "Acompaña siempre la palabra con un gesto exagerado y una sonrisa; los gestos son el puente natural para que el niño empiece a usar palabras."
  },
  {
    edad: "1-2a",
    area: "socioemocional",
    titulo: "Camino de los gestos",
    duracion: "10 min",
    materiales: "Dos aros o marcas en el suelo para delimitar estaciones.",
    pasos: "Crea un pequeño circuito de dos estaciones. En la primera, pon tu mano frente al niño diciendo '¡Hola! ¡Chócala!' para que responda chocando los cinco. En la segunda, espéralo con los brazos abiertos haciendo el gesto de abrazar y diciendo '¡Dame un abrazo!'. Al lograrlo, celébralo con palabras de afecto.",
    fortalece: "Habilidades sociales de saludo y despedida, seguridad emocional e imitación social.",
    tip: "Practica estos 'mensajes de amor' en las rutinas diarias de casa al llegar, saludar o despedirse para reforzar su confianza."
  },
  {
    edad: "1-2a",
    area: "cognitivo",
    titulo: "Alimenta a la granja",
    duracion: "10 a 15 min",
    materiales: "4 vasos decorados con animales (pollito, vaca, chancho, oveja) con un agujero en la tapa, una caja de zapatos y canchita (popcorn) o pompones grandes.",
    pasos: "Acomoda los 4 vasos dentro de la caja junto a la canchita. Invita al niño a tomar los granos con su mano e introducirlos por los agujeros de los vasos para 'alimentar' a cada animal hasta guardarlos todos.",
    fortalece: "Noción de permanencia del objeto, relación causa-efecto, atención sostenida y pinza digital.",
    tip: "Supervisa en todo momento que no se lleve piezas pequeñas a la boca y deja que explore primero qué vaso prefiere llenar."
  },
  {
    edad: "1-2a",
    area: "cognitivo",
    titulo: "Trasladamos los regalos",
    duracion: "10 a 15 min",
    materiales: "Canastas, imágenes grandes de regalos en cartulina de tres colores (azul, rojo, amarillo) y cinta masking tape.",
    pasos: "Coloca una canasta con regalos en un extremo y otra en el extremo opuesto, marcando caminos paralelos por color. Pídele al niño que elija un regalo, recorra el camino correspondiente y lo deposite dentro de la otra canasta.",
    fortalece: "Clasificación básica por colores, seguimiento de secuencias y orientación espacial.",
    tip: "Si el niño requiere mayor apoyo, acorta la distancia entre las canastas y enfócate primero en un solo color antes de sumar los demás."
  },
  {
    edad: "1-2a",
    area: "autonomia",
    titulo: "El tesoro del agua",
    duracion: "5 a 10 min",
    materiales: "Un táper transparente con cierre sencillo (que el niño no pueda abrir solo) y su tomatodo o botella con agua.",
    pasos: "Guarda el tomatodo dentro del táper cerrado y entrégaselo. Cuando intente sacarlo y no pueda, espera a que busque tu ayuda con la mirada. Modela el signo de 'agua' (dedos a la barbilla) y pregunta '¿Quieres agua?'. Una vez que haga un gesto o sonido, abre el táper y entrégale su botella para que beba solo.",
    fortalece: "Autonomía para expresar necesidades fisiológicas (sed), resolución de pequeños retos cotidianos y comunicación funcional.",
    tip: "No resuelvas el 'obstáculo' antes de que te mire o te lo pida; ese pequeño reto es lo que despierta su iniciativa para pedir ayuda."
  },
  {
    edad: "1-2a",
    area: "autonomia",
    titulo: "El descanso de los 'Globos desinflados'",
    duracion: "5 a 10 min",
    materiales: "Un globo sin inflar y el peluche o juguete de apego del niño.",
    pasos: "Infla el globo y suéltalo haciendo el sonido '¡Pssss!'. Invítalo a jugar a que son globos que se desinflan: al hacer el sonido, guíalo para que se agache lentamente hasta quedar acostado en el suelo o sobre tu regazo. Entrégale su peluche, dale un beso y susurra '¡A dormir! Shhh... silencio'.",
    fortalece: "Autorregulación, comprensión de rutinas de descanso y transiciones suaves de la acción a la calma.",
    tip: "Los sonidos suaves como el '¡Pssss!' ayudan a que el cerebro del niño anticipe y procese la transición hacia el descanso o la siesta sin resistencia."
  },

// --- 3 AÑOS ---
  {
    edad: "3a",
    area: "psicomotricidad",
    titulo: "Sigue las pisadas del camino (3 años)",
    duracion: "10 a 15 min",
    materiales: "Hojas de papel reciclado, plumón, cinta adhesiva (o cojines/toallas dobladas para marcar paradas).",
    pasos: "Dibujen juntos las huellas de sus pies en varias hojas y péguenlas en el suelo armando un caminito en distintas direcciones, intercalando con cojines o círculos hechos con cinta. Invita al niño a recorrer el circuito siguiendo la forma y posición de cada huella, animándolo en cada paso.",
    fortalece: "Coordinación dinámica, equilibrio, orientación espacial y control postural.",
    tip: "Si al inicio le cuesta mantener el equilibrio en las pisadas, acompáñalo de la mano y permítele avanzar a su propio ritmo antes de probar hacerlo más rápido."
  },
  {
    edad: "3a",
    area: "psicomotricidad",
    titulo: "Armemos un erizo con plastilina (3 años)",
    duracion: "15 a 20 min",
    materiales: "Plastilina (o masa casera), fideos spaghetti crudos y ojos movibles (o botones pequeños / bolitas de papel).",
    pasos: "Motiva al niño a amasar y darle forma al cuerpo de un erizo con la plastilina. Luego, pídele que le ponga los ojitos y que vaya insertando los fideos spaghetti uno por uno sobre el lomo para formar las púas del animalito.",
    fortalece: "Motricidad fina, fuerza en los dedos, pinza digital y coordinación ojo-mano.",
    tip: "Puedes sumar un reto extra dejando que el niño parta los fideos spaghetti con sus propios dedos en trozos de distintos tamaños antes de clavarlos."
  },
  {
    edad: "3a",
    area: "lenguaje",
    titulo: "Cuentos a nuestro estilo (3 años)",
    duracion: "10 a 15 min",
    materiales: "Un cuento que tengan en casa, una revista o fotos familiares del celular/álbum.",
    pasos: "Siéntense juntos a mirar las imágenes, pero en lugar de solo leer el texto, invítalo a 'contarte' qué ve y qué cree que va a pasar después. Hazle preguntas abiertas como: '¿Y a dónde crees que va ese perrito?', '¿Cómo se sentirá esta niña?' o '¿Qué le dirías tú?'.",
    fortalece: "Lenguaje expresivo y comprensivo, imaginación, armado de oraciones completas y turnos de conversación.",
    tip: "No corrijas sus palabras si se equivoca al pronunciar o armar la frase; simplemente repítesela de forma correcta y natural dentro de tu respuesta (ej. si dice 'el gatico ta mimido', responde '¡sí, el gatito está dormido!')."
  },
  {
    edad: "3a",
    area: "lenguaje",
    titulo: "Detective de sonidos en casa (3 años)",
    duracion: "5 a 10 min",
    materiales: "Ninguno.",
    pasos: "Siéntense en silencio un minuto con los ojos cerrados y jueguen a escuchar qué suena alrededor: un carro pasando, el agua del caño, la licuadora, un pájaro o los pasos en la sala. Luego ábranlos y nombren juntos qué escucharon, si fue un sonido fuerte o suave, cerca o lejos.",
    fortalece: "Atención auditiva, vocabulario descriptivo y capacidad de escuchar antes de hablar.",
    tip: "Puedes hacerlo también mientras caminan a la tienda o al parque. Ponerle palabras a lo que escuchan en la vida real es una de las formas más fáciles de ampliar su vocabulario sin necesidad de materiales."
  },
  {
    edad: "3a",
    area: "socioemocional",
    titulo: "El termómetro de las emociones con sus juguetes (3 años)",
    duracion: "10 a 15 min",
    materiales: "Dos o tres muñecos/peluches favoritos del niño y hojas con 4 caritas dibujadas (alegre, triste, asustado y enojado).",
    pasos: "Inventen juntos pequeñas escenas cotidianas usando sus juguetes: 'al osito se le cayó su torre y se enojó', 'el muñeco escuchó un ruido fuerte y se asustó', 'perdió su juguete y está triste'. Pausa y pregúntale qué emoción siente el juguete, muéstrale la carita correspondiente y practiquen juntos cómo ayudarlo (darle un abrazo, respirar hondo y soplar despacio).",
    fortalece: "Reconocimiento y expresión de emociones básicas, empatía y estrategias iniciales de autorregulación.",
    tip: "Valida siempre la emoción ('está bien enojarse, pero patear puede lastimar'). Así le enseñas que todas las emociones son válidas y que existen formas seguras de expresarlas."
  },
  {
    edad: "3a",
    area: "socioemocional",
    titulo: "Nuestro escudo de la calma (3 años)",
    duracion: "15 a 20 min",
    materiales: "Una hoja o cartulina con el contorno de un escudo (y una oreja tachada dibujada adentro), témpera, un platito, ropa que se pueda manchar o mandil, y paños húmedos.",
    pasos: "Conversen en casa sobre cómo se sienten las mascotas, los bebés o nosotros mismos cuando hay muchos gritos o ruidos fuertes. Explícale que harán un 'escudo' que representa el acuerdo de hablar suavecito. Luego, invítalo a pintar o repasar el contorno del escudo usando su dedo índice con témpera y péguenlo en un lugar visible de la casa.",
    fortalece: "Empatía hacia los demás, conciencia sobre el cuidado del espacio común y control motriz fino.",
    tip: "Al terminar, celebra su esfuerzo con un 'aplauso suavecito' para reforzar de forma divertida y concreta que cuidar el volumen de la voz nos ayuda a estar tranquilos."
  },
  {
    edad: "3a",
    area: "cognitivo",
    titulo: "La estatua en los círculos (3 años)",
    duracion: "10 a 15 min",
    materiales: "Círculos hechos con cinta en el piso (o cojines/tapers de distintos colores) y música alegre desde el celular.",
    pasos: "Coloca varios círculos o cojines en el suelo y pon música mientras el niño camina o baila alrededor. Cuando pauses la música, dale una indicación divertida: meterse al círculo de un color específico, pisar con un solo pie o con ambos, o abrazarse entre ustedes según un número que digas.",
    fortalece: "Atención sostenida, autocontrol (detenerse al parar la música), reconocimiento de colores, nociones de cantidad y lateralidad.",
    tip: "Empieza con consignas simples (como solo buscar un color) y, cuando ya las domine, ve sumando retos como la cantidad de pies o cuántas personas entran."
  },
  {
    edad: "3a",
    area: "cognitivo",
    titulo: "Collares y cuadros de fideos (3 años)",
    duracion: "15 a 20 min",
    materiales: "Fideos de distintos tipos (codito, canuto grueso o delgado), pabilo o lana, goma/silicona líquida y hojas con dibujos simples (flores, estrellas, soles o animalitos).",
    pasos: "Propón dos retos creativos: pasar los fideos por el pabilo o lana para armar un collar o pulsera, y pegar fideos sobre las hojas dibujadas para rellenar figuras o crearles brazos, piernas y cabello a personajes sencillos.",
    fortalece: "Planificación, razonamiento lógico, percepción visual, seriación y creatividad.",
    tip: "Deja que el niño elija libremente qué figura completar y el orden de los fideos; tomar pequeñas decisiones durante el juego estimula su autonomía y confianza."
  },
  {
    edad: "3a",
    area: "autonomia",
    titulo: "Tortuguitas y conejos (3 años)",
    duracion: "5 a 10 min",
    materiales: "Ninguno (solo tus palmas y un espacio despejado en la sala o patio).",
    pasos: "Explícale que se moverán al ritmo de tus aplausos. Cuando aplaudas lento y suavecito ('pom... pom... pom'), caminarán muy despacio como tortuguitas. Cuando aplaudas fuerte y rápido ('¡pom-pom-pom-pom!'), podrán saltar como conejos cuidando de no chocar con los muebles ni con los demás.",
    fortalece: "Autorregulación corporal, paso de la acción a la calma, respeto por el espacio personal y seguimiento de indicaciones.",
    tip: "Este juego es buenísimo para usar antes de las transiciones difíciles en casa (como pasar del juego a la hora de comer o dormir), terminando siempre con la secuencia lenta y suave."
  },
  {
    edad: "3a",
    area: "autonomia",
    titulo: "Acuerdos y canción para empezar y terminar (3 años)",
    duracion: "5 a 10 min",
    materiales: "Un celular o parlante con una canción alegre para iniciar y otra tranquila para cerrar.",
    pasos: "Antes de empezar a jugar o hacer una actividad en casa, siéntense un minuto a repasar acuerdos sencillos usando gestos: 'orejitas para escuchar', 'manito arriba para hablar' y 'esperamos nuestro turno'. Luego bailen la canción de inicio con estiramientos suaves (saltitos, brazos arriba y abajo) y, al terminar, cierren guardando juntos con la canción de despedida.",
    fortalece: "Comprensión de rutinas de inicio y cierre, seguridad emocional, autorregulación y hábitos de convivencia.",
    tip: "Mantener siempre la misma señal con las manos (como señalar tu oreja o levantar la mano) ayuda a que el niño entienda lo que sigue sin necesidad de levantar la voz ni repetir la orden."
  },
// --- 4 A 5 AÑOS ---
  {
    edad: "4-5a",
    area: "psicomotricidad",
    titulo: "La masa de nuestras emociones (4 a 5 años)",
    duracion: "15 a 20 min",
    materiales: "Harina, sal, un poco de agua, un recipiente, un pedazo de cartón y semillitas o menestras.",
    pasos: "Mezclen juntos la harina y la sal en el recipiente. Luego, agrega agua poco a poco mientras amasan con sus manos: si se sienten enojados, pueden apretar fuerte; si están tranquilos o tristes, amasen despacito. Al final, presionen la masa sobre un cartón y peguen algunas semillitas alrededor, nombrando cosas que los ayudan a sentirse mejor (abrazos, respirar, jugar, escuchar música).",
    fortalece: "Motricidad fina, fuerza en las manos, coordinación bilateral y autorregulación emocional a través del tacto.",
    tip: "No hay una forma correcta de mezclar ni de moldear; acompáñalo poniendo palabras a lo que observas ('veo manos fuertes', 'veo manos suaves') sin corregir su creación."
  },
  {
    edad: "4-5a",
    area: "psicomotricidad",
    titulo: "El molino de la calma (4 a 5 años)",
    duracion: "15 a 20 min",
    materiales: "Una hoja de papel cuadrada, tijera punta roma, un lápiz con borrador o sorbete, y un chinche o alfiler (colocado solo por el adulto).",
    pasos: "Dibuja cuatro líneas desde las esquinas hacia el centro sin llegar a tocarlo. Invita al niño a recortar por las líneas con cuidado y a doblar las puntas hacia el centro para formar un molino. Cuando esté listo y sujeto por ti, practiquen soplar despacio y fuerte para ver cómo gira y sentir cómo su respiración se vuelve más tranquila.",
    fortalece: "Precisión en el recortado, coordinación ojo-mano, control del soplo y regulación de la respiración.",
    tip: "Si al niño aún le cuesta usar la tijera, sostén la hoja mientras él corta o hagan turnos. Luego pueden guardar el molino en un lugar especial de la casa para usarlo cuando necesite calmarse."
  },
  {
    edad: "4-5a",
    area: "lenguaje",
    titulo: "Mi rostro, mis emociones (4 a 5 años)",
    duracion: "15 a 20 min",
    materiales: "Hojas o cartulinas, fotos impresas del niño haciendo distintas caras (o dibujos simples de caritas), colores, crayones o témperas.",
    pasos: "Pega cada foto o carita en el centro de una hoja y jueguen a adivinar qué emoción es (alegría, tristeza, enojo, miedo, sorpresa). Invita al niño a decorar alrededor usando los colores que él relacione con esa emoción y conversen juntos sobre cuándo se ha sentido así últimamente.",
    fortalece: "Vocabulario emocional, expresión verbal de experiencias propias, creatividad y conversación por turnos.",
    tip: "Al terminar, peguen las hojas en la pared como una 'mini galería' para que el niño pueda mostrarlas y contar qué quiso expresar en cada una."
  },
  {
    edad: "4-5a",
    area: "lenguaje",
    titulo: "Detectives de convivencia en el paseo (4 a 5 años)",
    duracion: "15 a 20 min",
    materiales: "Una hoja con 4 dibujos simples (la puerta del parque, un árbol/banca, un perrito y un columpio), un lápiz o stickers de carita feliz y triste.",
    pasos: "Durante un paseo por el parque o la cuadra, jueguen a ser detectives que observan cómo se cuida el lugar. En cada punto, conversen juntos: ¿está limpio o hay basura?, ¿los perritos van con correa?, ¿los niños comparten los juegos sin empujar? Luego, decidan juntos si ponen una carita feliz o triste al lado del dibujo.",
    fortalece: "Lenguaje descriptivo, argumentación sencilla ('por qué creemos eso'), empatía y conciencia del espacio común.",
    tip: "Al volver a casa, repasen la hoja en familia y pregúntale qué regla sencilla propondría él para que el parque esté siempre bonito."
  },
  {
    edad: "4-5a",
    area: "socioemocional",
    titulo: "La respiración del caracol (4 a 5 años)",
    duracion: "10 a 15 min",
    materiales: "Una hoja con un caracol dibujado en espiral y colores o crayones.",
    pasos: "Invita al niño a colorear el caracol y a ponerle un nombre. Luego, enséñale a poner su dedo donde empieza el caparazón: mientras el dedo camina hacia el centro, toman aire por la nariz; al llegar al centro, regresan despacio por el mismo camino botando el aire por la boca. Repitan dos o tres veces y pregúntale cómo se siente su cuerpo.",
    fortalece: "Autorregulación emocional, conciencia de la respiración y estrategias concretas para volver a la calma.",
    tip: "Practica este juego en un momento tranquilo del día antes de que aparezca un enojo o frustración; así le resultará mucho más fácil recordarlo cuando de verdad lo necesite."
  },
  {
    edad: "4-5a",
    area: "socioemocional",
    titulo: "Mural de acuerdos con manos de líder (4 a 5 años)",
    duracion: "15 a 20 min",
    materiales: "Hojas o papelógrafo, crayones o colores y cinta adhesiva.",
    pasos: "Conversen sobre cómo los superhéroes usan sus poderes para cuidar a los demás, y explícale que en casa también tenemos el 'superpoder de ser líderes con nuestras manos' (recoger un papel, compartir un juego, hablar suave). Dibujen o coloreen juntos 3 o 4 reglas de convivencia para el hogar y péguenlas en una pared visible.",
    fortalece: "Sentido de responsabilidad, trabajo en equipo, empatía y construcción de acuerdos familiares.",
    tip: "Dejar que el niño elija y pinte las reglas hace que se sienta parte del acuerdo y esté mucho más dispuesto a cumplirlas sin necesidad de regaños."
  },
  {
    edad: "4-5a",
    area: "cognitivo",
    titulo: "¿Qué se llevó el viento? (4 a 5 años)",
    duracion: "10 min",
    materiales: "De 3 a 5 objetos o juguetes pequeños de casa (ej. carro, muñeca, media, cuchara, pelota) y una manta o toalla.",
    pasos: "Coloca 3 objetos sobre la mesa y nómbrenlos juntos en voz alta. Pídele al niño que cierre los ojos mientras tú dices '¡shhh, que viene el viento!' y escondes uno debajo de la manta o detrás de ti. Al abrir los ojos, deberá recordar y decir cuál es el objeto que falta. Si acierta, repite sumando 4 y luego 5 objetos.",
    fortalece: "Memoria de trabajo, atención sostenida, concentración y vocabulario.",
    tip: "Si le cuesta recordar cuál falta, dale pistas divertidas en lugar de decirle la respuesta ('tiene cuatro ruedas…' o 'sirve para tomar la sopa')."
  },
  {
    edad: "4-5a",
    area: "cognitivo",
    titulo: "Misión de compras con lista visual (4 a 5 años)",
    duracion: "15 a 20 min",
    materiales: "Una hoja con dibujos de 4 o 5 objetos/frutas que haya en casa, otros objetos que NO estén en la lista (para despistar) y una bolsa de tela.",
    pasos: "Esconde los objetos en distintos rincones de la sala o cocina mezclados con otros que no están en la lista. Dale al niño la bolsa y la lista con dibujos: deberá caminar (sin correr), buscar solo los objetos que aparecen en su hoja y marcarlos con un check o sticker al guardarlos. Al final, revisen juntos la bolsa como en la caja registradora.",
    fortalece: "Planificación, atención selectiva, control inhibitorio (no agarrar lo que no está en la lista) y memoria visual.",
    tip: "Para hacerlo más emocionante, puedes darle pistas si le falta alguno ('te falta algo amarillo que se come') y celebrar cuando complete toda la lista."
  },
  {
    edad: "4-5a",
    area: "autonomia",
    titulo: "Mini chefs: armando nuestra pizza paso a paso (4 a 5 años)",
    duracion: "20 min",
    materiales: "Un mandil o polo viejo, plato, cuchara, tortilla (o pan pita/tostada), salsa de tomate, jamón y queso.",
    pasos: "Lávense las manos juntos y preparen la mesa. Explícale que harán una pizza en orden, siguiendo una indicación a la vez: 1) poner la tortilla en el plato, 2) esparcir la salsa en círculos despacio, 3) colocar el jamón, y 4) cubrir con queso. Al final, caliéntenla con tu ayuda, compartan en familia y conversen sobre qué paso les gustó más.",
    fortalece: "Seguimiento de secuencias, control inhibitorio (esperar cada paso antes de avanzar), autonomía en la cocina y hábitos de higiene.",
    tip: "Da una sola consigna por vez y deja que él realice cada paso a su ritmo, aunque la salsa no quede perfecta; eso refuerza su confianza y motricidad."
  },
  {
    edad: "4-5a",
    area: "autonomia",
    titulo: "Cada juguete a su casita (4 a 5 años)",
    duracion: "10 a 15 min",
    materiales: "Juguetes u objetos cotidianos mezclados y 3 o 4 cajas, tápers o canastas (puedes marcarlas por color o tipo).",
    pasos: "Antes de empezar a ordenar el cuarto o la sala, conviértelo en un reto: asigna una 'casita' (caja o canasta) a cada color o tipo de objeto (ej. todos los carros juntos, todos los bloques juntos, o rojo con rojo). Pon una canción alegre y clasifiquen juntos cada objeto en su lugar hasta que todo quede listo.",
    fortalece: "Clasificación lógica, hábitos de orden, organización del espacio y autonomía en las tareas del hogar.",
    tip: "Usar categorías visuales claras (como un dibujo o papel de color pegado fuera de la caja) ayuda a que el niño pueda ordenar solo sin depender de que le indiques dónde va cada cosa."
  },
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
