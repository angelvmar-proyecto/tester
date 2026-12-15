// db-learn.js - Aprender Inglés
window.db_learn = window.db_learn || [];

// ============ TEMA 1: VERBOS DIFÍCILES ============
window.db_learn.push(...[
  { id: "verb_01", tema: "verbos", titulo: "Take: no es solo 'tomar'", subtitulo: "Llevar, tomar, tomar prestado",
    explicacion: "En inglés, 'take' tiene MUCHOS significados. El más importante es 'llevar' (transportar algo/alguien de un lugar a otro). Pero también significa 'tomar' cuando se trata de transporte, o 'tomar prestado'.",
    ejemplos: [
      { en: "Take this to the kitchen", es: "Lleva esto a la cocina" },
      { en: "I take the bus every day", es: "Tomo el autobús todos los días" },
      { en: "Can I take a photo?", es: "¿Puedo tomar una foto?" },
      { en: "Take your time", es: "Tómate tu tiempo" },
      { en: "I'll take it", es: "Me lo llevo" }
    ],
    errores: [{ mal: "Toma este regalo a mi madre", bien: "Take this gift to my mother", razon: "'Take' aquí es llevar (de aquí hacia allá), no tomar." }],
    regla: "'Take' = llevar (de aquí hacia allá). 'Tomar' solo cuando es recibir en tus manos o usar transporte.",
    relacionados: [{ palabra: "bring", nota: "traer (de allá hacia aquí)" }, { palabra: "carry", nota: "llevar en brazos o con las manos" }],
    quiz: [
      { q: "¿Qué significa 'Take this to the kitchen'?", opciones: ["Toma esto en la cocina", "Lleva esto a la cocina", "Cocina esto"], correcta: 1, exp: "'Take' = llevar (de aquí hacia allá)" },
      { q: "En 'I take the bus', 'take' significa:", opciones: ["Llevar", "Tomar", "Tener"], correcta: 1, exp: "Para transporte decimos 'take' = tomar" }
    ]
  },
  { id: "verb_02", tema: "verbos", titulo: "Get: el más confuso de todos", subtitulo: "10+ significados según el contexto",
    explicacion: "'Get' es el verbo más versátil del inglés. Significa 'obtener', 'volverse', 'llegar', 'entender', 'recibir', 'comprar'... El contexto decide cuál usar.",
    ejemplos: [
      { en: "I got a new phone", es: "Conseguí un nuevo teléfono" },
      { en: "I got tired", es: "Me cansé" },
      { en: "How do I get to the hotel?", es: "¿Cómo llego al hotel?" },
      { en: "I don't get it", es: "No lo entiendo" },
      { en: "Get your things", es: "Recoge tus cosas" }
    ],
    errores: [{ mal: "Siempre traducir 'get' como 'obtener'", bien: "Analiza el contexto", razon: "'Get' cambia de significado según la oración." }],
    regla: "'Get' + adjetivo = volverse. 'Get to' + lugar = llegar. 'Get' + objeto = obtener.",
    relacionados: [{ palabra: "obtain", nota: "obtener (formal)" }, { palabra: "become", nota: "volverse (formal)" }, { palabra: "arrive", nota: "llegar (formal)" }],
    quiz: [
      { q: "¿Qué significa 'I got tired'?", opciones: ["Conseguí cansado", "Me cansé", "Estoy cansado"], correcta: 1, exp: "'Get' + adjetivo = volverse" },
      { q: "¿Cómo se dice 'llegar al hotel'?", opciones: ["Get the hotel", "Get to the hotel", "Get in the hotel"], correcta: 1, exp: "'Get to' + lugar = llegar" }
    ]
  },
  { id: "verb_03", tema: "verbos", titulo: "Make vs Do: ¿cuál usar?", subtitulo: "El dilema eterno del hispanohablante",
    explicacion: "En español, ambos se traducen como 'hacer'. En inglés, 'make' es para crear/producir algo nuevo; 'do' es para acciones o tareas generales.",
    ejemplos: [
      { en: "I make a cake", es: "Hago un pastel (lo creo)" },
      { en: "I do my homework", es: "Hago mi tarea (la completo)" },
      { en: "She makes coffee", es: "Ella prepara café" },
      { en: "Do your best", es: "Haz lo mejor que puedas" },
      { en: "Make a decision", es: "Toma una decisión" }
    ],
    errores: [{ mal: "I do a cake", bien: "I make a cake", razon: "'Make' es para cosas que creas o produces." }],
    regla: "'Make' = crear/producir (comida, decisiones, dinero). 'Do' = realizar una acción o tarea.",
    relacionados: [{ palabra: "create", nota: "crear (más formal)" }, { palabra: "perform", nota: "realizar (más formal)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I do a cake", "I make a cake", "Both"], correcta: 1, exp: "Para comida usamos 'make'" },
      { q: "¿Qué verbo para 'tarea'?", opciones: ["Make homework", "Do homework", "Both"], correcta: 1, exp: "'Do' para tareas generales" }
    ]
  },
  { id: "verb_04", tema: "verbos", titulo: "Bring vs Take vs Carry", subtitulo: "Los tres son 'llevar/traer', pero con matices",
    explicacion: "El español los traduce igual, pero en inglés tienen direcciones diferentes. 'Bring' = hacia aquí. 'Take' = hacia allá. 'Carry' = en brazos.",
    ejemplos: [
      { en: "Bring me water, please", es: "Tráeme agua, por favor" },
      { en: "Take this to the kitchen", es: "Lleva esto a la cocina" },
      { en: "I'll carry your bag", es: "Yo llevo tu bolsa" }
    ],
    errores: [{ mal: "Take me water please", bien: "Bring me water please", razon: "'Bring' es hacia el hablante." }],
    regla: "Bring = hacia mí. Take = hacia allá. Carry = en mis manos.",
    relacionados: [{ palabra: "deliver", nota: "entregar (a un destino)" }, { palabra: "send", nota: "enviar" }],
    quiz: [
      { q: "Si estás en tu casa y pides agua, ¿qué dices?", opciones: ["Take me water", "Bring me water", "Carry me water"], correcta: 1, exp: "'Bring' = hacia aquí" },
      { q: "Si llevas algo a otro lugar, usas:", opciones: ["Bring", "Take", "Carry"], correcta: 1, exp: "'Take' = hacia allá" }
    ]
  },
  { id: "verb_05", tema: "verbos", titulo: "Look vs See vs Watch", subtitulo: "Mirar, ver y observar",
    explicacion: "'See' = ver (habilidad, sin intención). 'Look' = mirar (dirigir la mirada con intención). 'Watch' = observar (atención sostenida a algo en movimiento).",
    ejemplos: [
      { en: "I can't see anything", es: "No puedo ver nada" },
      { en: "Look at this photo", es: "Mira esta foto" },
      { en: "I'm watching a movie", es: "Estoy viendo una película" }
    ],
    errores: [{ mal: "Look the TV", bien: "Watch the TV", razon: "Para TV/películas usamos 'watch'." }],
    regla: "See = involuntario. Look = intencional y puntual. Watch = intencional y sostenido.",
    relacionados: [{ palabra: "observe", nota: "observar (formal)" }, { palabra: "stare", nota: "mirar fijamente" }],
    quiz: [
      { q: "¿Cómo se dice 'ver la televisión'?", opciones: ["See TV", "Look TV", "Watch TV"], correcta: 2, exp: "Para TV usamos 'watch'" },
      { q: "Si algo pasa por tu lado sin intención, usas:", opciones: ["See", "Look", "Watch"], correcta: 0, exp: "'See' = involuntario" }
    ]
  },
  { id: "verb_06", tema: "verbos", titulo: "Have: tener, haber, comer", subtitulo: "Mucho más que 'tener'",
    explicacion: "'Have' como verbo principal significa 'tener'. Pero también significa 'comer/tomar' (have breakfast) y como auxiliar forma el present perfect.",
    ejemplos: [
      { en: "I have a car", es: "Tengo un auto" },
      { en: "I have breakfast at 8", es: "Desayuno a las 8" },
      { en: "Have a good day!", es: "¡Que tengas un buen día!" },
      { en: "I've never been there", es: "Nunca he estado allí" }
    ],
    errores: [{ mal: "I have 25 years", bien: "I am 25 years old", razon: "En inglés la edad se dice con 'to be'." }],
    regla: "Have = tener. Have + comida = comer/tomar. Have + been = present perfect.",
    relacionados: [{ palabra: "possess", nota: "poseer (formal)" }, { palabra: "own", nota: "ser dueño de" }],
    quiz: [
      { q: "¿Cómo se dice 'tengo 25 años'?", opciones: ["I have 25 years", "I am 25 years old", "I am 25 years"], correcta: 1, exp: "La edad se dice con 'to be'" },
      { q: "'I have breakfast' significa:", opciones: ["Tengo desayuno", "Desayuno", "Hago desayuno"], correcta: 1, exp: "'Have' + comida = comer" }
    ]
  },
  { id: "verb_07", tema: "verbos", titulo: "Run: corre, pero también administra", subtitulo: "El verbo que sirve para todo",
    explicacion: "'Run' significa 'correr', pero también 'administrar' (run a business), 'funcionar' (the car runs), 'fluir' (the water runs).",
    ejemplos: [
      { en: "I run every morning", es: "Corro cada mañana" },
      { en: "She runs a hotel", es: "Ella administra un hotel" },
      { en: "The machine runs well", es: "La máquina funciona bien" },
      { en: "I'm running late", es: "Voy retrasado" }
    ],
    errores: [{ mal: "'He runs a company' = corre una empresa", bien: "= administra una empresa", razon: "El contexto cambia el significado." }],
    regla: "Run = correr (personas), administrar (negocios), funcionar (máquinas).",
    relacionados: [{ palabra: "manage", nota: "administrar (formal)" }, { palabra: "operate", nota: "operar" }],
    quiz: [
      { q: "'She runs a hotel' significa:", opciones: ["Ella corre en un hotel", "Ella administra un hotel", "Ella vive en un hotel"], correcta: 1, exp: "'Run' + negocio = administrar" },
      { q: "'I'm running late' significa:", opciones: ["Estoy corriendo tarde", "Voy retrasado", "Estoy corriendo lentamente"], correcta: 1, exp: "Expresión: 'running late' = retrasado" }
    ]
  },
  { id: "verb_08", tema: "verbos", titulo: "Put: poner, pero también...", subtitulo: "Poner, colocar, meter",
    explicacion: "'Put' se traduce como 'poner', pero también 'meter', 'colocar', 'depositar'. Es una acción física de mover algo de un lugar a otro.",
    ejemplos: [
      { en: "Put the book on the table", es: "Pon el libro en la mesa" },
      { en: "I put sugar in my coffee", es: "Le pongo azúcar a mi café" },
      { en: "Put your shoes on", es: "Ponte los zapatos" },
      { en: "Put it in the trash", es: "Tíralo a la basura" }
    ],
    errores: [{ mal: "Put your clothes", bien: "Put on your clothes", razon: "Para ropa se usa 'put on'." }],
    regla: "Put = colocar algo en un lugar. Put on = ponerse (ropa). Put off = posponer.",
    relacionados: [{ palabra: "place", nota: "colocar (formal)" }, { palabra: "set", nota: "colocar en posición" }],
    quiz: [
      { q: "¿Cómo se dice 'ponte los zapatos'?", opciones: ["Put your shoes", "Put on your shoes", "Put in your shoes"], correcta: 1, exp: "Para ropa = 'put on'" },
      { q: "'Put off' significa:", opciones: ["Poner fuera", "Posponer", "Quitar"], correcta: 1, exp: "Phrasal verb: put off = posponer" }
    ]
  },
  { id: "verb_09", tema: "verbos", titulo: "Leave: dejar, irse, salir", subtitulo: "Tres significados muy diferentes",
    explicacion: "'Leave' tiene tres significados principales según el contexto: dejar (algo en un lugar), irse/salir (de un lugar), y dejar de (hacer algo).",
    ejemplos: [
      { en: "I leave my keys on the table", es: "Dejo mis llaves en la mesa" },
      { en: "I leave work at 5", es: "Salgo del trabajo a las 5" },
      { en: "Don't leave me alone", es: "No me dejes solo" },
      { en: "Leave it! It's fine", es: "¡Déjalo! Está bien" }
    ],
    errores: [{ mal: "I leave to work at 5", bien: "I leave work at 5", razon: "No se usa 'to' después de 'leave' cuando significa salir." }],
    regla: "Leave + objeto = dejar algo. Leave + lugar = salir de un lugar.",
    relacionados: [{ palabra: "abandon", nota: "abandonar" }, { palabra: "depart", nota: "partir (formal)" }],
    quiz: [
      { q: "'I leave work at 5' significa:", opciones: ["Dejo el trabajo a las 5", "Salgo del trabajo a las 5", "Trabajo hasta las 5"], correcta: 1, exp: "'Leave' + lugar = salir" },
      { q: "¿Cómo se dice 'déjalo'?", opciones: ["Leave it", "Left it", "Let it"], correcta: 0, exp: "Imperativo de leave = leave" }
    ]
  },
  { id: "verb_10", tema: "verbos", titulo: "Turn: girar, pero también convertir", subtitulo: "Girar, voltear, convertir",
    explicacion: "'Turn' significa 'girar' (turn left, turn around), pero también 'convertirse en' (turn into) o 'apagar/encender' (turn on/off).",
    ejemplos: [
      { en: "Turn left at the corner", es: "Gira a la izquierda en la esquina" },
      { en: "Turn on the lights", es: "Enciende las luces" },
      { en: "Turn off the TV", es: "Apaga la TV" },
      { en: "He turned 30", es: "Cumplió 30 años" }
    ],
    errores: [{ mal: "Open the lights", bien: "Turn on the lights", razon: "Para luces/aparatos se usa 'turn on/off'." }],
    regla: "Turn = girar. Turn on = encender. Turn off = apagar. Turn into = convertirse en.",
    relacionados: [{ palabra: "rotate", nota: "rotar (formal)" }, { palabra: "switch on", nota: "encender (interruptor)" }],
    quiz: [
      { q: "¿Cómo se dice 'enciende las luces'?", opciones: ["Open the lights", "Turn on the lights", "Put the lights"], correcta: 1, exp: "'Turn on' = encender" },
      { q: "'He turned 30' significa:", opciones: ["Giró 30 veces", "Cumplió 30 años", "Se convirtió en 30"], correcta: 1, exp: "Turn + edad = cumplir años" }
    ]
  }
]);

