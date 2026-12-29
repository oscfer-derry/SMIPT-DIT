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
  "0-11m": {
    psicomotricidad: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    lenguaje: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    socioemocional: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    cognitivo: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    autonomia: ["[PENDIENTE: Hito 1]"],
    alertas: ["[PENDIENTE: Señal de alerta para consultar al especialista]"]
  },
  "1-2a": {
    psicomotricidad: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    lenguaje: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    socioemocional: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    cognitivo: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    autonomia: ["[PENDIENTE: Hito 1]"],
    alertas: ["[PENDIENTE: Señal de alerta para consultar al especialista]"]
  },
  "3a": {
    psicomotricidad: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    lenguaje: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    socioemocional: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    cognitivo: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    autonomia: ["[PENDIENTE: Hito 1]"],
    alertas: ["[PENDIENTE: Señal de alerta para consultar al especialista]"]
  },
  "4-5a": {
    psicomotricidad: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    lenguaje: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    socioemocional: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    cognitivo: ["[PENDIENTE: Hito 1]", "[PENDIENTE: Hito 2]"],
    autonomia: ["[PENDIENTE: Hito 1]"],
    alertas: ["[PENDIENTE: Señal de alerta para consultar al especialista]"]
  }
};