// ============ TEMA 2: SUFIJOS Y PREFIJOS ============
window.db_learn.push(...[
  { id: "suf_01", tema: "sufijos", titulo: "-less: sin", subtitulo: "El sufijo que significa 'sin' o 'falta de'",
    explicacion: "El sufijo '-less' significa 'sin' o 'falta de'. Se añade a sustantivos para crear adjetivos que describen la ausencia de algo. Es muy productivo: puedes crear palabras nuevas.",
    ejemplos: [
      { en: "hopeless", es: "sin esperanza (hope = esperanza)" },
      { en: "careless", es: "descuidado (care = cuidado)" },
      { en: "homeless", es: "sin hogar (home = hogar)" },
      { en: "useless", es: "inútil (use = uso)" },
      { en: "endless", es: "sin fin (end = final)" }
    ],
    errores: [{ mal: "Careless = sin cuidado = cuidado sin", bien: "Careless = descuidado", razon: "El sufijo '-less' se traduce por 'sin' pero el adjetivo se traduce con el prefijo 'des-' o 'in-' en español." }],
    regla: "Sustantivo + -less = adjetivo que significa 'sin ese sustantivo'. Ejemplo: hope (esperanza) + less = hopeless (sin esperanza).",
    relacionados: [{ palabra: "-ful", nota: "sufijo opuesto: 'con' (careful = cuidadoso)" }],
    quiz: [
      { q: "¿Qué significa 'hopeless'?", opciones: ["Con esperanza", "Sin esperanza", "Esperanzador"], correcta: 1, exp: "-less = sin" },
      { q: "¿Qué significa 'homeless'?", opciones: ["Con casa", "Sin hogar", "Casa grande"], correcta: 1, exp: "-less = sin" }
    ]
  },
  { id: "suf_02", tema: "sufijos", titulo: "-ful: con", subtitulo: "El sufijo opuesto a -less",
    explicacion: "El sufijo '-ful' significa 'con' o 'lleno de'. Se añade a sustantivos para crear adjetivos que describen la presencia de algo. Es el opuesto natural de '-less'.",
    ejemplos: [
      { en: "hopeful", es: "esperanzado (con esperanza)" },
      { en: "careful", es: "cuidadoso (con cuidado)" },
      { en: "beautiful", es: "hermoso (con belleza)" },
      { en: "useful", es: "útil (con uso)" },
      { en: "peaceful", es: "pacífico (con paz)" }
    ],
    errores: [{ mal: "Careful = lleno de cuidado", bien: "Careful = cuidadoso", razon: "'-ful' se traduce mejor como 'con' o 'que tiene'." }],
    regla: "Sustantivo + -ful = adjetivo que significa 'con ese sustantivo'. Es el opuesto de '-less'.",
    relacionados: [{ palabra: "-less", nota: "sufijo opuesto: 'sin'" }],
    quiz: [
      { q: "¿Qué significa 'careful'?", opciones: ["Descuidado", "Cuidadoso", "Sin cuidado"], correcta: 1, exp: "-ful = con" },
      { q: "¿Cuál es el opuesto de 'hopeful'?", opciones: ["Hopeless", "Hoper", "Hopingly"], correcta: 0, exp: "-less es el opuesto de -ful" }
    ]
  },
  { id: "suf_03", tema: "sufijos", titulo: "-tion / -sion: acción o resultado", subtitulo: "El sufijo que convierte verbos en sustantivos",
    explicacion: "Los sufijos '-tion' y '-sion' convierten verbos en sustantivos que describen la acción o el resultado. Es el equivalente a las terminaciones españolas '-ción' y '-sión'.",
    ejemplos: [
      { en: "creation", es: "creación (create → creation)" },
      { en: "decision", es: "decisión (decide → decision)" },
      { en: "information", es: "información (inform → information)" },
      { en: "education", es: "educación (educate → education)" },
      { en: "confusion", es: "confusión (confuse → confusion)" }
    ],
    errores: [{ mal: "I have a decide", bien: "I have a decision", razon: "El verbo es 'decide' (decidir), el sustantivo es 'decision' (decisión)." }],
    regla: "Verbo + -tion/-sion = sustantivo de acción. En español coincide con '-ción'/'-sión'.",
    relacionados: [{ palabra: "-ment", nota: "otro sufijo para acción (movement = movimiento)" }],
    quiz: [
      { q: "¿Cómo se dice 'decisión'?", opciones: ["Decide", "Decision", "Deciding"], correcta: 1, exp: "Verbo: decide / Sustantivo: decision" },
      { q: "¿Cuál es el sustantivo de 'inform'?", opciones: ["Inform", "Information", "Informer"], correcta: 1, exp: "Inform → Information" }
    ]
  },
  { id: "suf_04", tema: "sufijos", titulo: "-er / -or: quien hace", subtitulo: "El sufijo de las profesiones y agentes",
    explicacion: "Los sufijos '-er' y '-or' convierten verbos en sustantivos que describen a la persona o cosa que realiza la acción. Es equivalente al español '-ero/-dor' o '-or'.",
    ejemplos: [
      { en: "teacher", es: "maestro (teach = enseñar)" },
      { en: "driver", es: "conductor (drive = conducir)" },
      { en: "actor", es: "actor (act = actuar)" },
      { en: "waiter", es: "mesero (wait = atender)" },
      { en: "worker", es: "trabajador (work = trabajar)" }
    ],
    errores: [{ mal: "Teacher = el que teach", bien: "Teacher = maestro", razon: "Sufijo -er/-or indica a quien realiza la acción." }],
    regla: "Verbo + -er/-or = sustantivo que indica a quien hace la acción. Equivale a '-ero/-dor/-or' en español.",
    relacionados: [{ palabra: "-ist", nota: "para profesiones o corrientes (artist, pianist)" }],
    quiz: [
      { q: "¿Cómo se dice 'conductor' (persona)?", opciones: ["Drive", "Driver", "Driving"], correcta: 1, exp: "Drive + -r = Driver" },
      { q: "¿Cuál es 'el que enseña'?", opciones: ["Teach", "Teacher", "Teaching"], correcta: 1, exp: "Teach + -er = Teacher" }
    ]
  },
  { id: "suf_05", tema: "sufijos", titulo: "-able / -ible: que se puede", subtitulo: "Adjetivos de posibilidad",
    explicacion: "Los sufijos '-able' y '-ible' significan 'que se puede' o 'digno de'. Se añaden a verbos para crear adjetivos que indican posibilidad.",
    ejemplos: [
      { en: "readable", es: "legible (que se puede leer)" },
      { en: "visible", es: "visible (que se puede ver)" },
      { en: "comfortable", es: "cómodo (que da confort)" },
      { en: "washable", es: "lavable (que se puede lavar)" },
      { en: "edible", es: "comestible (que se puede comer)" }
    ],
    errores: [{ mal: "Readable = leíble", bien: "Readable = legible", razon: "Sufijo -able/-ible se traduce como '-ble' en español." }],
    regla: "Verbo + -able/-ible = adjetivo que significa 'que se puede [verbo]'. En español: -able/-ible.",
    relacionados: [{ palabra: "un-", nota: "prefijo negativo: unreadable = ilegible" }],
    quiz: [
      { q: "¿Qué significa 'washable'?", opciones: ["Que se puede lavar", "Que lava", "Sin lavar"], correcta: 0, exp: "-able = que se puede" },
      { q: "¿Cuál es 'comestible'?", opciones: ["Eatable", "Edible", "Eating"], correcta: 1, exp: "Eat + -ible = edible" }
    ]
  },
  { id: "suf_06", tema: "sufijos", titulo: "-ly: el sufijo de los adverbios", subtitulo: "Cómo convertir adjetivos en adverbios",
    explicacion: "El sufijo '-ly' convierte adjetivos en adverbios de modo. Es equivalente al español '-mente'. Muy importante: es el sufijo más usado en inglés.",
    ejemplos: [
      { en: "quickly", es: "rápidamente (quick = rápido)" },
      { en: "slowly", es: "lentamente (slow = lento)" },
      { en: "carefully", es: "cuidadosamente (careful = cuidadoso)" },
      { en: "happily", es: "felizmente (happy = feliz)" },
      { en: "easily", es: "fácilmente (easy = fácil)" }
    ],
    errores: [{ mal: "He runs quick", bien: "He runs quickly", razon: "El adverbio necesita '-ly'. 'Quick' es adjetivo, 'quickly' es adverbio." }],
    regla: "Adjetivo + -ly = adverbio de modo. Equivale a '-mente' en español. OJO: 'good' (bueno) → 'well' (bien), no 'goodly'.",
    relacionados: [{ palabra: "well", nota: "adverbio irregular de 'good'" }],
    quiz: [
      { q: "¿Cómo se dice 'lentamente'?", opciones: ["Slow", "Slowly", "Slowness"], correcta: 1, exp: "Slow + -ly = slowly" },
      { q: "¿Cuál es el adverbio de 'good'?", opciones: ["Goodly", "Well", "Good"], correcta: 1, exp: "Good → well (irregular)" }
    ]
  },
  { id: "suf_07", tema: "sufijos", titulo: "Prefijos negativos: un-, in-, im-, dis-", subtitulo: "Cómo negar una palabra",
    explicacion: "Los prefijos negativos se añaden al inicio de una palabra para convertirla en su opuesto. Los más comunes son 'un-', 'in-', 'im-', 'dis-' y 'non-'. El más productivo y fácil de usar es 'un-'.",
    ejemplos: [
      { en: "unhappy", es: "infeliz (happy = feliz)" },
      { en: "impossible", es: "imposible (possible = posible)" },
      { en: "incorrect", es: "incorrecto (correct = correcto)" },
      { en: "disagree", es: "no estar de acuerdo (agree = estar de acuerdo)" },
      { en: "non-smoker", es: "no fumador (smoker = fumador)" }
    ],
    errores: [{ mal: "Inhappy", bien: "Unhappy", razon: "El prefijo depende de la palabra base. 'Un-' es el más seguro por defecto." }],
    regla: "Prefijos negativos: un-, in-, im-, dis-, non-. Regla práctica: 'un-' es el más común; 'im-' se usa antes de 'm', 'p' y 'b'.",
    relacionados: [{ palabra: "un-", nota: "el prefijo negativo más común y productivo" }],
    quiz: [
      { q: "¿Cómo se dice 'infeliz'?", opciones: ["Inhappy", "Unhappy", "Dishappy"], correcta: 1, exp: "Happy → unhappy" },
      { q: "¿Cuál es 'imposible'?", opciones: ["Unpossible", "Impossible", "Dispossible"], correcta: 1, exp: "Before 'p', use 'im-'" }
    ]
  }
]);

// ============ TEMA 3: FALSOS AMIGOS ============
window.db_learn.push(...[
  { id: "fa_01", tema: "falsos_amigos", titulo: "Actually: NO es 'actualmente'", subtitulo: "Significa 'en realidad'",
    explicacion: "'Actually' NO significa 'actualmente'. Significa 'en realidad', 'de hecho'. Es uno de los falsos amigos más comunes.",
    ejemplos: [
      { en: "Actually, I don't like coffee", es: "En realidad, no me gusta el café" },
      { en: "She's actually very smart", es: "De hecho, ella es muy inteligente" },
      { en: "Are you actually going to do that?", es: "¿De verdad vas a hacer eso?" }
    ],
    errores: [{ mal: "Actually = actualmente", bien: "Actually = en realidad", razon: "Para 'actualmente' se dice 'currently' o 'nowadays'." }],
    regla: "'Actually' = en realidad / de hecho. 'Currently' = actualmente (hoy en día).",
    relacionados: [{ palabra: "currently", nota: "actualmente (correcto)" }, { palabra: "nowadays", nota: "hoy en día" }],
    quiz: [
      { q: "¿Qué significa 'actually'?", opciones: ["Actualmente", "En realidad", "Actual"], correcta: 1, exp: "Actually = en realidad" },
      { q: "¿Cómo se dice 'actualmente'?", opciones: ["Actually", "Currently", "Actual"], correcta: 1, exp: "Currently = actualmente" }
    ]
  },
  { id: "fa_02", tema: "falsos_amigos", titulo: "Embarrassed: NO es 'embarazada'", subtitulo: "Significa 'avergonzado'",
    explicacion: "'Embarrassed' significa 'avergonzado'. 'Embarazada' en inglés es 'pregnant'. Es un falso amigo clásico que puede causar situaciones muy cómicas.",
    ejemplos: [
      { en: "I'm so embarrassed", es: "Estoy muy avergonzado" },
      { en: "She's pregnant", es: "Ella está embarazada" },
      { en: "That was embarrassing", es: "Eso fue vergonzoso" }
    ],
    errores: [{ mal: "She's embarrassed = Está embarazada", bien: "She's pregnant = Está embarazada", razon: "Embarrassed = avergonzada. Pregnant = embarazada." }],
    regla: "'Embarrassed' = avergonzado. 'Pregnant' = embarazada. No confundir.",
    relacionados: [{ palabra: "pregnant", nota: "embarazada (correcto)" }, { palabra: "ashamed", nota: "avergonzado (más intenso)" }],
    quiz: [
      { q: "¿Qué significa 'embarrassed'?", opciones: ["Embarazada", "Avergonzada", "Embarazoso"], correcta: 1, exp: "Embarrassed = avergonzada" },
      { q: "¿Cómo se dice 'embarazada'?", opciones: ["Embarrassed", "Pregnant", "Embarrassing"], correcta: 1, exp: "Pregnant = embarazada" }
    ]
  },
  { id: "fa_03", tema: "falsos_amigos", titulo: "Realize: NO es 'realizar'", subtitulo: "Significa 'darse cuenta'",
    explicacion: "'Realize' significa 'darse cuenta' de algo. Para 'realizar' (hacer) se usa 'carry out' o 'perform'.",
    ejemplos: [
      { en: "I didn't realize", es: "No me di cuenta" },
      { en: "I realized my mistake", es: "Me di cuenta de mi error" },
      { en: "We need to carry out the plan", es: "Necesitamos realizar el plan" }
    ],
    errores: [{ mal: "Realize a project = realizar un proyecto", bien: "Carry out a project = realizar un proyecto", razon: "Realize = darse cuenta. Carry out = realizar." }],
    regla: "'Realize' = darse cuenta. 'Carry out' o 'perform' = realizar.",
    relacionados: [{ palabra: "carry out", nota: "realizar (llevar a cabo)" }, { palabra: "perform", nota: "realizar (ejecutar)" }],
    quiz: [
      { q: "¿Qué significa 'I realized'?", opciones: ["Yo realicé", "Me di cuenta", "Yo imaginé"], correcta: 1, exp: "Realize = darse cuenta" },
      { q: "¿Cómo se dice 'realizar un proyecto'?", opciones: ["Realize a project", "Carry out a project", "Realize out a project"], correcta: 1, exp: "Carry out = realizar" }
    ]
  },
  { id: "fa_04", tema: "falsos_amigos", titulo: "Attend: NO es 'atender'", subtitulo: "Significa 'asistir'",
    explicacion: "'Attend' significa 'asistir' (ir a un evento). 'Atender' en inglés es 'assist', 'serve' o 'help', según el contexto.",
    ejemplos: [
      { en: "I'll attend the meeting", es: "Asistiré a la reunión" },
      { en: "Can you help me?", es: "¿Puedes atenderme?" },
      { en: "The waiter served us", es: "El mesero nos atendió" }
    ],
    errores: [{ mal: "Attend the customer = atender al cliente", bien: "Serve the customer = atender al cliente", razon: "Attend = asistir. Serve = atender." }],
    regla: "'Attend' = asistir (ir a un evento). 'Serve' o 'assist' = atender.",
    relacionados: [{ palabra: "serve", nota: "atender (en servicio)" }, { palabra: "assist", nota: "atender/asistir" }],
    quiz: [
      { q: "¿Qué significa 'attend a meeting'?", opciones: ["Atender una reunión", "Asistir a una reunión", "Dirigir una reunión"], correcta: 1, exp: "Attend = asistir" },
      { q: "¿Cómo se dice 'atender al cliente'?", opciones: ["Attend the customer", "Serve the customer", "Realize the customer"], correcta: 1, exp: "Serve = atender" }
    ]
  },
  { id: "fa_05", tema: "falsos_amigos", titulo: "Career: NO es 'carrera' (universitaria)", subtitulo: "Significa 'carrera profesional'",
    explicacion: "'Career' significa 'carrera profesional' (la trayectoria laboral). Para 'carrera universitaria' se usa 'degree' o 'major'.",
    ejemplos: [
      { en: "She has a great career", es: "Ella tiene una gran carrera profesional" },
      { en: "What's your major?", es: "¿Cuál es tu carrera universitaria?" },
      { en: "I have a degree in law", es: "Tengo una carrera en derecho" }
    ],
    errores: [{ mal: "I study a career in medicine", bien: "I'm studying a degree in medicine", razon: "Para 'carrera universitaria' se usa 'degree' o 'major'." }],
    regla: "'Career' = trayectoria profesional. 'Degree' o 'major' = carrera universitaria.",
    relacionados: [{ palabra: "degree", nota: "título universitario" }, { palabra: "major", nota: "carrera universitaria (EE.UU.)" }],
    quiz: [
      { q: "¿Qué significa 'career'?", opciones: ["Carrera universitaria", "Carrera profesional", "Carrera de autos"], correcta: 1, exp: "Career = trayectoria profesional" },
      { q: "¿Cómo se dice 'carrera universitaria'?", opciones: ["Career", "Degree", "Carrier"], correcta: 1, exp: "Degree = título universitario" }
    ]
  },
  { id: "fa_06", tema: "falsos_amigos", titulo: "Library: NO es 'librería'", subtitulo: "Significa 'biblioteca'",
    explicacion: "'Library' significa 'biblioteca'. 'Librería' (tienda de libros) en inglés es 'bookstore' o 'bookshop'.",
    ejemplos: [
      { en: "I'm going to the library", es: "Voy a la biblioteca" },
      { en: "I bought this at a bookstore", es: "Compré esto en una librería" },
      { en: "The library is open until 8 PM", es: "La biblioteca está abierta hasta las 8" }
    ],
    errores: [{ mal: "I buy books at the library", bien: "I buy books at the bookstore", razon: "Library = biblioteca. Bookstore = librería." }],
    regla: "'Library' = biblioteca. 'Bookstore' = librería (tienda de libros).",
    relacionados: [{ palabra: "bookstore", nota: "librería" }, { palabra: "bookshop", nota: "librería (UK)" }],
    quiz: [
      { q: "¿Qué significa 'library'?", opciones: ["Librería", "Biblioteca", "Libro"], correcta: 1, exp: "Library = biblioteca" },
      { q: "¿Cómo se dice 'librería'?", opciones: ["Library", "Bookstore", "Librery"], correcta: 1, exp: "Bookstore = librería" }
    ]
  },
  { id: "fa_07", tema: "falsos_amigos", titulo: "Support: NO es 'soportar' (aguantar)", subtitulo: "Significa 'apoyar'",
    explicacion: "'Support' significa 'apoyar' (dar soporte, respaldar). Para 'soportar' (aguantar algo molesto) se usa 'stand', 'bear' o 'tolerate'.",
    ejemplos: [
      { en: "I support your decision", es: "Apoyo tu decisión" },
      { en: "I can't stand this noise", es: "No puedo soportar este ruido" },
      { en: "She can't bear the pain", es: "Ella no puede soportar el dolor" }
    ],
    errores: [{ mal: "I can't support this noise", bien: "I can't stand this noise", razon: "Support = apoyar. Stand/bear = soportar (aguantar)." }],
    regla: "'Support' = apoyar. 'Stand' / 'bear' / 'tolerate' = soportar (aguantar).",
    relacionados: [{ palabra: "stand", nota: "soportar (aguantar)" }, { palabra: "tolerate", nota: "tolerar" }],
    quiz: [
      { q: "¿Qué significa 'I support you'?", opciones: ["Te soporto (aguanto)", "Te apoyo", "Te aguanto"], correcta: 1, exp: "Support = apoyar" },
      { q: "¿Cómo se dice 'no puedo soportar esto'?", opciones: ["I can't support this", "I can't stand this", "I can't help this"], correcta: 1, exp: "Stand = soportar" }
    ]
  }
]);

// ============ TEMA 4: PREPOSICIONES ============
window.db_learn.push(...[
  { id: "prep_01", tema: "preposiciones", titulo: "In / On / At (tiempo)", subtitulo: "El infierno de los hispanohablantes",
    explicacion: "Las tres significan 'en' en español, pero se usan en contextos diferentes según el tiempo. Regla mnemotécnica: IN = periodos largos (meses, años, siglos), ON = días, AT = horas exactas.",
    ejemplos: [
      { en: "In the morning", es: "En la mañana" },
      { en: "On Monday", es: "El lunes" },
      { en: "At 3 PM", es: "A las 3 PM" },
      { en: "In 2024", es: "En 2024" },
      { en: "On Christmas Day", es: "El día de Navidad" }
    ],
    errores: [{ mal: "In Monday", bien: "On Monday", razon: "Los días de la semana usan 'on'. Para meses/años se usa 'in'." }],
    regla: "IN = meses, años, siglos, estaciones, partes del día (in the morning). ON = días de la semana, fechas, feriados. AT = horas exactas, mediodía, medianoche.",
    relacionados: [{ palabra: "at night", nota: "excepción: decimos 'at night', no 'in the night'" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["In Monday", "On Monday", "At Monday"], correcta: 1, exp: "Los días usan 'on'" },
      { q: "¿Cómo se dice 'a las 5 PM'?", opciones: ["In 5 PM", "On 5 PM", "At 5 PM"], correcta: 2, exp: "Las horas usan 'at'" },
      { q: "¿Cómo se dice 'en 2025'?", opciones: ["On 2025", "In 2025", "At 2025"], correcta: 1, exp: "Los años usan 'in'" }
    ]
  },
  { id: "prep_02", tema: "preposiciones", titulo: "In / On / At (lugar)", subtitulo: "La misma regla, ahora en espacio",
    explicacion: "En espacio funcionan diferente: IN = dentro de (espacio cerrado), ON = sobre (superficie), AT = en un punto específico.",
    ejemplos: [
      { en: "In the room", es: "En la habitación (dentro)" },
      { en: "On the table", es: "En la mesa (sobre)" },
      { en: "At the door", es: "En la puerta (punto exacto)" },
      { en: "In Cancún", es: "En Cancún (ciudad/dentro)" },
      { en: "At the airport", es: "En el aeropuerto (punto)" }
    ],
    errores: [{ mal: "In the table", bien: "On the table", razon: "Sobre una superficie usamos 'on', no 'in'." }],
    regla: "IN = dentro (in the box, in Cancún). ON = sobre superficie (on the table, on the wall). AT = punto específico (at the door, at the airport).",
    relacionados: [{ palabra: "inside", nota: "dentro de (más enfático que 'in')" }],
    quiz: [
      { q: "¿Cómo se dice 'sobre la mesa'?", opciones: ["In the table", "On the table", "At the table"], correcta: 1, exp: "Sobre superficie = on" },
      { q: "¿Cómo se dice 'en el aeropuerto'?", opciones: ["In the airport", "On the airport", "At the airport"], correcta: 2, exp: "Punto específico = at" },
      { q: "¿Cómo se dice 'en la habitación'?", opciones: ["In the room", "On the room", "At the room"], correcta: 0, exp: "Dentro de espacio = in" }
    ]
  },
  { id: "prep_03", tema: "preposiciones", titulo: "For / During / Since", subtitulo: "Duración vs momento",
    explicacion: "'For' = duración (periodo de tiempo). 'During' = durante (en el transcurso de). 'Since' = desde (punto de inicio hasta ahora, con present perfect).",
    ejemplos: [
      { en: "I worked there for 5 years", es: "Trabajé allí por 5 años" },
      { en: "During the meeting", es: "Durante la reunión" },
      { en: "I've lived here since 2020", es: "He vivido aquí desde 2020" },
      { en: "For three hours", es: "Por tres horas" },
      { en: "During the night", es: "Durante la noche" }
    ],
    errores: [{ mal: "I've lived here for 2020", bien: "I've lived here since 2020", razon: "'Since' marca el punto de inicio. 'For' marca la duración." }],
    regla: "FOR = duración (for 5 years). DURING = durante (during the meeting). SINCE = desde un punto en el tiempo (since 2020).",
    relacionados: [{ palabra: "while", nota: "mientras (durante el tiempo que)" }],
    quiz: [
      { q: "¿Cuál usarías para '5 años'?", opciones: ["During", "Since", "For"], correcta: 2, exp: "Duración = for" },
      { q: "¿Cuál para 'desde 2020'?", opciones: ["For", "Since", "During"], correcta: 1, exp: "Punto de inicio = since" },
      { q: "¿Cuál para 'durante la reunión'?", opciones: ["For", "Since", "During"], correcta: 2, exp: "Durante = during" }
    ]
  },
  { id: "prep_04", tema: "preposiciones", titulo: "By / Until / Before", subtitulo: "Límites de tiempo",
    explicacion: "'By' = para cuando (límite, no más tarde de). 'Until' = hasta (continuo). 'Before' = antes de (sin límite exacto).",
    ejemplos: [
      { en: "I'll finish it by 5 PM", es: "Lo terminaré para las 5 PM (no más tarde)" },
      { en: "I'll wait until 5 PM", es: "Esperaré hasta las 5 PM (continuo)" },
      { en: "Before the meeting", es: "Antes de la reunión" },
      { en: "By tomorrow", es: "Para mañana" },
      { en: "Until next week", es: "Hasta la próxima semana" }
    ],
    errores: [{ mal: "I'll finish it until 5 PM", bien: "I'll finish it by 5 PM", razon: "'Until' es continuo (esperar hasta), 'by' es el límite de finalización." }],
    regla: "BY = límite final (no más tarde de). UNTIL = hasta (continuo). BEFORE = antes de.",
    relacionados: [{ palabra: "by the time", nota: "para cuando" }],
    quiz: [
      { q: "¿Cuál usarías para 'terminar para las 5'?", opciones: ["Until", "By", "Before"], correcta: 1, exp: "Límite = by" },
      { q: "¿Cuál para 'esperar hasta las 5'?", opciones: ["By", "Until", "Before"], correcta: 1, exp: "Continuo = until" },
      { q: "¿Cuál para 'antes de la reunión'?", opciones: ["Until", "By", "Before"], correcta: 2, exp: "Antes = before" }
    ]
  },
  { id: "prep_05", tema: "preposiciones", titulo: "To / Into / Onto", subtitulo: "Movimiento y dirección",
    explicacion: "'To' = dirección hacia un lugar (destino). 'Into' = entrar en (movimiento hacia dentro). 'Onto' = subir a una superficie (movimiento hacia arriba).",
    ejemplos: [
      { en: "I'm going to Cancún", es: "Voy a Cancún" },
      { en: "I walked into the room", es: "Entré en la habitación" },
      { en: "I jumped onto the table", es: "Salté sobre la mesa" },
      { en: "Welcome to Mexico", es: "Bienvenido a México" },
      { en: "He got into the car", es: "Se subió al auto" }
    ],
    errores: [{ mal: "I'm going in Cancún", bien: "I'm going to Cancún", razon: "Para destino usamos 'to'. 'In' indica ubicación, no movimiento." }],
    regla: "TO = dirección/destino (to Cancún). INTO = entrar (into the room). ONTO = subir a superficie (onto the table).",
    relacionados: [{ palabra: "from", nota: "desde (opuesto de to)" }],
    quiz: [
      { q: "¿Cómo se dice 'voy a Cancún'?", opciones: ["I go to Cancún", "I go in Cancún", "I go into Cancún"], correcta: 0, exp: "Destino = to" },
      { q: "¿Cómo se dice 'entrar en la habitación'?", opciones: ["Go to the room", "Go into the room", "Go onto the room"], correcta: 1, exp: "Entrar = into" },
      { q: "¿Cómo se dice 'subir al auto'?", opciones: ["Get to the car", "Get into the car", "Get onto the car"], correcta: 1, exp: "Subir a un vehículo = get into" }
    ]
  }
]);

// ============ TEMA 5: PHRASAL VERBS ============
window.db_learn.push(...[
  { id: "phrasal_01", tema: "phrasal_verbs", titulo: "Get up: levantarse", subtitulo: "El phrasal verb más básico",
    explicacion: "'Get up' significa 'levantarse' (de la cama, de una silla). Es uno de los phrasal verbs más usados en el inglés cotidiano.",
    ejemplos: [
      { en: "I get up at 7 AM", es: "Me levanto a las 7 AM" },
      { en: "Get up! We're late", es: "¡Levántate! Estamos tarde" },
      { en: "I don't want to get up early", es: "No quiero levantarme temprano" }
    ],
    errores: [{ mal: "Get up = subir", bien: "Get up = levantarse", razon: "'Get up' es levantarse (de la cama). 'Go up' es subir." }],
    regla: "Get up = levantarse (de la cama/silla). Es el phrasal verb de la rutina diaria.",
    relacionados: [{ palabra: "wake up", nota: "despertarse (abrir los ojos)" }, { palabra: "stand up", nota: "ponerse de pie" }],
    quiz: [
      { q: "¿Qué significa 'I get up at 7'?", opciones: ["Subo a las 7", "Me levanto a las 7", "Llego a las 7"], correcta: 1, exp: "Get up = levantarse" },
      { q: "¿Cuál es la diferencia entre 'wake up' y 'get up'?", opciones: ["Son iguales", "Wake up = despertarse, get up = levantarse", "Wake up = levantarse, get up = despertarse"], correcta: 1, exp: "Wake up = despertarse (ojos abiertos), get up = salir de la cama" }
    ]
  },
  { id: "phrasal_02", tema: "phrasal_verbs", titulo: "Take off: quitarse / despegar", subtitulo: "Tres significados diferentes",
    explicacion: "'Take off' tiene tres significados muy diferentes según el contexto: quitarse la ropa, despegar un avión, o tener éxito.",
    ejemplos: [
      { en: "Take off your shoes", es: "Quítate los zapatos" },
      { en: "The plane took off at 5 PM", es: "El avión despegó a las 5 PM" },
      { en: "Her business really took off", es: "Su negocio realmente despegó (tuvo éxito)" }
    ],
    errores: [{ mal: "Take off = solo quitar", bien: "También despegar / tener éxito", razon: "El contexto decide el significado." }],
    regla: "Take off = quitarse ropa / despegar avión / tener éxito. El contexto decide.",
    relacionados: [{ palabra: "put on", nota: "opuesto: ponerse ropa" }, { palabra: "land", nota: "opuesto: aterrizar (avión)" }],
    quiz: [
      { q: "¿Qué significa 'The plane took off'?", opciones: ["El avión se quitó", "El avión despegó", "El avión aterrizó"], correcta: 1, exp: "Take off = despegar" },
      { q: "¿Qué significa 'Take off your shoes'?", opciones: ["Quítate los zapatos", "Ponte los zapatos", "Limpia los zapatos"], correcta: 0, exp: "Take off = quitarse" }
    ]
  },
  { id: "phrasal_03", tema: "phrasal_verbs", titulo: "Look for: buscar", subtitulo: "El phrasal verb de búsqueda",
    explicacion: "'Look for' significa 'buscar' (tratar de encontrar algo). No confundir con 'look at' (mirar) o 'look after' (cuidar).",
    ejemplos: [
      { en: "I'm looking for my keys", es: "Estoy buscando mis llaves" },
      { en: "What are you looking for?", es: "¿Qué estás buscando?" },
      { en: "Look at this photo", es: "Mira esta foto" },
      { en: "I look after my sister", es: "Cuido a mi hermana" }
    ],
    errores: [{ mal: "Search for my keys", bien: "Look for my keys", razon: "En inglés cotidiano se usa 'look for'. 'Search' es más formal." }],
    regla: "Look for = buscar. Look at = mirar. Look after = cuidar. Look forward to = esperar con ganas.",
    relacionados: [{ palabra: "find", nota: "encontrar (resultado)" }, { palabra: "search", nota: "buscar (más formal)" }],
    quiz: [
      { q: "¿Qué significa 'I'm looking for a hotel'?", opciones: ["Estoy mirando un hotel", "Estoy buscando un hotel", "Estoy cuidando un hotel"], correcta: 1, exp: "Look for = buscar" },
      { q: "¿Cuál es 'mirar'?", opciones: ["Look for", "Look at", "Look after"], correcta: 1, exp: "Look at = mirar" }
    ]
  },
  { id: "phrasal_04", tema: "phrasal_verbs", titulo: "Give up: rendirse / dejar", subtitulo: "Rendirse o abandonar un hábito",
    explicacion: "'Give up' significa 'rendirse' (dejar de intentar) o 'dejar' (abandonar un hábito, como fumar).",
    ejemplos: [
      { en: "Don't give up!", es: "¡No te rindas!" },
      { en: "I gave up smoking", es: "Dejé de fumar" },
      { en: "He gave up too easily", es: "Se rindió demasiado fácil" }
    ],
    errores: [{ mal: "Give up = dar arriba", bien: "Give up = rendirse / dejar", razon: "Los phrasal verbs no se traducen literal." }],
    regla: "Give up = rendirse (dejar de intentar). Give up + verbo-ing = dejar de hacer algo.",
    relacionados: [{ palabra: "quit", nota: "dejar (trabajo, hábito)" }, { palabra: "surrender", nota: "rendirse (más formal)" }],
    quiz: [
      { q: "¿Qué significa 'Don't give up'?", opciones: ["No te rindas", "No des arriba", "No regales"], correcta: 0, exp: "Give up = rendirse" },
      { q: "¿Cómo se dice 'dejé de fumar'?", opciones: ["I gave up smoking", "I quit smoking", "Both"], correcta: 2, exp: "Ambos son correctos" }
    ]
  },
  { id: "phrasal_05", tema: "phrasal_verbs", titulo: "Pick up: recoger", subtitulo: "Recoger o levantar",
    explicacion: "'Pick up' significa 'recoger' (a alguien/algo) o 'levantar' (del suelo). Muy común en contextos de transporte y hotel.",
    ejemplos: [
      { en: "I'll pick you up at 8", es: "Te recojo a las 8" },
      { en: "Pick up the phone", es: "Contesta el teléfono" },
      { en: "Pick up your toys", es: "Recoge tus juguetes" }
    ],
    errores: [{ mal: "Pick me at the airport", bien: "Pick me up at the airport", razon: "Necesita el 'up' para ser phrasal verb." }],
    regla: "Pick up = recoger a alguien/algo / levantar del suelo / contestar teléfono.",
    relacionados: [{ palabra: "drop off", nota: "dejar a alguien en un lugar" }],
    quiz: [
      { q: "¿Qué significa 'I'll pick you up at 8'?", opciones: ["Te dejaré a las 8", "Te recogeré a las 8", "Te llamaré a las 8"], correcta: 1, exp: "Pick up = recoger" },
      { q: "¿Qué significa 'pick up the phone'?", opciones: ["Colgar el teléfono", "Contestar el teléfono", "Levantar el teléfono"], correcta: 1, exp: "Pick up the phone = contestar" }
    ]
  },
  { id: "phrasal_06", tema: "phrasal_verbs", titulo: "Turn on / Turn off", subtitulo: "Encender y apagar",
    explicacion: "'Turn on' significa 'encender' (luces, aparatos). 'Turn off' significa 'apagar'. Muy usados en contextos de hotel y casa.",
    ejemplos: [
      { en: "Turn on the lights", es: "Enciende las luces" },
      { en: "Turn off the TV", es: "Apaga la TV" },
      { en: "Can you turn on the AC?", es: "¿Puedes encender el aire acondicionado?" }
    ],
    errores: [{ mal: "Open the lights", bien: "Turn on the lights", razon: "Para aparatos eléctricos se usa turn on/off, no open/close." }],
    regla: "Turn on = encender. Turn off = apagar. Para aparatos eléctricos, luces, agua.",
    relacionados: [{ palabra: "switch on", nota: "encender (interruptor)" }, { palabra: "switch off", nota: "apagar" }],
    quiz: [
      { q: "¿Cómo se dice 'apaga la luz'?", opciones: ["Close the light", "Turn off the light", "Turn on the light"], correcta: 1, exp: "Turn off = apagar" },
      { q: "¿Cómo se dice 'enciende la TV'?", opciones: ["Open the TV", "Turn on the TV", "Turn off the TV"], correcta: 1, exp: "Turn on = encender" }
    ]
  },
  { id: "phrasal_07", tema: "phrasal_verbs", titulo: "Look forward to: esperar con ganas", subtitulo: "El phrasal verb formal",
    explicacion: "'Look forward to' significa 'esperar con ganas' algo que va a pasar. Es muy formal y se usa en emails y cartas.",
    ejemplos: [
      { en: "I look forward to seeing you", es: "Espero verlo pronto" },
      { en: "We look forward to your visit", es: "Esperamos su visita con ansias" },
      { en: "I'm looking forward to the weekend", es: "Estoy esperando el fin de semana con ganas" }
    ],
    errores: [{ mal: "I look forward to see you", bien: "I look forward to seeing you", razon: "Después de 'look forward to' se usa verbo-ing." }],
    regla: "Look forward to + verbo-ing = esperar con ganas. Muy usado en emails formales.",
    relacionados: [{ palabra: "can't wait", nota: "no puedo esperar (más informal)" }],
    quiz: [
      { q: "¿Qué significa 'I look forward to seeing you'?", opciones: ["Te veo pronto", "Espero verte pronto", "Busco verte pronto"], correcta: 1, exp: "Look forward to = esperar con ganas" },
      { q: "¿Cuál es correcto?", opciones: ["Look forward to see you", "Look forward to seeing you", "Both"], correcta: 1, exp: "Después de 'to' va verbo-ing" }
    ]
  },
  { id: "phrasal_08", tema: "phrasal_verbs", titulo: "Go ahead: adelante", subtitulo: "Permiso para proceder",
    explicacion: "'Go ahead' significa 'adelante' (permiso para proceder). Se usa mucho en conversaciones formales y de servicio.",
    ejemplos: [
      { en: "Go ahead, please", es: "Adelante, por favor" },
      { en: "Can I go ahead?", es: "¿Puedo proceder?" },
      { en: "Go ahead and ask", es: "Adelante, pregunta" }
    ],
    errores: [{ mal: "Go ahead = ir adelante", bien: "Go ahead = adelante (permiso)", razon: "Se usa como permiso o para animar a alguien." }],
    regla: "Go ahead = adelante (permiso). Muy usado en atención al cliente.",
    relacionados: [{ palabra: "please proceed", nota: "proceda (formal)" }],
    quiz: [
      { q: "¿Qué significa 'Go ahead, please'?", opciones: ["Vete adelante", "Adelante, por favor", "Camina hacia adelante"], correcta: 1, exp: "Go ahead = adelante (permiso)" },
      { q: "Si un cliente pregunta 'Can I ask you something?' respondes:", opciones: ["Go ahead", "Get up", "Give up"], correcta: 0, exp: "Go ahead = adelante" }
    ]
  }
]);

// ============ TEMA 6: TIEMPOS VERBALES ============
window.db_learn.push(...[
  { id: "tiempo_01", tema: "tiempos", titulo: "Present Simple: rutinas y verdades", subtitulo: "El tiempo más usado en inglés",
    explicacion: "El Present Simple describe rutinas, hábitos, verdades generales y hechos. En español equivale al presente (hablo, como, vivo) pero en inglés se usa en más contextos.",
    ejemplos: [
      { en: "I work at a hotel", es: "Trabajo en un hotel" },
      { en: "She speaks English", es: "Ella habla inglés" },
      { en: "The sun rises in the east", es: "El sol sale por el este" },
      { en: "I don't like coffee", es: "No me gusta el café" },
      { en: "Do you have a reservation?", es: "¿Tiene una reservación?" }
    ],
    errores: [{ mal: "She speak English", bien: "She speaks English", razon: "En tercera persona (he/she/it) el verbo lleva -s." }],
    regla: "PRESENT SIMPLE: I/you/we/they + verbo base. He/she/it + verbo + s. Negativo con do/does + not. Pregunta con do/does.",
    relacionados: [{ palabra: "always / often / never", nota: "palabras clave del present simple" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["She speak English", "She speaks English", "She speaking English"], correcta: 1, exp: "En tercera persona se agrega -s" },
      { q: "¿Cómo se dice 'no me gusta el café'?", opciones: ["I not like coffee", "I don't like coffee", "I doesn't like coffee"], correcta: 1, exp: "Negativo con do + not" }
    ]
  },
  { id: "tiempo_02", tema: "tiempos", titulo: "Present Continuous: lo que pasa AHORA", subtitulo: "Acciones en progreso",
    explicacion: "El Present Continuous describe acciones que están pasando ahora mismo, o alrededor del momento de hablar. Se forma con 'to be' + verbo-ing.",
    ejemplos: [
      { en: "I'm working now", es: "Estoy trabajando ahora" },
      { en: "She's cooking dinner", es: "Ella está cocinando la cena" },
      { en: "We're waiting for the bus", es: "Estamos esperando el autobús" },
      { en: "Are you listening?", es: "¿Estás escuchando?" }
    ],
    errores: [{ mal: "I working now", bien: "I'm working now", razon: "Necesita el verbo 'to be' + verbo-ing." }],
    regla: "PRESENT CONTINUOUS: to be (am/is/are) + verbo-ing. Uso: acción en progreso ahora, o alrededor de ahora.",
    relacionados: [{ palabra: "now / right now / at the moment", nota: "palabras clave del present continuous" }],
    quiz: [
      { q: "¿Cómo se dice 'estoy comiendo'?", opciones: ["I eat", "I'm eating", "I am eat"], correcta: 1, exp: "To be + verbo-ing" },
      { q: "¿Cuándo se usa?", opciones: ["Rutinas", "Acciones en progreso ahora", "Cosas que pasaron ayer"], correcta: 1, exp: "Present continuous = acción en progreso" }
    ]
  },
  { id: "tiempo_03", tema: "tiempos", titulo: "Past Simple: acciones terminadas", subtitulo: "El pasado narrativo",
    explicacion: "El Past Simple describe acciones terminadas en el pasado. La mayoría de los verbos son regulares (agregan -ed) pero hay muchos irregulares (go→went, see→saw).",
    ejemplos: [
      { en: "I worked yesterday", es: "Trabajé ayer" },
      { en: "She went to Cancún", es: "Ella fue a Cancún" },
      { en: "They saw a movie", es: "Ellos vieron una película" },
      { en: "I didn't like it", es: "No me gustó" },
      { en: "Did you enjoy the tour?", es: "¿Disfrutaste el tour?" }
    ],
    errores: [{ mal: "I didn't went", bien: "I didn't go", razon: "Después de 'did/didn't' el verbo va en forma base." }],
    regla: "PAST SIMPLE: verbo + -ed (regulares) o forma irregular (went, saw, had). Negativo: didn't + verbo base. Pregunta: Did + verbo base?",
    relacionados: [{ palabra: "yesterday / last week / ago", nota: "palabras clave del past simple" }],
    quiz: [
      { q: "¿Cómo se dice 'fui a Cancún'?", opciones: ["I go to Cancún", "I went to Cancún", "I'm going to Cancún"], correcta: 1, exp: "Go → went (irregular)" },
      { q: "¿Cuál es correcto?", opciones: ["I didn't went", "I didn't go", "I not went"], correcta: 1, exp: "Después de didn't, verbo base" }
    ]
  },
  { id: "tiempo_04", tema: "tiempos", titulo: "Present Perfect: el más difícil", subtitulo: "El tiempo que confunde a todos",
    explicacion: "El Present Perfect (have/has + participio) describe acciones que empezaron en el pasado pero continúan en el presente, o experiencias sin especificar cuándo. Es el tiempo que más confunde a hispanohablantes.",
    ejemplos: [
      { en: "I've lived here since 2020", es: "He vivido aquí desde 2020" },
      { en: "Have you been to Cancún?", es: "¿Has estado en Cancún?" },
      { en: "She's never eaten sushi", es: "Ella nunca ha comido sushi" },
      { en: "I've just arrived", es: "Acabo de llegar" },
      { en: "We haven't finished yet", es: "Todavía no hemos terminado" }
    ],
    errores: [{ mal: "I've lived here in 2020", bien: "I've lived here since 2020", razon: "Con present perfect se usa 'since' (desde) o 'for' (por), no 'in'." }],
    regla: "PRESENT PERFECT: have/has + participio. Uso: acciones que empezaron en el pasado y continúan, o experiencias sin tiempo específico. Palabras clave: since, for, ever, never, just, already, yet.",
    relacionados: [{ palabra: "since", nota: "desde (con present perfect)" }, { palabra: "for", nota: "por (con present perfect)" }],
    quiz: [
      { q: "¿Cómo se dice 'he vivido aquí desde 2020'?", opciones: ["I live here since 2020", "I've lived here since 2020", "I lived here since 2020"], correcta: 1, exp: "Present perfect + since" },
      { q: "¿Cuál es correcto?", opciones: ["Have you ever been to Cancún?", "Did you ever been to Cancún?", "Are you ever to Cancún?"], correcta: 0, exp: "Present perfect para experiencias" }
    ]
  },
  { id: "tiempo_05", tema: "tiempos", titulo: "Future: will vs going to", subtitulo: "Dos formas de hablar del futuro",
    explicacion: "En inglés hay dos formas principales de hablar del futuro: 'will' (decisiones espontáneas, predicciones, promesas) y 'going to' (planes ya decididos, predicciones basadas en evidencia).",
    ejemplos: [
      { en: "I'll help you (will)", es: "Te ayudaré (decisión espontánea)" },
      { en: "I'm going to travel to Cancún", es: "Voy a viajar a Cancún (plan ya decidido)" },
      { en: "It's going to rain", es: "Va a llover (evidencia: está nublado)" },
      { en: "I'll always love you", es: "Siempre te amaré (promesa)" }
    ],
    errores: [{ mal: "I will to travel", bien: "I will travel", razon: "Will + verbo base, sin 'to'." }],
    regla: "WILL = decisiones espontáneas, predicciones sin evidencia, promesas. GOING TO = planes ya decididos, predicciones con evidencia.",
    relacionados: [{ palabra: "shall", nota: "futuro formal con I/we" }],
    quiz: [
      { q: "Si decides en el momento 'te ayudo', usas:", opciones: ["I'm going to help you", "I'll help you", "I help you"], correcta: 1, exp: "Decisión espontánea = will" },
      { q: "Si tienes planes para viajar el próximo mes, usas:", opciones: ["I'll travel", "I'm going to travel", "I travel"], correcta: 1, exp: "Plan ya decidido = going to" }
    ]
  },
  { id: "tiempo_06", tema: "tiempos", titulo: "Condicionales: If + would", subtitulo: "Hipótesis y consecuencias",
    explicacion: "Los condicionales expresan hipótesis y sus consecuencias. El más común es el primer condicional (real): 'If + present simple, will + verbo'. El segundo (hipotético) usa 'If + past simple, would + verbo'.",
    ejemplos: [
      { en: "If it rains, I'll stay home", es: "Si llueve, me quedaré en casa (real)" },
      { en: "If I had money, I'd travel", es: "Si tuviera dinero, viajaría (hipotético)" },
      { en: "If you need help, call me", es: "Si necesitas ayuda, llámame" },
      { en: "If I were you, I'd go", es: "Si yo fuera tú, iría" }
    ],
    errores: [{ mal: "If it will rain, I'll stay", bien: "If it rains, I'll stay", razon: "En el 'if' del primer condicional se usa presente, no futuro." }],
    regla: "PRIMER CONDICIONAL: If + present, will + verbo. SEGUNDO CONDICIONAL: If + past simple, would + verbo. Uso: primero para cosas posibles, segundo para hipotéticas.",
    relacionados: [{ palabra: "would", nota: "condicional (viajaría)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["If it will rain, I'll stay", "If it rains, I'll stay", "If it rains, I stay"], correcta: 1, exp: "En 'if' del primer condicional se usa presente" },
      { q: "¿Qué significa 'If I had money, I'd travel'?", opciones: ["Si tengo dinero, viajaré", "Si tuviera dinero, viajaría", "Si tenía dinero, viajaba"], correcta: 1, exp: "Segundo condicional = hipotético" }
    ]
  }
]);

// ============ TEMA 7: ESTRUCTURA DE ORACIONES ============
window.db_learn.push(...[
  { id: "estruct_01", tema: "estructura", titulo: "Orden de las palabras: SVO", subtitulo: "Sujeto + Verbo + Objeto",
    explicacion: "En inglés el orden es más rígido que en español: el sujeto SIEMPRE debe estar presente (no se puede omitir como en español). El orden básico es Sujeto + Verbo + Objeto.",
    ejemplos: [
      { en: "I love Mexican food", es: "Yo amo la comida mexicana" },
      { en: "She speaks English", es: "Ella habla inglés" },
      { en: "The waiter brought the menu", es: "El mesero trajo el menú" }
    ],
    errores: [{ mal: "Speaks English (sin sujeto)", bien: "She speaks English", razon: "En inglés el sujeto es obligatorio. En español se puede omitir (habla inglés), en inglés NO." }],
    regla: "ORDEN: Sujeto + Verbo + Objeto. El sujeto es obligatorio. No se puede omitir 'I', 'you', 'he', etc.",
    relacionados: [{ palabra: "It is / There is", nota: "estructuras impersonales en inglés" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["Speaks English", "She speaks English", "Both"], correcta: 1, exp: "El sujeto es obligatorio en inglés" },
      { q: "¿Cuál es el orden correcto?", opciones: ["Food Mexican I love", "I love Mexican food", "Mexican I love food"], correcta: 1, exp: "Sujeto + Verbo + Objeto" }
    ]
  },
  { id: "estruct_02", tema: "estructura", titulo: "Preguntas con Do / Does / Did", subtitulo: "Cómo preguntar en presente y pasado",
    explicacion: "En inglés las preguntas requieren un auxiliar. En presente se usa 'Do' (I/you/we/they) o 'Does' (he/she/it). En pasado se usa 'Did' para todos. El verbo principal va en forma base.",
    ejemplos: [
      { en: "Do you speak English?", es: "¿Hablas inglés?" },
      { en: "Does she work here?", es: "¿Trabaja ella aquí?" },
      { en: "Did you see the show?", es: "¿Viste el show?" },
      { en: "Where do you live?", es: "¿Dónde vives?" }
    ],
    errores: [{ mal: "Do she work here?", bien: "Does she work here?", razon: "Para 'he/she/it' se usa 'does', no 'do'." }],
    regla: "PREGUNTAS: Do/Does/Did + sujeto + verbo base. Con 'does/did' el verbo principal va en forma base (no lleva -s ni -ed).",
    relacionados: [{ palabra: "Wh-questions", nota: "what, where, when, who, why, how" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["Do she work here?", "Does she work here?", "Does she works here?"], correcta: 1, exp: "Para he/she/it se usa 'does', verbo base" },
      { q: "¿Cómo se dice '¿viste el show?'?", opciones: ["Did you saw the show?", "Did you see the show?", "Did you seen the show?"], correcta: 1, exp: "Después de 'did', verbo base" }
    ]
  },
  { id: "estruct_03", tema: "estructura", titulo: "Negaciones: don't / doesn't / didn't", subtitulo: "Cómo negar en inglés",
    explicacion: "Para negar se usa el auxiliar + 'not'. En presente: 'don't' (I/you/we/they) o 'doesn't' (he/she/it). En pasado: 'didn't' para todos. El verbo principal va en forma base.",
    ejemplos: [
      { en: "I don't like coffee", es: "No me gusta el café" },
      { en: "She doesn't work here", es: "Ella no trabaja aquí" },
      { en: "We didn't see the show", es: "No vimos el show" },
      { en: "He isn't from Mexico", es: "Él no es de México (con to be)" }
    ],
    errores: [{ mal: "She doesn't works here", bien: "She doesn't work here", razon: "Después de 'doesn't' el verbo va en forma base." }],
    regla: "NEGACIÓN: don't/doesn't/didn't + verbo base. Con 'to be' se agrega 'not' directamente (isn't, aren't, wasn't).",
    relacionados: [{ palabra: "isn't / aren't / wasn't", nota: "negación con to be" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["She doesn't works here", "She doesn't work here", "She not work here"], correcta: 1, exp: "Después de doesn't, verbo base" },
      { q: "¿Cómo se dice 'no vimos el show'?", opciones: ["We don't see the show", "We didn't see the show", "We didn't saw the show"], correcta: 1, exp: "Pasado = didn't + verbo base" }
    ]
  },
  { id: "estruct_04", tema: "estructura", titulo: "There is / There are", subtitulo: "Hay en inglés (singular y plural)",
    explicacion: "En inglés no existe un equivalente directo a 'hay'. Se usa 'There is' (singular) o 'There are' (plural). Es muy común en contextos de hotel y turismo.",
    ejemplos: [
      { en: "There is a restaurant in the hotel", es: "Hay un restaurante en el hotel" },
      { en: "There are two pools", es: "Hay dos albercas" },
      { en: "Is there a pharmacy nearby?", es: "¿Hay una farmacia cerca?" },
      { en: "There's no vacancy", es: "No hay habitaciones disponibles" }
    ],
    errores: [{ mal: "Is a restaurant in the hotel", bien: "There is a restaurant in the hotel", razon: "Para 'hay' se requiere 'there is/are', no solo 'is/are'." }],
    regla: "THERE IS + sustantivo singular. THERE ARE + sustantivo plural. Pregunta: Is there...? Are there...?",
    relacionados: [{ palabra: "there was / there were", nota: "hay en pasado (había)" }],
    quiz: [
      { q: "¿Cómo se dice 'hay un restaurante'?", opciones: ["Is a restaurant", "There is a restaurant", "There are a restaurant"], correcta: 1, exp: "Singular = there is" },
      { q: "¿Cómo se dice 'hay dos albercas'?", opciones: ["There is two pools", "There are two pools", "Is two pools"], correcta: 1, exp: "Plural = there are" }
    ]
  },
  { id: "estruct_05", tema: "estructura", titulo: "Adjetivos: siempre antes del sustantivo", subtitulo: "El orden contrario al español",
    explicacion: "En inglés los adjetivos van ANTES del sustantivo, al contrario del español. Ejemplo: 'a red car' (auto rojo), no 'a car red'.",
    ejemplos: [
      { en: "A red car", es: "Un auto rojo" },
      { en: "An expensive hotel", es: "Un hotel caro" },
      { en: "A beautiful beach", es: "Una playa hermosa" },
      { en: "A big house", es: "Una casa grande" }
    ],
    errores: [{ mal: "A car red", bien: "A red car", razon: "En inglés el adjetivo va antes del sustantivo, al contrario que en español." }],
    regla: "ORDEN: Adjetivo + Sustantivo. Al contrario del español (sustantivo + adjetivo). Los adjetivos en inglés NO cambian por género ni número.",
    relacionados: [{ palabra: "quite / very", nota: "adverbios que modifican adjetivos (quite expensive)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["A car red", "A red car", "Both"], correcta: 1, exp: "Adjetivo antes del sustantivo" },
      { q: "¿Cómo se dice 'una playa hermosa'?", opciones: ["A beach beautiful", "A beautiful beach", "Both"], correcta: 1, exp: "Adjetivo va antes" }
    ]
  },
  { id: "estruct_06", tema: "estructura", titulo: "Comparativos y superlativos", subtitulo: "Comparar cosas (-er/-est) o usar more/most",
    explicacion: "Para comparar se usa '-er' (más... que) o 'more' (para palabras largas). Para el superlativo '-est' o 'most'. También hay irregulares (good→better→best).",
    ejemplos: [
      { en: "This hotel is bigger than that one", es: "Este hotel es más grande que aquel" },
      { en: "This is the most expensive hotel", es: "Este es el hotel más caro" },
      { en: "She's better than me", es: "Ella es mejor que yo (good → better)" },
      { en: "It's the best restaurant", es: "Es el mejor restaurante (good → best)" }
    ],
    errores: [{ mal: "More big than", bien: "Bigger than", razon: "Para palabras cortas (1-2 sílabas) se usa -er. Para largas, more." }],
    regla: "COMPARATIVO: -er (corto) o more + adj (largo). SUPERLATIVO: -est (corto) o most + adj (largo). Irregulares: good→better→best, bad→worse→worst.",
    relacionados: [{ palabra: "as ... as", nota: "tan ... como (as big as)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["More big than", "Bigger than", "Biger than"], correcta: 1, exp: "Corto: -er, dobla consonante" },
      { q: "¿Cómo se dice 'el más caro'?", opciones: ["The expensivest", "The most expensive", "The more expensive"], correcta: 1, exp: "Palabra larga = most" }
    ]
  }
]);

// ============ TEMA 8: PRONUNCIACIÓN ============
window.db_learn.push(...[
  { id: "pron_01", tema: "pronunciacion", titulo: "La 'th': el sonido que no existe en español", subtitulo: "Dos variantes: /θ/ y /ð/",
    explicacion: "El sonido 'th' del inglés no existe en español. Hay dos variantes: 'th' sorda (como en 'think', 'three') y 'th' sonora (como en 'this', 'the'). La lengua debe ir entre los dientes.",
    ejemplos: [
      { en: "Think", es: "Pensar (th sorda, como soplar)" },
      { en: "This", es: "Esto (th sonora, vibra)" },
      { en: "Three", es: "Tres (th sorda)" },
      { en: "The", es: "El/la (th sonora)" },
      { en: "Thank you", es: "Gracias (th sorda)" }
    ],
    errores: [{ mal: "Pronunciar 'three' como 'tree'", bien: "Lengua entre los dientes", razon: "Si no pones la lengua entre los dientes, suena como 't' o 'd'." }],
    regla: "Coloca la punta de la lengua entre los dientes superiores e inferiores. Sopla (sorda) o vibra (sonora).",
    relacionados: [{ palabra: "/θ/", nota: "símbolo de th sorda (think)" }, { palabra: "/ð/", nota: "símbolo de th sonora (this)" }],
    quiz: [
      { q: "¿Cómo se pronuncia 'three'?", opciones: ["Como 'tree'", "Con la lengua entre los dientes", "Como 'free'"], correcta: 1, exp: "El sonido th requiere lengua entre los dientes" },
      { q: "'Think' tiene th:", opciones: ["Sorda (sin vibración)", "Sonora (con vibración)", "No tiene th"], correcta: 0, exp: "Think = /θ/ sorda" }
    ]
  },
  { id: "pron_02", tema: "pronunciacion", titulo: "La 'r' inglesa: no es la española", subtitulo: "Retroflexa, sin vibración",
    explicacion: "La 'r' del inglés es diferente a la española. No vibra (no es la 'rr' vibrante) y la lengua no toca el paladar. Se hace con la lengua curvada hacia atrás.",
    ejemplos: [
      { en: "Red", es: "Rojo" },
      { en: "Car", es: "Auto (la r al final es muy suave)" },
      { en: "Very", es: "Muy (la r es suave, no vibra)" },
      { en: "Sorry", es: "Lo siento" }
    ],
    errores: [{ mal: "Pronunciar 'red' con 'rr' vibrante", bien: "R suave, lengua curvada", razon: "La 'r' inglesa no vibra como la 'rr' española." }],
    regla: "Lengua curvada hacia atrás (retroflexa), sin tocar el paladar. Sin vibración. En posición final es muy suave.",
    relacionados: [{ palabra: "short / car / more", nota: "la r final en inglés es muy suave" }],
    quiz: [
      { q: "La 'r' inglesa es:", opciones: ["Vibrante como 'rr'", "Suave sin vibración", "Como la 'l'"], correcta: 1, exp: "La r inglesa no vibra" },
      { q: "¿Cómo se pronuncia 'car'?", opciones: ["Con rr vibrante", "Con r suave al final", "Como 'cal'"], correcta: 1, exp: "R final muy suave" }
    ]
  },
  { id: "pron_03", tema: "pronunciacion", titulo: "La 'v' y la 'b': no son iguales", subtitulo: "V = labio con dientes; B = labios juntos",
    explicacion: "En español 'v' y 'b' se pronuncian igual. En inglés son sonidos diferentes. La 'v' requiere que el labio inferior toque los dientes superiores. La 'b' junta los labios.",
    ejemplos: [
      { en: "Very", es: "Muy (v con labio y dientes)" },
      { en: "Best", es: "Mejor (b con labios juntos)" },
      { en: "Van", es: "Camioneta (v)" },
      { en: "Ban", es: "Prohibir (b)" },
      { en: "Vest / Best", es: "Chaleco / Mejor (contraste)" }
    ],
    errores: [{ mal: "Pronunciar 'very' como 'berry'", bien: "Labio inferior toca dientes superiores", razon: "La 'v' requiere contacto del labio con los dientes, no solo los labios juntos." }],
    regla: "V: labio inferior toca los dientes superiores. B: los labios se juntan. Son sonidos distintos en inglés.",
    relacionados: [{ palabra: "vest / best", nota: "contraste mínimo: chaleco/mejor" }],
    quiz: [
      { q: "¿Cómo se pronuncia la 'v' en inglés?", opciones: ["Como 'b' española", "Labio inferior toca dientes", "Como 'w'"], correcta: 1, exp: "V: labio y dientes" },
      { q: "¿Cuál es la diferencia entre 'vest' y 'best'?", opciones: ["Ninguna", "V con labio+dientes, B con labios juntos", "Tono de voz"], correcta: 1, exp: "Son sonidos distintos" }
    ]
  },
  { id: "pron_04", tema: "pronunciacion", titulo: "La 'h' aspirada (sí suena)", subtitulo: "El sonido /h/ del inglés es como soplar",
    explicacion: "En español la 'h' es muda. En inglés la 'h' SÍ se pronuncia, como una exhalación suave. Es como empañar un vidrio con el aliento.",
    ejemplos: [
      { en: "Hello", es: "Hola (con h aspirada)" },
      { en: "Hotel", es: "Hotel (con h aspirada)" },
      { en: "Happy", es: "Feliz (con h)" },
      { en: "Hour", es: "Hora (EXCEPCIÓN: h muda)" },
      { en: "House", es: "Casa (con h)" }
    ],
    errores: [{ mal: "Pronunciar 'hotel' sin h", bien: "Con exhalación suave", razon: "En inglés la h suena como soplar. Excepto en 'hour', 'honest', 'honor'." }],
    regla: "H inglesa = exhalación suave (como empañar un espejo). Excepciones mudas: hour, honest, honor, heir.",
    relacionados: [{ palabra: "hour / honest / honor", nota: "excepciones: h muda" }],
    quiz: [
      { q: "¿Cómo se pronuncia 'hotel'?", opciones: ["Sin h (como español)", "Con exhalación suave", "Como 'j'"], correcta: 1, exp: "H aspirada en inglés" },
      { q: "¿Cuál tiene h muda?", opciones: ["House", "Hour", "Happy"], correcta: 1, exp: "Hour = h muda (excepción)" }
    ]
  },
  { id: "pron_05", tema: "pronunciacion", titulo: "Acento de las palabras (stress)", subtitulo: "El inglés marca una sílaba fuerte",
    explicacion: "En inglés cada palabra tiene UNA sílaba tónica (fuerte). Si te equivocas de sílaba, no te entienden. Los sustantivos y verbos de dos sílabas suelen tener distinto acento.",
    ejemplos: [
      { en: "PREsent (regalo) vs preSENT (presentar)", es: "Acento en la primera sílaba para sustantivo, en la segunda para verbo" },
      { en: "HOtel (hotel)", es: "Acento en la primera sílaba" },
      { en: "Photo / phoTOgrapher", es: "PHOto, phoTOgrapher (cambia el acento)" },
      { en: "REcord (disco) vs reCORD (grabar)", es: "Mismo patrón sustantivo/verbo" }
    ],
    errores: [{ mal: "preSENT (regalo)", bien: "PREsent (regalo)", razon: "El sustantivo tiene acento en la primera sílaba, el verbo en la segunda." }],
    regla: "El inglés tiene UNA sílaba tónica por palabra. En palabras de 2 sílabas: sustantivos suelen acentuar la primera; verbos la segunda.",
    relacionados: [{ palabra: "PHOto / phoTOgrapher", nota: "el acento cambia con sufijos" }],
    quiz: [
      { q: "¿Dónde está el acento en 'hotel'?", opciones: ["hoTEL", "HOtel", "hOTel"], correcta: 0, exp: "Hotel = acento en la segunda" },
      { q: "'PREsent' (regalo) vs 'preSENT' (presentar) — ¿cuál es el sustantivo?", opciones: ["preSENT", "PREsent", "Ambos"], correcta: 1, exp: "Sustantivos suelen acentuar la primera sílaba" }
    ]
  },
  { id: "pron_06", tema: "pronunciacion", titulo: "Vocales largas vs cortas", subtitulo: "La diferencia que cambia el significado",
    explicacion: "En español las vocales son iguales siempre. En inglés hay vocales largas y cortas que cambian el significado de la palabra. Ejemplo: 'sheet' (sábana) vs 'shit' (grosería).",
    ejemplos: [
      { en: "Ship / Sheep", es: "Barco / Oveja (corta vs larga)" },
      { en: "Bit / Beat", es: "Poco / Ritmo (corta vs larga)" },
      { en: "Live / Leave", es: "Vivir / Salir (corta vs larga)" },
      { en: "Full / Fool", es: "Lleno / Tonto (corta vs larga)" }
    ],
    errores: [{ mal: "Pronunciar 'ship' y 'sheep' igual", bien: "Ship (corta), sheep (larga)", razon: "La duración cambia el significado completamente." }],
    regla: "Vocales cortas: /ɪ/ (ship), /e/ (bed), /æ/ (cat), /ʌ/ (cup), /ʊ/ (book). Largas: /iː/ (sheep), /ɑː/ (car), /uː/ (food).",
    relacionados: [{ palabra: "ship/sheep", nota: "ejemplo clásico de error" }],
    quiz: [
      { q: "¿Cuál significa 'oveja'?", opciones: ["Ship", "Sheep", "Shop"], correcta: 1, exp: "Sheep = oveja (vocal larga)" },
      { q: "'Bit' vs 'beat': ¿cuál es 'ritmo'?", opciones: ["Bit", "Beat", "Ambos"], correcta: 1, exp: "Beat = ritmo (vocal larga)" }
    ]
  }
]);

// Marcar como disponible globalmente (por si acaso)
window.db_learn = window.db_learn;

// ============ TEMA 9: PLURALES ============
window.db_learn.push(...[
  { id: "plural_01", tema: "plurales", titulo: "Plural regular: +s y +es", subtitulo: "La regla básica de los plurales",
    explicacion: "En inglés, la mayoría de los sustantivos forman el plural agregando '-s'. Pero si terminan en 's', 'ss', 'sh', 'ch', 'x', 'z', se agrega '-es'.",
    ejemplos: [
      { en: "Book → Books", es: "Libro → Libros" },
      { en: "House → Houses", es: "Casa → Casas" },
      { en: "Box → Boxes", es: "Caja → Cajas" },
      { en: "Watch → Watches", es: "Reloj → Relojes" },
      { en: "Class → Classes", es: "Clase → Clases" }
    ],
    errores: [{ mal: "Boxs", bien: "Boxes", razon: "Terminaciones en s/ss/sh/ch/x/z requieren '-es'." }],
    regla: "REGLA: +s normalmente. +es si termina en s, ss, sh, ch, x, z.",
    relacionados: [{ palabra: "boxes / dishes / watches", nota: "consonantes que piden -es" }],
    quiz: [
      { q: "¿Cuál es el plural de 'box'?", opciones: ["Boxs", "Boxes", "Boxies"], correcta: 1, exp: "Termina en x → +es" },
      { q: "¿Cuál es el plural de 'book'?", opciones: ["Books", "Bookes", "Bookies"], correcta: 0, exp: "Regular: solo +s" },
      { q: "¿Cuál es el plural de 'watch'?", opciones: ["Watchs", "Watches", "Watchies"], correcta: 1, exp: "Termina en ch → +es" }
    ]
  },
  { id: "plural_02", tema: "plurales", titulo: "Plurales con -y y -f/-fe", subtitulo: "Las reglas especiales",
    explicacion: "Si una palabra termina en consonante + y, la y se convierte en 'ies'. Si termina en vocal + y, se agrega 's'. Si termina en f o fe, se cambia a 'ves' (excepto excepciones).",
    ejemplos: [
      { en: "City → Cities", es: "Ciudad → Ciudades (consonante + y)" },
      { en: "Boy → Boys", es: "Niño → Niños (vocal + y)" },
      { en: "Knife → Knives", es: "Cuchillo → Cuchillos (fe → ves)" },
      { en: "Wolf → Wolves", es: "Lobo → Lobos (f → ves)" },
      { en: "Day → Days", es: "Día → Días (vocal + y)" }
    ],
    errores: [{ mal: "Citys", bien: "Cities", razon: "Consonante + y → ies. Excepción: si la vocal va antes de la y, se usa +s." }],
    regla: "REGLA: consonante + y → ies. Vocal + y → +s. f/fe → ves (excepto roof → roofs, chief → chiefs, chef → chefs).",
    relacionados: [{ palabra: "roof → roofs", nota: "excepción: no cambia a ves" }],
    quiz: [
      { q: "¿Cuál es el plural de 'city'?", opciones: ["Citys", "Cities", "Cityes"], correcta: 1, exp: "Consonante + y → ies" },
      { q: "¿Cuál es el plural de 'knife'?", opciones: ["Knifes", "Knives", "Knifies"], correcta: 1, exp: "fe → ves" },
      { q: "¿Cuál es el plural de 'day'?", opciones: ["Daies", "Days", "Dayes"], correcta: 1, exp: "Vocal + y → +s" }
    ]
  },
  { id: "plural_03", tema: "plurales", titulo: "Plurales irregulares", subtitulo: "Los que no siguen ninguna regla",
    explicacion: "Muchos sustantivos comunes tienen plurales irregulares que hay que memorizar. No siguen ninguna regla lógica: cambian de forma completamente.",
    ejemplos: [
      { en: "Man → Men", es: "Hombre → Hombres" },
      { en: "Woman → Women", es: "Mujer → Mujeres" },
      { en: "Child → Children", es: "Niño → Niños" },
      { en: "Foot → Feet", es: "Pie → Pies" },
      { en: "Tooth → Teeth", es: "Diente → Dientes" }
    ],
    errores: [{ mal: "Mans, Womans, Childs", bien: "Men, Women, Children", razon: "Son irregulares, hay que memorizarlos." }],
    regla: "REGLA: hay que memorizarlos. Los más comunes: man/men, woman/women, child/children, foot/feet, tooth/teeth, person/people, mouse/mice, goose/geese.",
    relacionados: [{ palabra: "person → people", nota: "plural muy usado en hotelería" }],
    quiz: [
      { q: "¿Cuál es el plural de 'child'?", opciones: ["Childs", "Children", "Childes"], correcta: 1, exp: "Irregular: children" },
      { q: "¿Cuál es el plural de 'person'?", opciones: ["Persons", "People", "Peoples"], correcta: 1, exp: "Irregular: people" },
      { q: "¿Cuál es el plural de 'tooth'?", opciones: ["Tooths", "Teeth", "Toothes"], correcta: 1, exp: "Irregular: teeth" }
    ]
  },
  { id: "plural_04", tema: "plurales", titulo: "Plurales sin cambio y compuestos", subtitulo: "Los que no cambian y los compuestos",
    explicacion: "Algunos sustantivos tienen la misma forma en singular y plural (sheep, fish, deer). Y los compuestos con guion solo cambian la palabra principal.",
    ejemplos: [
      { en: "Sheep → Sheep", es: "Oveja → Ovejas (sin cambio)" },
      { en: "Fish → Fish", es: "Pez → Peces (sin cambio)" },
      { en: "Deer → Deer", es: "Ciervo → Ciervos (sin cambio)" },
      { en: "Mother-in-law → Mothers-in-law", es: "Suegra → Suegras (cambia la 1ra palabra)" },
      { en: "Passerby → Passersby", es: "Transeúnte → Transeúntes" }
    ],
    errores: [{ mal: "Fishes (cuando hablas de varios peces de la misma especie)", bien: "Fish", razon: "'Fish' es igual en singular y plural. 'Fishes' se usa solo para especies diferentes." }],
    regla: "REGLA: los compuestos con guion cambian la palabra principal (mother-in-law → mothers-in-law). Animales como sheep, fish, deer no cambian.",
    relacionados: [{ palabra: "series / species", nota: "también sin cambio" }],
    quiz: [
      { q: "¿Cuál es el plural de 'sheep'?", opciones: ["Sheeps", "Sheep", "Sheepes"], correcta: 1, exp: "Sin cambio" },
      { q: "¿Cuál es el plural de 'mother-in-law'?", opciones: ["Mother-in-laws", "Mothers-in-law", "Mothers-in-laws"], correcta: 1, exp: "Cambia la palabra principal" }
    ]
  }
]);

// ============ TEMA 10: PRONUNCIACIÓN DE -ED ============
window.db_learn.push(...[
  { id: "ed_01", tema: "pronunciacion_ed", titulo: "Pronunciación de -ed: las 3 formas", subtitulo: "No siempre suena 'ed'",
    explicacion: "El sufijo -ed del pasado tiene TRES pronunciaciones diferentes en inglés: /t/, /d/ y /ɪd/. La regla depende del sonido final del verbo base, NO de la ortografía. Es uno de los errores más comunes entre hispanohablantes.",
    ejemplos: [
      { en: "Worked → /wɜːrkt/", es: "Trabajé (suena /t/)" },
      { en: "Played → /pleɪd/", es: "Jugué (suena /d/)" },
      { en: "Wanted → /ˈwɑːntɪd/", es: "Quise (suena /ɪd/)" }
    ],
    errores: [{ mal: "Pronunciar 'worked' como /ˈwɜːrkɛd/", bien: "/wɜːrkt/", razon: "El -ed no siempre suena 'ed'. A veces suena /t/ o /d/." }],
    regla: "REGLA: 3 sonidos posibles. /t/ después de sonidos sordos. /d/ después de sonidos sonoros. /ɪd/ después de /t/ o /d/. La ortografía engaña.",
    relacionados: [{ palabra: "/t/", nota: "después de sonidos sordos (k, p, s, sh, ch, f, th)" }, { palabra: "/d/", nota: "después de sonidos sonoros (b, g, v, z, l, m, n, r, w, y)" }],
    quiz: [
      { q: "¿Cómo se pronuncia 'worked'?", opciones: ["/ˈwɜːrkɛd/", "/wɜːrkt/", "/wɜːrkd/"], correcta: 1, exp: "Termina en k (sorda) → /t/" },
      { q: "¿Cuántas pronunciaciones tiene -ed?", opciones: ["1", "2", "3"], correcta: 2, exp: "Son 3: /t/, /d/, /ɪd/" }
    ]
  },
  { id: "ed_02", tema: "pronunciacion_ed", titulo: "Cuando suena /t/ (sordas)", subtitulo: "Después de sonidos que no vibran",
    explicacion: "El -ed suena /t/ cuando el verbo base termina en un sonido SORDO (sin vibración de las cuerdas vocales): /p/, /k/, /s/, /ʃ/ (sh), /tʃ/ (ch), /f/, /θ/ (th).",
    ejemplos: [
      { en: "Worked → /wɜːrkt/", es: "Trabajé (k + ed = /t/)" },
      { en: "Stopped → /stɑːpt/", es: "Me detuve (p + ed = /t/)" },
      { en: "Missed → /mɪst/", es: "Extrañé (s + ed = /t/)" },
      { en: "Washed → /wɑːʃt/", es: "Lavé (sh + ed = /t/)" },
      { en: "Watched → /wɑːtʃt/", es: "Miré (ch + ed = /t/)" }
    ],
    errores: [{ mal: "Pronunciar 'stopped' como /ˈstɑːpɛd/", bien: "/stɑːpt/", razon: "Después de p (sorda), el -ed suena /t/." }],
    regla: "REGLA /t/: verbos que terminan en sonidos sordos: p, k, s, sh, ch, f, th (think). El -ed suena como una T suave.",
    relacionados: [{ palabra: "kissed → /kɪst/", nota: "s + ed = /t/" }, { palabra: "laughed → /læft/", nota: "gh + ed = /t/" }],
    quiz: [
      { q: "¿Cómo se pronuncia 'stopped'?", opciones: ["/ˈstɑːpɛd/", "/stɑːpt/", "/stɑːpd/"], correcta: 1, exp: "Termina en p (sorda) → /t/" },
      { q: "¿Cuál de estos suena /t/?", opciones: ["Played", "Washed", "Wanted"], correcta: 1, exp: "Wash termina en sh (sorda) → /t/" }
    ]
  },
  { id: "ed_03", tema: "pronunciacion_ed", titulo: "Cuando suena /d/ (sonoras)", subtitulo: "Después de sonidos que vibran",
    explicacion: "El -ed suena /d/ cuando el verbo base termina en un sonido SONORO (con vibración): /b/, /g/, /v/, /z/, /l/, /m/, /n/, /r/, /w/, /j/ (y), y todos los diptongos/vocales.",
    ejemplos: [
      { en: "Played → /pleɪd/", es: "Jugué (vocal + ed = /d/)" },
      { en: "Opened → /ˈoʊpənd/", es: "Abrí (n + ed = /d/)" },
      { en: "Called → /kɔːld/", es: "Llamé (l + ed = /d/)" },
      { en: "Traveled → /ˈtrævəld/", es: "Viajé (l + ed = /d/)" },
      { en: "Cleaned → /kliːnd/", es: "Limpié (n + ed = /d/)" }
    ],
    errores: [{ mal: "Pronunciar 'played' como /pleɪt/", bien: "/pleɪd/", razon: "Después de vocal (sonora), el -ed suena /d/." }],
    regla: "REGLA /d/: verbos que terminan en sonidos sonoros: b, g, v, z, l, m, n, r, w, y, todos los diptongos y vocales. El -ed suena como una D suave.",
    relacionados: [{ palabra: "called → /kɔːld/", nota: "l + ed = /d/" }, { palabra: "played → /pleɪd/", nota: "vocal + ed = /d/" }],
    quiz: [
      { q: "¿Cómo se pronuncia 'played'?", opciones: ["/pleɪt/", "/pleɪd/", "/ˈpleɪɛd/"], correcta: 1, exp: "Vocal + ed → /d/" },
      { q: "¿Cuál de estos suena /d/?", opciones: ["Worked", "Opened", "Wanted"], correcta: 1, exp: "Open termina en n (sonora) → /d/" }
    ]
  },
  { id: "ed_04", tema: "pronunciacion_ed", titulo: "Cuando suena /ɪd/ (t y d)", subtitulo: "La única forma en que el -ed suena completo",
    explicacion: "El -ed suena /ɪd/ (como 'ed' completo) SOLO cuando el verbo base termina en los sonidos /t/ o /d/. Es la única forma en que la 'e' se pronuncia.",
    ejemplos: [
      { en: "Wanted → /ˈwɑːntɪd/", es: "Quise (t + ed = /ɪd/)" },
      { en: "Needed → /ˈniːdɪd/", es: "Necesité (d + ed = /ɪd/)" },
      { en: "Decided → /dɪˈsaɪdɪd/", es: "Decidí (d + ed = /ɪd/)" },
      { en: "Started → /ˈstɑːrtɪd/", es: "Empecé (t + ed = /ɪd/)" },
      { en: "Waited → /ˈweɪtɪd/", es: "Esperé (t + ed = /ɪd/)" }
    ],
    errores: [{ mal: "Pronunciar 'wanted' como /wɑːnt/", bien: "/ˈwɑːntɪd/", razon: "Después de t o d, el -ed se pronuncia completo como /ɪd/." }],
    regla: "REGLA /ɪd/: SOLO cuando el verbo base termina en t o d. Es la única forma en que el -ed se pronuncia completo. Ej: wanted, needed, decided, started.",
    relacionados: [{ palabra: "decided → /dɪˈsaɪdɪd/", nota: "termina en d + ed = /ɪd/" }, { palabra: "started → /ˈstɑːrtɪd/", nota: "termina en t + ed = /ɪd/" }],
    quiz: [
      { q: "¿Cómo se pronuncia 'wanted'?", opciones: ["/wɑːnt/", "/ˈwɑːntɪd/", "/wɑːntd/"], correcta: 1, exp: "Termina en t → /ɪd/" },
      { q: "¿Cuál de estos suena /ɪd/?", opciones: ["Played", "Worked", "Needed"], correcta: 2, exp: "Need termina en d → /ɪd/" },
      { q: "¿Cuándo suena /ɪd/?", opciones: ["Siempre", "Solo después de t o d", "Solo después de vocal"], correcta: 1, exp: "Solo con t o d" }
    ]
  }
]);

// ============ TEMA 11: SONIDOS PARECIDOS ============
window.db_learn.push(...[
  { id: "sound_01", tema: "sonidos_parecidos", titulo: "Restaurant vs Restroom", subtitulo: "¡El error más vergonzoso en un hotel!",
    explicacion: "Estas dos palabras suenan parecido pero significan cosas MUY diferentes. 'Restaurant' = lugar donde se come. 'Restroom' = baño. Confundirlas puede causar una situación muy incómoda.",
    ejemplos: [
      { en: "Restaurant → /ˈrestəˌrɑːnt/", es: "Restaurante" },
      { en: "Restroom → /ˈrestˌruːm/", es: "Baño" },
      { en: "Where is the restaurant?", es: "¿Dónde está el restaurante?" },
      { en: "Where is the restroom?", es: "¿Dónde está el baño?" }
    ],
    errores: [{ mal: "Where is the restaurant? (queriendo decir baño)", bien: "Where is the restroom?", razon: "'Restaurant' y 'restroom' son palabras distintas. Escucha bien la terminación: -rant vs -room." }],
    regla: "REGLA: RESTaurant = comer (termina en -rant). RESTroom = baño (termina en -room). Presta atención al final de la palabra.",
    relacionados: [{ palabra: "rest area", nota: "área de descanso (en carreteras)" }],
    quiz: [
      { q: "¿Qué significa 'restroom'?", opciones: ["Restaurante", "Baño", "Área de descanso"], correcta: 1, exp: "Restroom = baño" },
      { q: "¿Cómo se dice '¿Dónde está el baño?'?", opciones: ["Where is the restaurant?", "Where is the restroom?", "Where is the rest area?"], correcta: 1, exp: "Restroom = baño" }
    ]
  },
  { id: "sound_02", tema: "sonidos_parecidos", titulo: "Married vs Marriott", subtitulo: "Casado vs la cadena de hoteles",
    explicacion: "Suenan parecido pero son palabras completamente diferentes. 'Married' = casado/a. 'Marriott' = la famosa cadena de hoteles. Muy relevante para empleados de hotel.",
    ejemplos: [
      { en: "Married → /ˈmærid/", es: "Casado/a" },
      { en: "Marriott → /ˈmæriət/", es: "Marriott (hotel)" },
      { en: "Are you married?", es: "¿Estás casado?" },
      { en: "The Marriott is near the beach", es: "El Marriott está cerca de la playa" }
    ],
    errores: [{ mal: "Are you Marriott?", bien: "Are you married?", razon: "'Married' tiene dos sílabas (ma-rried), 'Marriott' tiene tres (ma-rri-ott)." }],
    regla: "REGLA: MARried = casado (2 sílabas). MARriott = hotel (3 sílabas, termina en -ott).",
    relacionados: [{ palabra: "marriage", nota: "matrimonio (sustantivo)" }],
    quiz: [
      { q: "¿Qué significa 'married'?", opciones: ["Un hotel", "Casado", "Un apellido"], correcta: 1, exp: "Married = casado" },
      { q: "¿Cómo se pregunta '¿Estás casado?'?", opciones: ["Are you Marriott?", "Are you married?", "Is it Marriott?"], correcta: 1, exp: "Married = casado" }
    ]
  },
  { id: "sound_03", tema: "sonidos_parecidos", titulo: "Suit vs Suite", subtitulo: "Traje vs suite (habitación de lujo)",
    explicacion: "'Suit' (una sílaba) = traje. 'Suite' (una sílaba pero termina con sonido /t/) = habitación de lujo en un hotel. La ortografía difiere pero el sonido es MUY similar.",
    ejemplos: [
      { en: "Suit → /suːt/", es: "Traje" },
      { en: "Suite → /swiːt/", es: "Suite (habitación)" },
      { en: "I need a new suit", es: "Necesito un traje nuevo" },
      { en: "The presidential suite", es: "La suite presidencial" }
    ],
    errores: [{ mal: "Presidential suit = traje presidencial", bien: "Presidential suite = suite presidencial", razon: "'Suit' = traje, 'suite' = habitación de lujo. Se pronuncian distinto: /suːt/ vs /swiːt/." }],
    regla: "REGLA: SUIT = traje (/suːt/, una sílaba). SUITE = habitación de lujo (/swiːt/, con sonido /w/).",
    relacionados: [{ palabra: "suitcase", nota: "maleta (de 'suit' + 'case')" }],
    quiz: [
      { q: "¿Qué significa 'suite'?", opciones: ["Traje", "Suite (habitación)", "Maleta"], correcta: 1, exp: "Suite = habitación de lujo" },
      { q: "¿Cómo se dice 'suite presidencial'?", opciones: ["Presidential suit", "Presidential suite", "Presidential sweet"], correcta: 1, exp: "Suite = habitación de lujo" }
    ]
  },
  { id: "sound_04", tema: "sonidos_parecidos", titulo: "Beach vs Bitch", subtitulo: "Un error clásico que puede ser vergonzoso",
    explicacion: "Estas dos palabras son muy parecidas pero la vocal cambia completamente el significado. 'Beach' = playa (vocal larga /iː/). 'Bitch' = grosería (vocal corta /ɪ/). En Cancún es CRÍTICO pronunciar bien.",
    ejemplos: [
      { en: "Beach → /biːtʃ/", es: "Playa (vocal larga)" },
      { en: "Bitch → /bɪtʃ/", es: "Grosería (vocal corta)" },
      { en: "I love the beach", es: "Amo la playa" },
      { en: "The beach is beautiful", es: "La playa es hermosa" }
    ],
    errores: [{ mal: "I love the bitch (queriendo decir playa)", bien: "I love the beach", razon: "La diferencia está en la duración de la vocal: /iː/ (larga) vs /ɪ/ (corta)." }],
    regla: "REGLA: BEACH = /biːtʃ/ (vocal larga, como 'ii'). BITCH = /bɪtʃ/ (vocal corta). Alarga la vocal para 'playa'.",
    relacionados: [{ palabra: "sheet / shit", nota: "mismo contraste: /iː/ vs /ɪ/" }, { palabra: "ship / sheep", nota: "mismo contraste" }],
    quiz: [
      { q: "¿Cuál significa 'playa'?", opciones: ["Beach", "Bitch", "Batch"], correcta: 0, exp: "Beach = playa (vocal larga)" },
      { q: "¿Qué diferencia hay entre 'beach' y 'bitch'?", opciones: ["El significado es el mismo", "La duración de la vocal (/iː/ vs /ɪ/)", "La consonante final"], correcta: 1, exp: "Vocal larga vs corta" }
    ]
  },
  { id: "sound_05", tema: "sonidos_parecidos", titulo: "Sheet vs Shit", subtitulo: "Sábana vs grosería (¡cuidado en hotelería!)",
    explicacion: "En un hotel, 'sheet' (sábana) es una palabra que usarás todo el tiempo. Y 'shit' (grosería) NO la quieres decir por accidente. La diferencia está en la duración de la vocal.",
    ejemplos: [
      { en: "Sheet → /ʃiːt/", es: "Sábana (vocal larga)" },
      { en: "Shit → /ʃɪt/", es: "Grosería (vocal corta)" },
      { en: "I need clean sheets", es: "Necesito sábanas limpias" },
      { en: "Change the sheets", es: "Cambien las sábanas" }
    ],
    errores: [{ mal: "I need clean shits", bien: "I need clean sheets", razon: "Alarga la vocal para decir 'sábanas' (/iː/), no la acortes." }],
    regla: "REGLA: SHEET = /ʃiːt/ (vocal larga, 'sábana'). SHIT = /ʃɪt/ (vocal corta, grosería). Alarga la vocal cuando hables de sábanas.",
    relacionados: [{ palabra: "bed sheets", nota: "sábanas de cama" }, { palabra: "bedspread", nota: "colcha/cobertor" }],
    quiz: [
      { q: "¿Cómo se dice 'sábana' en inglés?", opciones: ["Shit", "Sheet", "Sheat"], correcta: 1, exp: "Sheet = sábana (vocal larga)" },
      { q: "¿Qué diferencia hay entre 'sheet' y 'shit'?", opciones: ["Ninguna", "La duración de la vocal", "La consonante inicial"], correcta: 1, exp: "Vocal larga vs corta" }
    ]
  },
  { id: "sound_06", tema: "sonidos_parecidos", titulo: "Walk vs Work", subtitulo: "Caminar vs trabajar (¡muy relevante en Cancún!)",
    explicacion: "Estas dos palabras suenan MUY parecido pero son completamente diferentes. 'Walk' = caminar (/wɔːk/). 'Work' = trabajar (/wɜːrk/). La diferencia está en la vocal.",
    ejemplos: [
      { en: "Walk → /wɔːk/", es: "Caminar (vocal /ɔː/, sin r)" },
      { en: "Work → /wɜːrk/", es: "Trabajar (vocal /ɜː/, con sonido r)" },
      { en: "I walk on the beach", es: "Camino en la playa" },
      { en: "I work at the hotel", es: "Trabajo en el hotel" }
    ],
    errores: [{ mal: "I work on the beach (queriendo decir caminar)", bien: "I walk on the beach", razon: "'Walk' = caminar (/ɔː/ sin r). 'Work' = trabajar (/ɜː/ con r suave)." }],
    regla: "REGLA: WALK = /wɔːk/ (caminar, vocal abierta sin r). WORK = /wɜːrk/ (trabajar, vocal con sonido r).",
    relacionados: [{ palabra: "walking / working", nota: "mismo contraste" }],
    quiz: [
      { q: "¿Cuál significa 'caminar'?", opciones: ["Work", "Walk", "Wake"], correcta: 1, exp: "Walk = caminar" },
      { q: "¿Cuál significa 'trabajar'?", opciones: ["Walk", "Work", "Woke"], correcta: 1, exp: "Work = trabajar" }
    ]
  },
  { id: "sound_07", tema: "sonidos_parecidos", titulo: "Beer vs Bear", subtitulo: "Cerveza vs oso",
    explicacion: "Estas dos palabras son casi idénticas en sonido pero significan cosas completamente diferentes. 'Beer' = cerveza (vocal /ɪə/). 'Bear' = oso (vocal /eə/).",
    ejemplos: [
      { en: "Beer → /bɪər/", es: "Cerveza" },
      { en: "Bear → /beər/", es: "Oso" },
      { en: "I'd like a beer", es: "Quisiera una cerveza" },
      { en: "The bear is in the zoo", es: "El oso está en el zoológico" }
    ],
    errores: [{ mal: "I'd like a bear (queriendo decir cerveza)", bien: "I'd like a beer", razon: "La diferencia es la vocal: /ɪə/ (cerveza) vs /eə/ (oso)." }],
    regla: "REGLA: BEER = /bɪər/ (cerveza, sonido 'i-ə'). BEAR = /beər/ (oso, sonido 'e-ə').",
    relacionados: [{ palabra: "bare", nota: "desnudo (se pronuncia igual que bear)" }],
    quiz: [
      { q: "¿Cuál significa 'cerveza'?", opciones: ["Bear", "Beer", "Bare"], correcta: 1, exp: "Beer = cerveza (/ɪə/)" },
      { q: "¿Cuál significa 'oso'?", opciones: ["Beer", "Bear", "Beard"], correcta: 1, exp: "Bear = oso (/eə/)" }
    ]
  },
  { id: "sound_08", tema: "sonidos_parecidos", titulo: "Though / Through / Thought / Tough", subtitulo: "El caos ortográfico más famoso del inglés",
    explicacion: "Estas 4 palabras se escriben MUY parecido pero se pronuncian de forma completamente diferente Y tienen significados distintos. Es el ejemplo favorito de todos los profesores de inglés.",
    ejemplos: [
      { en: "Though → /ðoʊ/", es: "Aunque (similar a 'aunque')" },
      { en: "Through → /θruː/", es: "A través de (through the window)" },
      { en: "Thought → /θɔːt/", es: "Pensé / pensamiento" },
      { en: "Tough → /tʌf/", es: "Duro / difícil" }
    ],
    errores: [{ mal: "Pronunciar las 4 igual", bien: "Cada una tiene su propia pronunciación", razon: "Se escriben parecido pero se pronuncian diferente." }],
    regla: "REGLA: Though = /ðoʊ/ (aunque). Through = /θruː/ (a través). Thought = /θɔːt/ (pensé). Tough = /tʌf/ (duro).",
    relacionados: [{ palabra: "thorough", nota: "minucioso (/ˈθɜːroʊ/)" }, { palabra: "although", nota: "aunque (formal)" }],
    quiz: [
      { q: "¿Qué significa 'through'?", opciones: ["Aunque", "A través de", "Pensé"], correcta: 1, exp: "Through = a través de" },
      { q: "¿Qué significa 'tough'?", opciones: ["Aunque", "A través de", "Duro / difícil"], correcta: 2, exp: "Tough = duro" },
      { q: "'Thought' significa:", opciones: ["Aunque", "Pensé", "A través de"], correcta: 1, exp: "Thought = pensé (pasado de think)" }
    ]
  }
]);

// ============ TEMA 11 (CONT.): MÁS SONIDOS PAREJOS ============
window.db_learn.push(...[
  { id: "sound_09", tema: "sonidos_parecidos", titulo: "Closer vs Closed", subtitulo: "Más cerca vs cerrado",
    explicacion: "Tu ejemplo es perfecto. 'Closer' (más cerca) y 'closed' (cerrado) son palabras distintas pero suenan parecido si no pronuncias bien la 'r' final y la 's' sonora. 'Closer' termina con sonido /s/ (sorda) y 'closed' con /zd/ (sonora).",
    ejemplos: [
      { en: "Closer → /ˈkloʊsər/", es: "Más cerca" },
      { en: "Closed → /kloʊzd/", es: "Cerrado" },
      { en: "It's closer than you think", es: "Está más cerca de lo que crees" },
      { en: "The restaurant is closed", es: "El restaurante está cerrado" }
    ],
    errores: [{ mal: "Pronunciar 'closer' sin la 'r' final", bien: "Closer = /ˈkloʊsər/ (con r suave)", razon: "Si omites la 'r' final, 'closer' suena como 'closed' (/kloʊzd/). La 'r' es clave." }],
    regla: "REGLA: CLOSER = /ˈkloʊsər/ (más cerca, con r final). CLOSED = /kloʊzd/ (cerrado, con sonido /zd/). La 'r' final y la 's' sorda vs sonora marcan la diferencia.",
    relacionados: [{ palabra: "close", nota: "adjetivo /kloʊs/ (cerca) vs verbo /kloʊz/ (cerrar)" }],
    quiz: [
      { q: "¿Qué significa 'closer'?", opciones: ["Cerrado", "Más cerca", "Cerrar"], correcta: 1, exp: "Closer = más cerca" },
      { q: "¿Qué significa 'closed'?", opciones: ["Más cerca", "Cerrado", "Cerca"], correcta: 1, exp: "Closed = cerrado" },
      { q: "¿Cuál tiene sonido /z/ al final?", opciones: ["Closer", "Closed", "Ambos"], correcta: 1, exp: "Closed = /kloʊzd/" }
    ]
  },
  { id: "sound_10", tema: "sonidos_parecidos", titulo: "Kitchen vs Chicken", subtitulo: "Cocina vs pollo",
    explicacion: "Uno de los errores más comunes en restaurantes. 'Kitchen' = cocina (con sonido /k/ al inicio). 'Chicken' = pollo (con sonido /tʃ/ como 'ch'). La diferencia está en la primera consonante.",
    ejemplos: [
      { en: "Kitchen → /ˈkɪtʃɪn/", es: "Cocina (empieza con /k/)" },
      { en: "Chicken → /ˈtʃɪkɪn/", es: "Pollo (empieza con /tʃ/)" },
      { en: "The kitchen is busy", es: "La cocina está ocupada" },
      { en: "I'll have the chicken", es: "Voy a pedir el pollo" }
    ],
    errores: [{ mal: "Pedir 'kitchen' en el restaurante", bien: "Pedir 'chicken'", razon: "Kitchen = cocina. Chicken = pollo. La diferencia está en la primera consonante: /k/ vs /tʃ/." }],
    regla: "REGLA: KITCHEN = /ˈkɪtʃɪn/ (cocina, empieza con K). CHICKEN = /ˈtʃɪkɪn/ (pollo, empieza con CH).",
    relacionados: [{ palabra: "chef", nota: "chef (cocinero) se pronuncia /ʃef/" }],
    quiz: [
      { q: "¿Qué significa 'kitchen'?", opciones: ["Pollo", "Cocina", "Cocinero"], correcta: 1, exp: "Kitchen = cocina" },
      { q: "¿Qué significa 'chicken'?", opciones: ["Cocina", "Pollo", "Cocinero"], correcta: 1, exp: "Chicken = pollo" },
      { q: "¿Cuál empieza con sonido /k/?", opciones: ["Chicken", "Kitchen", "Ambos"], correcta: 1, exp: "Kitchen = /k/, Chicken = /tʃ/" }
    ]
  },
  { id: "sound_11", tema: "sonidos_parecidos", titulo: "Desert vs Dessert", subtitulo: "Desierto vs postre",
    explicacion: "'Desert' (desierto) tiene una 's' con sonido /z/. 'Dessert' (postre) tiene doble 's' con sonido /s/ sorda. La diferencia está en la 's' y en el acento: dessert acentúa la segunda sílaba.",
    ejemplos: [
      { en: "Desert → /ˈdezərt/", es: "Desierto (s sonora /z/, acento en 1ra sílaba)" },
      { en: "Dessert → /dɪˈzɜːrt/", es: "Postre (s sorda /s/, acento en 2da sílaba)" },
      { en: "The desert is hot", es: "El desierto es caluroso" },
      { en: "Would you like dessert?", es: "¿Desea postre?" }
    ],
    errores: [{ mal: "Pedir 'desert' en el restaurante", bien: "Pedir 'dessert'", razon: "Desert = desierto. Dessert = postre. La doble 's' y el acento cambian el significado." }],
    regla: "REGLA: DESERT = /ˈdezərt/ (desierto, una s, acento en 1ra). DESSERT = /dɪˈzɜːrt/ (postre, doble s, acento en 2da).",
    relacionados: [{ palabra: "desert (verbo)", nota: "abandonar (/dɪˈzɜːrt/)" }],
    quiz: [
      { q: "¿Qué significa 'desert'?", opciones: ["Postre", "Desierto", "Abandonar"], correcta: 1, exp: "Desert = desierto" },
      { q: "¿Qué significa 'dessert'?", opciones: ["Desierto", "Postre", "Abandonar"], correcta: 1, exp: "Dessert = postre" },
      { q: "¿Cuál tiene acento en la segunda sílaba?", opciones: ["Desert", "Dessert", "Ambos"], correcta: 1, exp: "Dessert = /dɪˈzɜːrt/" }
    ]
  },
  { id: "sound_12", tema: "sonidos_parecidos", titulo: "Soup vs Soap", subtitulo: "Sopa vs jabón",
    explicacion: "Muy relevante en habitaciones y restaurantes. 'Soup' = sopa (vocal /uː/ larga). 'Soap' = jabón (vocal /oʊ/ como 'ou'). La diferencia está en la vocal.",
    ejemplos: [
      { en: "Soup → /suːp/", es: "Sopa (vocal /uː/ larga)" },
      { en: "Soap → /soʊp/", es: "Jabón (vocal /oʊ/)" },
      { en: "I'd like some soup", es: "Quisiera sopa" },
      { en: "I need soap", es: "Necesito jabón" }
    ],
    errores: [{ mal: "Pedir 'soap' en el restaurante", bien: "Pedir 'soup'", razon: "Soup = sopa (/suːp/). Soap = jabón (/soʊp/). La vocal cambia completamente el significado." }],
    regla: "REGLA: SOUP = /suːp/ (sopa, vocal 'u' larga). SOAP = /soʊp/ (jabón, vocal 'o' como 'ou').",
    relacionados: [{ palabra: "shampoo", nota: "champú (/ʃæmˈpuː/)" }],
    quiz: [
      { q: "¿Qué significa 'soup'?", opciones: ["Jabón", "Sopa", "Champú"], correcta: 1, exp: "Soup = sopa" },
      { q: "¿Qué significa 'soap'?", opciones: ["Sopa", "Jabón", "Champú"], correcta: 1, exp: "Soap = jabón" }
    ]
  },
  { id: "sound_13", tema: "sonidos_parecidos", titulo: "Maid vs Made", subtitulo: "Camarera vs hecho",
    explicacion: "En un hotel, 'maid' (camarera) es una palabra que usarás mucho. 'Made' (hecho) es el pasado de 'make'. Suenan exactamente igual (/meɪd/) pero significan cosas muy diferentes.",
    ejemplos: [
      { en: "Maid → /meɪd/", es: "Camarera" },
      { en: "Made → /meɪd/", es: "Hecho (pasado de make)" },
      { en: "The maid cleaned the room", es: "La camarera limpió la habitación" },
      { en: "I made the bed", es: "Hice la cama" }
    ],
    errores: [{ mal: "Confundir 'maid' con 'made' en una frase", bien: "El contexto aclara: 'The maid made the bed'", razon: "Son homófonos (suenan igual). Solo el contexto y la ortografía los distinguen." }],
    regla: "REGLA: MAID = camarera (sustantivo). MADE = hecho (verbo). Suenan igual (/meɪd/) pero el contexto los distingue.",
    relacionados: [{ palabra: "housekeeping", nota: "departamento de camareras" }],
    quiz: [
      { q: "¿Qué significa 'maid'?", opciones: ["Hecho", "Camarera", "Cama"], correcta: 1, exp: "Maid = camarera" },
      { q: "¿Qué significa 'made'?", opciones: ["Camarera", "Hecho", "Cama"], correcta: 1, exp: "Made = hecho" }
    ]
  },
  { id: "sound_14", tema: "sonidos_parecidos", titulo: "La 'e' protética: Station vs Estation", subtitulo: "El error de añadir 'e' al inicio",
    explicacion: "En español ninguna palabra empieza con 's' + consonante, así que los hispanohablantes añaden una 'e' al inicio: 'estation', 'estreet', 'Espain'. En inglés la 's' va sola, como un silbido.",
    ejemplos: [
      { en: "Station → /ˈsteɪʃən/", es: "Estación (NO 'estation')" },
      { en: "Street → /striːt/", es: "Calle (NO 'estreet')" },
      { en: "Spain → /speɪn/", es: "España (NO 'Espain')" },
      { en: "Stop → /stɑːp/", es: "Parar (NO 'estop')" }
    ],
    errores: [{ mal: "Decir 'estation' en vez de 'station'", bien: "Station (s sin e)", razon: "En inglés la 's' inicial va sola. No se añade 'e'." }],
    regla: "REGLA: palabras que empiezan con S + consonante (st, sp, sk, sm, sn, sl) NO llevan 'e' al inicio. Station, street, Spain, stop.",
    relacionados: [{ palabra: "school", nota: "escuela (/skuːl/, NO 'eschool')" }],
    quiz: [
      { q: "¿Cómo se dice 'estación' en inglés?", opciones: ["Estation", "Station", "Estation"], correcta: 1, exp: "Station = /ˈsteɪʃən/" },
      { q: "¿Cómo se dice 'calle' en inglés?", opciones: ["Estreet", "Street", "Estret"], correcta: 1, exp: "Street = /striːt/" }
    ]
  }
]);
