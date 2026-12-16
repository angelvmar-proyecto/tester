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

// ============ TEMA 12: VERBOS MODALES ============
window.db_learn.push(...[
  { id: "modal_01", tema: "modales", titulo: "Can / Can't: habilidad y permiso", subtitulo: "El modal más usado en atención al cliente",
    explicacion: "'Can' se usa para habilidad (poder hacer algo) y para pedir permiso. Después de 'can' el verbo va SIN 'to' (nunca 'I can to go'). Es el modal más usado en atención al cliente.",
    ejemplos: [
      { en: "Can you help me?", es: "¿Puede ayudarme?" },
      { en: "I can speak English", es: "Puedo hablar inglés" },
      { en: "Can I see your ID?", es: "¿Puedo ver su identificación?" },
      { en: "I can't come tomorrow", es: "No puedo venir mañana" },
      { en: "Can I help you?", es: "¿Puedo ayudarle?" }
    ],
    errores: [{ mal: "I can to speak English", bien: "I can speak English", razon: "Los modales (can, could, should, will) NUNCA llevan 'to' después." }],
    regla: "REGLA: can/can't + verbo base (SIN 'to'). 'Can' para habilidad o permiso. 'Can't' = no poder.",
    relacionados: [{ palabra: "could", nota: "forma más educada de 'can' (¿podría?)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["Can you to help me?", "Can you help me?", "Can you helping me?"], correcta: 1, exp: "Can + verbo base sin 'to'" },
      { q: "¿Qué significa 'Can I see your ID?'", opciones: ["¿Ves mi ID?", "¿Puedo ver su ID?", "¿Dame tu ID?"], correcta: 1, exp: "Can I = ¿puedo?" }
    ]
  },
  { id: "modal_02", tema: "modales", titulo: "Could: cortesía y pasado", subtitulo: "La versión educada de 'can'",
    explicacion: "'Could' es la forma cortés de 'can' y también el pasado de 'can'. En hotelería es MUY importante para hacer peticiones educadas: 'Could you help me?' suena mejor que 'Can you help me?'.",
    ejemplos: [
      { en: "Could you help me, please?", es: "¿Podría ayudarme, por favor?" },
      { en: "Could I have the menu?", es: "¿Podría traerme el menú?" },
      { en: "I couldn't sleep last night", es: "No pude dormir anoche (pasado)" },
      { en: "Could you repeat that?", es: "¿Podría repetir eso?" }
    ],
    errores: [{ mal: "Could you to help me?", bien: "Could you help me?", razon: "Igual que 'can', 'could' NO lleva 'to' después." }],
    regla: "REGLA: could + verbo base (SIN 'to'). Más educado que 'can'. Pasado de 'can' cuando hablas de habilidad pasada.",
    relacionados: [{ palabra: "would", nota: "otro modal de cortesía: 'Would you like...?'" }],
    quiz: [
      { q: "¿Cuál es más educado?", opciones: ["Can you help me?", "Could you help me?", "Both are equal"], correcta: 1, exp: "Could es más cortés" },
      { q: "¿Qué significa 'I couldn't sleep'?", opciones: ["No duermo", "No pude dormir", "No dormiré"], correcta: 1, exp: "Couldn't = pasado de can't" }
    ]
  },
  { id: "modal_03", tema: "modales", titulo: "Should: deberías", subtitulo: "Consejos y recomendaciones",
    explicacion: "'Should' se usa para dar consejos o recomendaciones (deberías). Es más suave que 'must' (deber obligatorio). Muy útil en atención al cliente: 'You should try...'.",
    ejemplos: [
      { en: "You should try our tequila", es: "Deberías probar nuestro tequila" },
      { en: "You shouldn't worry", es: "No deberías preocuparte" },
      { en: "Should I call a taxi?", es: "¿Debería llamar un taxi?" },
      { en: "You should see a doctor", es: "Deberías ver a un médico" }
    ],
    errores: [{ mal: "You should to see a doctor", bien: "You should see a doctor", razon: "'Should' no lleva 'to'." }],
    regla: "REGLA: should + verbo base (SIN 'to'). 'Should' = deberías (consejo). 'Shouldn't' = no deberías.",
    relacionados: [{ palabra: "must", nota: "obligación más fuerte (debes)" }, { palabra: "had better", nota: "más fuerte que should" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["You should to rest", "You should rest", "You should resting"], correcta: 1, exp: "Should + verbo base" },
      { q: "¿Qué significa 'Should I call a taxi?'", opciones: ["¿Llamé un taxi?", "¿Debería llamar un taxi?", "¿Llamo taxis?"], correcta: 1, exp: "Should I = ¿debería?" }
    ]
  },
  { id: "modal_04", tema: "modales", titulo: "Must / Mustn't: obligación fuerte", subtitulo: "Lo que es obligatorio",
    explicacion: "'Must' expresa obligación fuerte (deber, tener que). 'Mustn't' significa 'prohibido' (NO 'no deber'). Cuidado: 'mustn't' es muy diferente a 'don't have to'.",
    ejemplos: [
      { en: "You must show your passport", es: "Debe mostrar su pasaporte" },
      { en: "You mustn't smoke here", es: "Está prohibido fumar aquí" },
      { en: "I must go now", es: "Debo irme ahora" },
      { en: "Passengers must fasten their seatbelt", es: "Los pasajeros deben abrocharse el cinturón" }
    ],
    errores: [{ mal: "You mustn't pay (queriendo decir 'no tienes que pagar')", bien: "You don't have to pay", razon: "'Mustn't' = prohibido. 'Don't have to' = no es necesario." }],
    regla: "REGLA: must + verbo base = debes (obligación). mustn't + verbo base = prohibido. NO confundir con 'don't have to' (no es necesario).",
    relacionados: [{ palabra: "mustn't", nota: "prohibido" }, { palabra: "don't have to", nota: "no es necesario" }],
    quiz: [
      { q: "¿Qué significa 'You mustn't smoke here'?", opciones: ["No tienes que fumar aquí", "Está prohibido fumar aquí", "Puedes fumar aquí"], correcta: 1, exp: "Mustn't = prohibido" },
      { q: "¿Cómo se dice 'no tienes que pagar' (no es necesario)?", opciones: ["You mustn't pay", "You don't have to pay", "You can't pay"], correcta: 1, exp: "Don't have to = no es necesario" }
    ]
  },
  { id: "modal_05", tema: "modales", titulo: "May / Might: posibilidad", subtitulo: "Quizás, tal vez",
    explicacion: "'May' y 'might' expresan posibilidad (puede que, quizás). 'May' es un poco más formal y también se usa para pedir permiso formal. 'Might' es más incierto (menos probable).",
    ejemplos: [
      { en: "It may rain later", es: "Puede que llueva más tarde" },
      { en: "May I come in?", es: "¿Puedo pasar? (formal)" },
      { en: "She might be late", es: "Puede que ella llegue tarde" },
      { en: "Might I suggest something?", es: "¿Podría sugerir algo? (muy formal)" }
    ],
    errores: [{ mal: "It may to rain", bien: "It may rain", razon: "'May/might' no llevan 'to'." }],
    regla: "REGLA: may/might + verbo base (SIN 'to'). May = posibilidad (más formal) o permiso formal. Might = posibilidad menos segura.",
    relacionados: [{ palabra: "maybe", nota: "quizás (adverbio)" }, { palabra: "perhaps", nota: "tal vez (adverbio)" }],
    quiz: [
      { q: "¿Qué significa 'It may rain'?", opciones: ["Está lloviendo", "Puede que llueva", "Va a llover seguro"], correcta: 1, exp: "May = posibilidad" },
      { q: "¿Cuál es más formal para pedir permiso?", opciones: ["Can I come in?", "May I come in?", "Might I come in?"], correcta: 2, exp: "Might I = muy formal" }
    ]
  }
]);

// ============ TEMA 13: CUANTIFICADORES ============
window.db_learn.push(...[
  { id: "cuant_01", tema: "cuantificadores", titulo: "Much vs Many: incontable vs contable", subtitulo: "El error más común con cantidades",
    explicacion: "'Much' se usa con sustantivos INCONTABLES (water, money, time, information). 'Many' se usa con CONTABLES (books, people, cars, rooms). En positivo se prefiere 'a lot of'.",
    ejemplos: [
      { en: "How much water?", es: "¿Cuánta agua?" },
      { en: "How many rooms?", es: "¿Cuántas habitaciones?" },
      { en: "I don't have much time", es: "No tengo mucho tiempo" },
      { en: "There are many people", es: "Hay muchas personas" },
      { en: "A lot of money", es: "Mucho dinero (positivo)" }
    ],
    errores: [{ mal: "How many money?", bien: "How much money?", razon: "'Money' es incontable, se usa 'much'. 'How many' solo con contables." }],
    regla: "REGLA: MUCH + incontable (water, money, time). MANY + contable (books, rooms, people). En positivo se usa 'a lot of' con ambos.",
    relacionados: [{ palabra: "a lot of", nota: "mucho/muchos (positivo, ambos)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["How many money?", "How much money?", "Both"], correcta: 1, exp: "Money es incontable → much" },
      { q: "¿Cuál es correcto?", opciones: ["How much rooms?", "How many rooms?", "Both"], correcta: 1, exp: "Rooms es contable → many" }
    ]
  },
  { id: "cuant_02", tema: "cuantificadores", titulo: "Few vs A few / Little vs A little", subtitulo: "La gran diferencia de una sola 'a'",
    explicacion: "Esta es una de las trampas más grandes del inglés: 'few' = casi ninguno (negativo), 'a few' = algunos (positivo). Lo mismo con 'little' = casi nada vs 'a little' = un poco.",
    ejemplos: [
      { en: "I have few friends", es: "Tengo pocos amigos (casi ninguno)" },
      { en: "I have a few friends", es: "Tengo algunos amigos (positivo)" },
      { en: "There's little water", es: "Hay poca agua (casi nada)" },
      { en: "There's a little water", es: "Hay un poco de agua" }
    ],
    errores: [{ mal: "I have a few friends (queriendo decir 'casi ninguno')", bien: "I have few friends", razon: "La 'a' cambia el significado: 'few' = casi ninguno, 'a few' = algunos." }],
    regla: "REGLA: FEW/LITTLE = casi ninguno (negativo). A FEW/A LITTLE = algunos/un poco (positivo). 'Few/little' con incontable 'little', con contable 'few'.",
    relacionados: [{ palabra: "quite a few", nota: "bastantes (positivo)" }, { palabra: "only a few", nota: "solo unos pocos" }],
    quiz: [
      { q: "¿Qué significa 'I have few friends'?", opciones: ["Tengo algunos amigos", "Tengo pocos amigos (casi ninguno)", "Tengo muchos amigos"], correcta: 1, exp: "Few = casi ninguno" },
      { q: "¿Cómo se dice 'tengo un poco de dinero'?", opciones: ["I have little money", "I have a little money", "I have few money"], correcta: 1, exp: "A little = un poco" }
    ]
  },
  { id: "cuant_03", tema: "cuantificadores", titulo: "Some vs Any", subtitulo: "Afirmativo vs negativo/pregunta",
    explicacion: "'Some' se usa en oraciones afirmativas. 'Any' se usa en negativas y preguntas. Pero hay excepciones: en preguntas que ofrecen algo se usa 'some' (Would you like some coffee?).",
    ejemplos: [
      { en: "I have some water", es: "Tengo algo de agua (afirmativo)" },
      { en: "I don't have any water", es: "No tengo nada de agua (negativo)" },
      { en: "Do you have any questions?", es: "¿Tienes alguna pregunta?" },
      { en: "Would you like some coffee?", es: "¿Quieres café? (ofrecimiento)" }
    ],
    errores: [{ mal: "Would you like any coffee?", bien: "Would you like some coffee?", razon: "En ofrecimientos se usa 'some', no 'any'." }],
    regla: "REGLA: SOME = afirmativas. ANY = negativas y preguntas. EXCEPCIÓN: en ofrecimientos ('Would you like some...?') se usa 'some'.",
    relacionados: [{ palabra: "something", nota: "algo (afirmativo)" }, { palabra: "anything", nota: "algo/nada (negativo/pregunta)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I don't have some money", "I don't have any money", "Both"], correcta: 1, exp: "Negativo → any" },
      { q: "¿Cuál es correcto?", opciones: ["Would you like any coffee?", "Would you like some coffee?", "Both"], correcta: 1, exp: "Ofrecimiento → some" }
    ]
  },
  { id: "cuant_04", tema: "cuantificadores", titulo: "Too / Enough / Very", subtitulo: "Exceso, suficiente, muy",
    explicacion: "'Too' = demasiado (negativo). 'Enough' = suficiente. 'Very' = muy (con adjetivos). El orden es importante: 'too' va ANTES del adjetivo, 'enough' va DESPUÉS.",
    ejemplos: [
      { en: "It's too expensive", es: "Es demasiado caro" },
      { en: "It's cheap enough", es: "Es suficientemente barato" },
      { en: "It's very expensive", es: "Es muy caro" },
      { en: "I don't have enough money", es: "No tengo suficiente dinero" }
    ],
    errores: [{ mal: "It's enough cheap", bien: "It's cheap enough", razon: "'Enough' va DESPUÉS del adjetivo. 'Too' va ANTES." }],
    regla: "REGLA: TOO + adjetivo (too expensive). ADJETIVO + ENOUGH (cheap enough). VERY + adjetivo (very expensive).",
    relacionados: [{ palabra: "too many / too much", nota: "demasiados / demasiado" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["It's enough cheap", "It's cheap enough", "It's too cheap"], correcta: 1, exp: "Enough va después del adjetivo" },
      { q: "¿Qué significa 'too expensive'?", opciones: ["Muy caro", "Demasiado caro", "Barato"], correcta: 1, exp: "Too = demasiado" }
    ]
  }
]);

// ============ TEMA 14: ADVERBIOS DE TIEMPO ============
window.db_learn.push(...[
  { id: "adv_01", tema: "adverbios_tiempo", titulo: "Already / Yet: ya / todavía no", subtitulo: "La posición en la oración importa",
    explicacion: "'Already' (ya) se usa en afirmativas. 'Yet' (todavía no) se usa en negativas y preguntas. La posición es clave: 'already' va entre auxiliar y verbo, 'yet' va al final.",
    ejemplos: [
      { en: "I've already finished", es: "Ya he terminado" },
      { en: "I haven't finished yet", es: "Todavía no he terminado" },
      { en: "Have you finished yet?", es: "¿Ya has terminado?" },
      { en: "She's already left", es: "Ella ya se fue" }
    ],
    errores: [{ mal: "I have finished already", bien: "I've already finished", razon: "'Already' suele ir entre auxiliar y verbo. Aunque al final también es aceptable." }],
    regla: "REGLA: ALREADY = ya (afirmativas, entre auxiliar y verbo). YET = todavía (negativas/preguntas, al final).",
    relacionados: [{ palabra: "just", nota: "acabar de (I've just arrived)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I haven't finished already", "I haven't finished yet", "I haven't yet finished"], correcta: 1, exp: "Negativas con present perfect → yet al final" },
      { q: "¿Cuál es correcto?", opciones: ["I've already finished", "I've finished already", "Both are correct"], correcta: 2, exp: "Ambos son correctos, aunque 'already' entre auxiliar y verbo es más común" }
    ]
  },
  { id: "adv_02", tema: "adverbios_tiempo", titulo: "Still: todavía (continuo)", subtitulo: "Algo que continúa",
    explicacion: "'Still' (todavía, aún) se usa para acciones que continúan. Se diferencia de 'yet' porque 'still' es positivo (sigue pasando) y 'yet' es negativo (no ha pasado).",
    ejemplos: [
      { en: "I'm still waiting", es: "Todavía estoy esperando" },
      { en: "She still works here", es: "Ella todavía trabaja aquí" },
      { en: "Are you still there?", es: "¿Sigues ahí?" },
      { en: "It's still raining", es: "Todavía está lloviendo" }
    ],
    errores: [{ mal: "I still haven't finished", bien: "I still haven't finished (correcto - énfasis)", razon: "'Still' + negativa = todavía no (con énfasis). Ambas son posibles." }],
    regla: "REGLA: STILL = todavía/aún (positivo). Posición: antes del verbo principal, después del auxiliar. Se usa para algo que continúa.",
    relacionados: [{ palabra: "still", nota: "todavía (positivo)" }, { palabra: "yet", nota: "todavía (negativo)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I'm waiting still", "I'm still waiting", "I still wait"], correcta: 1, exp: "Still va antes del verbo principal" },
      { q: "¿Cuál significa 'todavía trabaja aquí'?", opciones: ["She still works here", "She works yet here", "She yet works here"], correcta: 0, exp: "Still = todavía (positivo)" }
    ]
  },
  { id: "adv_03", tema: "adverbios_tiempo", titulo: "Just: acabar de / solo", subtitulo: "Dos significados importantes",
    explicacion: "'Just' puede significar 'acabar de' (con present perfect) o 'solo/solamente' según el contexto. Muy usado en inglés cotidiano.",
    ejemplos: [
      { en: "I've just arrived", es: "Acabo de llegar" },
      { en: "Just a moment, please", es: "Solo un momento, por favor" },
      { en: "She's just left", es: "Ella acaba de salir" },
      { en: "It's just a suggestion", es: "Es solo una sugerencia" }
    ],
    errores: [{ mal: "I just arrived (ambiguo)", bien: "I've just arrived (acabo de llegar)", razon: "Con present perfect 'have just' = acabar de. Sin 'have' = solo/únicamente." }],
    regla: "REGLA: HAVE JUST + participio = acabar de. JUST = solo/solamente (sin have).",
    relacionados: [{ palabra: "just now", nota: "ahora mismo" }],
    quiz: [
      { q: "¿Qué significa 'I've just arrived'?", opciones: ["Solo llegué", "Acabo de llegar", "Llegaré pronto"], correcta: 1, exp: "Have just + participio = acabar de" },
      { q: "¿Qué significa 'Just a moment'?", opciones: ["Acabo de llegar", "Solo un momento", "Hace un momento"], correcta: 1, exp: "Just = solo/solamente" }
    ]
  },
  { id: "adv_04", tema: "adverbios_tiempo", titulo: "Ever / Never: alguna vez / nunca", subtitulo: "Experiencias de vida",
    explicacion: "'Ever' (alguna vez) se usa en preguntas. 'Never' (nunca) se usa en afirmativas (con negación implícita). Muy usado con present perfect para experiencias.",
    ejemplos: [
      { en: "Have you ever been to Mexico?", es: "¿Alguna vez has estado en México?" },
      { en: "I've never been there", es: "Nunca he estado allí" },
      { en: "It's the best I've ever had", es: "Es lo mejor que he tenido" },
      { en: "I never drink coffee", es: "Nunca tomo café" }
    ],
    errores: [{ mal: "I haven't ever been there", bien: "I've never been there", razon: "En inglés preferimos 'never' (una sola palabra) en lugar de 'haven't ever'." }],
    regla: "REGLA: EVER = alguna vez (preguntas). NEVER = nunca (afirmativas con negación implícita). Con present perfect para experiencias.",
    relacionados: [{ palabra: "never", nota: "nunca" }, { palabra: "ever", nota: "alguna vez" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["Have you been ever to Cancún?", "Have you ever been to Cancún?", "Did you ever been to Cancún?"], correcta: 1, exp: "Ever va después del auxiliar" },
      { q: "¿Cuál es correcto?", opciones: ["I haven't ever been there", "I've never been there", "Both are correct"], correcta: 2, exp: "Ambos son correctos, 'never' es más común" }
    ]
  }
]);

// ============ TEMA 15: GERUNDIO VS INFINITIVO ============
window.db_learn.push(...[
  { id: "ger_01", tema: "gerundio_infinitivo", titulo: "Cuándo usar -ing o 'to'", subtitulo: "El infierno de los hispanohablantes",
    explicacion: "En español se usa el infinitivo (-ar, -er, -ir) después de preposiciones o verbos. En inglés depende del verbo: algunos van con -ing (gerundio) y otros con 'to' (infinitivo). Hay que memorizarlos.",
    ejemplos: [
      { en: "I enjoy reading", es: "Disfruto leer (-ing)" },
      { en: "I want to go", es: "Quiero ir (to)" },
      { en: "I'm thinking of buying", es: "Estoy pensando en comprar (-ing)" },
      { en: "I need to work", es: "Necesito trabajar (to)" }
    ],
    errores: [{ mal: "I enjoy to read", bien: "I enjoy reading", razon: "'Enjoy' siempre va con -ing (enjoy reading, enjoy eating)." }],
    regla: "REGLA: los verbos se dividen en dos grupos: los que van con -ing (enjoy, finish, avoid, consider, mind) y los que van con 'to' (want, need, decide, plan, hope).",
    relacionados: [{ palabra: "after / before / without", nota: "preposiciones van con -ing (after eating)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I enjoy to read", "I enjoy reading", "Both"], correcta: 1, exp: "Enjoy + -ing" },
      { q: "¿Cuál es correcto?", opciones: ["I want going", "I want to go", "Both"], correcta: 1, exp: "Want + to" }
    ]
  },
  { id: "ger_02", tema: "gerundio_infinitivo", titulo: "Verbos que van con -ing (gerundio)", subtitulo: "Los más comunes",
    explicacion: "Estos verbos SIEMPRE van seguidos de gerundio (-ing): enjoy, finish, avoid, consider, mind, suggest, recommend, keep, practice, imagine. Hay que memorizarlos.",
    ejemplos: [
      { en: "I enjoy cooking", es: "Disfruto cocinar" },
      { en: "Have you finished eating?", es: "¿Has terminado de comer?" },
      { en: "Avoid driving in rush hour", es: "Evita conducir en hora pico" },
      { en: "I don't mind waiting", es: "No me importa esperar" },
      { en: "I suggest going early", es: "Sugiero ir temprano" }
    ],
    errores: [{ mal: "I finished to eat", bien: "I finished eating", razon: "'Finish' va con -ing, no con 'to'." }],
    regla: "REGLA: verbos con -ing: enjoy, finish, avoid, consider, mind, suggest, recommend, keep, practice, imagine, miss, deny.",
    relacionados: [{ palabra: "look forward to", nota: "va con -ing: 'look forward to seeing you'" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I finished to eat", "I finished eating", "Both"], correcta: 1, exp: "Finish + -ing" },
      { q: "¿Cuál es correcto?", opciones: ["I suggest to go early", "I suggest going early", "Both"], correcta: 1, exp: "Suggest + -ing" }
    ]
  },
  { id: "ger_03", tema: "gerundio_infinitivo", titulo: "Verbos que van con 'to' (infinitivo)", subtitulo: "Los más comunes",
    explicacion: "Estos verbos van seguidos de infinitivo con 'to': want, need, decide, plan, hope, promise, agree, refuse, offer, learn, expect. Son los más intuitivos para hispanohablantes.",
    ejemplos: [
      { en: "I want to travel", es: "Quiero viajar" },
      { en: "I need to sleep", es: "Necesito dormir" },
      { en: "We decided to stay", es: "Decidimos quedarnos" },
      { en: "She promised to help", es: "Ella prometió ayudar" },
      { en: "I learned to swim", es: "Aprendí a nadar" }
    ],
    errores: [{ mal: "I want going", bien: "I want to go", razon: "'Want' va con 'to' (want to go)." }],
    regla: "REGLA: verbos con 'to': want, need, decide, plan, hope, promise, agree, refuse, offer, learn, expect, wish, would like.",
    relacionados: [{ palabra: "would like", nota: "would like to = me gustaría" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I want going home", "I want to go home", "Both"], correcta: 1, exp: "Want + to" },
      { q: "¿Cuál es correcto?", opciones: ["We decided staying", "We decided to stay", "Both"], correcta: 1, exp: "Decide + to" }
    ]
  },
  { id: "ger_04", tema: "gerundio_infinitivo", titulo: "Verbos con ambos (cambio de significado)", subtitulo: "El grupo más complicado",
    explicacion: "Algunos verbos (like, love, hate, remember, forget, stop, try) pueden ir con -ing o con 'to' pero cambian de significado. Este es el grupo más confuso.",
    ejemplos: [
      { en: "I stopped smoking", es: "Dejé de fumar (parar de hacerlo)" },
      { en: "I stopped to smoke", es: "Me detuve para fumar (parar para hacer algo)" },
      { en: "I remember locking the door", es: "Recuerdo haber cerrado la puerta (el recuerdo)" },
      { en: "I remembered to lock the door", es: "Me acordé de cerrar la puerta (la acción)" },
      { en: "I like reading", es: "Me gusta leer (en general)" },
      { en: "I like to read before bed", es: "Me gusta leer antes de dormir (hábito)" }
    ],
    errores: [{ mal: "I stopped to smoke (queriendo decir 'dejé de fumar')", bien: "I stopped smoking", razon: "Stop + -ing = dejar de. Stop + to = parar para." }],
    regla: "REGLA: STOP + -ing = dejar de. STOP + to = parar para. REMEMBER + -ing = recordar haber hecho. REMEMBER + to = acordarse de hacer.",
    relacionados: [{ palabra: "try", nota: "try + -ing = probar (experimentar), try + to = intentar" }],
    quiz: [
      { q: "¿Cuál significa 'dejé de fumar'?", opciones: ["I stopped to smoke", "I stopped smoking", "Both"], correcta: 1, exp: "Stop + -ing = dejar de" },
      { q: "¿Cuál significa 'me detuve para fumar'?", opciones: ["I stopped to smoke", "I stopped smoking", "Both"], correcta: 0, exp: "Stop + to = parar para" }
    ]
  },
  { id: "ger_05", tema: "gerundio_infinitivo", titulo: "Preposiciones + -ing", subtitulo: "Después de preposición SIEMPRE -ing",
    explicacion: "En inglés, después de CUALQUIER preposición (in, on, at, of, about, without, after, before, for), el verbo va en gerundio (-ing). En español, en cambio, se usa el infinitivo.",
    ejemplos: [
      { en: "After eating, we went out", es: "Después de comer, salimos" },
      { en: "I'm thinking about going", es: "Estoy pensando en ir" },
      { en: "Thank you for coming", es: "Gracias por venir" },
      { en: "Without saying anything", es: "Sin decir nada" },
      { en: "Before leaving, check your room", es: "Antes de salir, revisa tu habitación" }
    ],
    errores: [{ mal: "After eat", bien: "After eating", razon: "Después de preposición ('after'), el verbo va con -ing." }],
    regla: "REGLA: cualquier preposición (after, before, without, for, about, in, on, of) + verbo = -ing. NUNCA infinitivo.",
    relacionados: [{ palabra: "instead of", nota: "instead of going (en vez de ir)" }, { palabra: "look forward to", nota: "look forward to seeing you" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["After eat, we went out", "After eating, we went out", "Both"], correcta: 1, exp: "After + -ing" },
      { q: "¿Cuál es correcto?", opciones: ["Thank you for come", "Thank you for coming", "Both"], correcta: 1, exp: "For + -ing" }
    ]
  }
]);

// ============ TEMA 16: TAG QUESTIONS ============
window.db_learn.push(...[
  { id: "tag_01", tema: "tag_questions", titulo: "¿No es verdad? (isn't it?, aren't you?)", subtitulo: "El equivalente a '¿verdad?' en inglés",
    explicacion: "Los 'tag questions' son esas mini-preguntas al final de la oración. En español usamos '¿verdad?', '¿no?', '¿cierto?' pero en inglés se forma con el auxiliar opuesto + pronombre.",
    ejemplos: [
      { en: "You're from Mexico, aren't you?", es: "Eres de México, ¿verdad?" },
      { en: "It's hot today, isn't it?", es: "Hace calor hoy, ¿no?" },
      { en: "You like coffee, don't you?", es: "Te gusta el café, ¿cierto?" },
      { en: "She doesn't speak English, does she?", es: "Ella no habla inglés, ¿verdad?" }
    ],
    errores: [{ mal: "You're from Mexico, no?", bien: "You're from Mexico, aren't you?", razon: "En inglés se forma con el verbo auxiliar opuesto + pronombre, no con 'no?'" }],
    regla: "REGLA: oración afirmativa → tag negativo (isn't it, aren't you). oración negativa → tag positivo (is it, are you). Se usa el mismo auxiliar de la oración.",
    relacionados: [{ palabra: "right?", nota: "also possible: 'You're from Mexico, right?'" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["It's hot, no?", "It's hot, isn't it?", "It's hot, isn't?"], correcta: 1, exp: "Afirmativa → tag negativo" },
      { q: "¿Cuál es correcto?", opciones: ["She doesn't speak English, doesn't she?", "She doesn't speak English, does she?", "She doesn't speak English, no?"], correcta: 1, exp: "Negativa → tag positivo" }
    ]
  },
  { id: "tag_02", tema: "tag_questions", titulo: "Cómo elegir el auxiliar correcto", subtitulo: "El mismo que ya está en la oración",
    explicacion: "El auxiliar del tag se toma de la oración principal. Si la oración tiene 'is', el tag usa 'isn't' o 'is'. Si tiene 'can', el tag usa 'can' o 'can't'. Si es un verbo simple sin auxiliar, se usa 'do/does/did'.",
    ejemplos: [
      { en: "You are a waiter, aren't you?", es: "Eres mesero, ¿verdad?" },
      { en: "You can drive, can't you?", es: "Puedes conducir, ¿verdad?" },
      { en: "He likes tequila, doesn't he?", es: "Le gusta el tequila, ¿verdad?" },
      { en: "They went home, didn't they?", es: "Se fueron a casa, ¿verdad?" }
    ],
    errores: [{ mal: "He likes tequila, isn't he?", bien: "He likes tequila, doesn't he?", razon: "El auxiliar debe coincidir con el verbo de la oración principal." }],
    regla: "REGLA: mismo auxiliar de la oración (is → isn't, can → can't, have → haven't). Si no hay auxiliar, se usa do/does/did.",
    relacionados: [{ palabra: "did", nota: "para pasado simple: 'You went, didn't you?'" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["He likes tequila, isn't he?", "He likes tequila, doesn't he?", "He likes tequila, don't he?"], correcta: 1, exp: "Verbo simple → do/does" },
      { q: "¿Cuál es correcto?", opciones: ["They went home, did they?", "They went home, didn't they?", "They went home, weren't they?"], correcta: 1, exp: "Pasado simple → didn't" }
    ]
  },
  { id: "tag_03", tema: "tag_questions", titulo: "Entonación: pregunta o confirmación", subtitulo: "La entonación cambia el significado",
    explicacion: "La entonación del tag cambia completamente el significado: subiendo al final = pregunta real (no sabes la respuesta), bajando = confirmación (estás casi seguro).",
    ejemplos: [
      { en: "You're from Mexico ↗ aren't you? (↗ pregunta)", es: "Eres de México, ¿verdad? (no lo sabes)" },
      { en: "You're from Mexico ↘ aren't you? (↘ confirmación)", es: "Eres de México, ¿verdad? (estás seguro)" },
      { en: "It's hot today ↗ isn't it? (busca respuesta)", es: "Hace calor hoy, ¿no?" },
      { en: "Nice day ↘ isn't it? (conversación)", es: "Bonito día, ¿verdad?" }
    ],
    errores: [{ mal: "Usar entonación de pregunta siempre", bien: "Bajar en confirmaciones", razon: "Con entonación descendente el tag es una confirmación, no una pregunta." }],
    regla: "REGLA: entonación ↗ ascendente = pregunta real. Entonación ↘ descendente = confirmación (busca acuerdo).",
    relacionados: [{ palabra: "right?", nota: "más informal, siempre suena a pregunta" }],
    quiz: [
      { q: "Si alguien dice 'It's a beautiful day, isn't it? ↘', está:", opciones: ["Preguntando genuinamente", "Buscando confirmación/acuerdo", "Siendo sarcástico"], correcta: 1, exp: "Entonación descendente = confirmación" }
    ]
  }
]);

// ============ TEMA 17: REPORTED SPEECH ============
window.db_learn.push(...[
  { id: "rep_01", tema: "reported_speech", titulo: "Estilo directo vs indirecto", subtitulo: "Cómo contar lo que alguien dijo",
    explicacion: "Cuando reportas lo que alguien dijo, los tiempos verbales retroceden (backshift): presente → pasado, will → would, can → could. Los pronombres también cambian.",
    ejemplos: [
      { en: "He said, 'I'm tired'", es: "Él dijo: 'Estoy cansado' (directo)" },
      { en: "He said he was tired", es: "Él dijo que estaba cansado (indirecto)" },
      { en: "She said, 'I'll come'", es: "Ella dijo: 'Vendré'" },
      { en: "She said she would come", es: "Ella dijo que vendría" }
    ],
    errores: [{ mal: "He said he is tired", bien: "He said he was tired", razon: "En estilo indirecto, el tiempo verbal retrocede: is → was, will → would, can → could." }],
    regla: "REGLA: backshift (retroceso): present → past, past → past perfect, will → would, can → could, must → had to.",
    relacionados: [{ palabra: "told", nota: "told + persona: 'He told me he was tired'" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["He said he is tired", "He said he was tired", "Both"], correcta: 1, exp: "Backshift: is → was" },
      { q: "¿Cómo se reporta 'I'll come'?", opciones: ["She said she'll come", "She said she would come", "Both"], correcta: 1, exp: "Will → would" }
    ]
  },
  { id: "rep_02", tema: "reported_speech", titulo: "Say vs Tell: cuándo usar cada uno", subtitulo: "El error más común",
    explicacion: "'Tell' SIEMPRE necesita una persona (told me, told him). 'Say' NUNCA lleva persona directamente (said to me, dijo). El error 'he said me' es muy común en hispanohablantes.",
    ejemplos: [
      { en: "He told me the truth", es: "Él me dijo la verdad" },
      { en: "He said the truth (WRONG)", es: "❌ INCORRECTO" },
      { en: "She said to me that she was tired", es: "Ella me dijo que estaba cansada" },
      { en: "She told me she was tired", es: "Ella me dijo que estaba cansada (más natural)" }
    ],
    errores: [{ mal: "He said me the truth", bien: "He told me the truth", razon: "'Tell' necesita la persona directamente. 'Say' usa 'to me' o nada." }],
    regla: "REGLA: TELL + persona (told me, told him). SAY + to + persona (said to me) o solo (said the truth).",
    relacionados: [{ palabra: "ask", nota: "ask + persona: 'He asked me' (preguntar a alguien)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["He said me the truth", "He told me the truth", "Both"], correcta: 1, exp: "Tell + persona" },
      { q: "¿Cuál es correcto?", opciones: ["She said me she was tired", "She told me she was tired", "Both"], correcta: 1, exp: "Tell + persona" }
    ]
  },
  { id: "rep_03", tema: "reported_speech", titulo: "Preguntas reportadas", subtitulo: "Cómo reportar una pregunta",
    explicacion: "Para reportar una pregunta se usa 'asked' + if/whether (para preguntas cerradas) o el wh-word (para preguntas abiertas). El orden es afirmativo (sujeto + verbo), no interrogativo.",
    ejemplos: [
      { en: "He asked me if I was hungry", es: "Me preguntó si tenía hambre" },
      { en: "She asked me where I lived", es: "Ella me preguntó dónde vivía" },
      { en: "He asked, 'Are you coming?'", es: "Él preguntó: '¿Vienes?'" },
      { en: "He asked if I was coming", es: "Él preguntó si venía" }
    ],
    errores: [{ mal: "He asked me where did I live", bien: "He asked me where I lived", razon: "En preguntas reportadas el orden es afirmativo (sujeto + verbo), no interrogativo." }],
    regla: "REGLA: asked + if/whether + sujeto + verbo (preguntas cerradas). asked + wh-word + sujeto + verbo (preguntas abiertas). SIN do/did auxiliar.",
    relacionados: [{ palabra: "wanted to know", nota: "He wanted to know where I lived" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["He asked me where did I live", "He asked me where I lived", "Both"], correcta: 1, exp: "Orden afirmativo en reported speech" },
      { q: "¿Cuál es correcto?", opciones: ["He asked me if was I coming", "He asked me if I was coming", "Both"], correcta: 1, exp: "Sujeto + verbo" }
    ]
  },
  { id: "rep_04", tema: "reported_speech", titulo: "Cambios de pronombres y tiempo", subtitulo: "I → he/she, now → then, today → that day",
    explicacion: "Además del tiempo verbal, los pronombres y las palabras de tiempo cambian. 'I' → he/she, 'my' → his/her, 'now' → then, 'today' → that day, 'tomorrow' → the next day.",
    ejemplos: [
      { en: "'I'll see you tomorrow' → He said he would see me the next day", es: "Dijo que me vería al día siguiente" },
      { en: "'This is my house' → He said that was his house", es: "Dijo que esa era su casa" },
      { en: "'I'm here now' → He said he was there then", es: "Dijo que estaba ahí entonces" },
      { en: "'I love this place' → She said she loved that place", es: "Ella dijo que amaba ese lugar" }
    ],
    errores: [{ mal: "He said he'll see me tomorrow", bien: "He said he would see me the next day", razon: "'Tomorrow' cambia a 'the next day', 'here' a 'there', 'this' a 'that'." }],
    regla: "REGLA: I → he/she. my → his/her. now → then. today → that day. tomorrow → the next day. here → there. this → that. these → those.",
    relacionados: [{ palabra: "the following day", nota: "alternativa a 'the next day'" }],
    quiz: [
      { q: "¿Cómo se reporta 'I'll see you tomorrow'?", opciones: ["He said he'll see me tomorrow", "He said he would see me the next day", "Both"], correcta: 1, exp: "Will → would, tomorrow → the next day" },
      { q: "¿Cómo se reporta 'this is my house'?", opciones: ["He said this is my house", "He said that was his house", "He said this was my house"], correcta: 1, exp: "This → that, my → his" }
    ]
  }
]);

// ============ TEMA 18: VOZ PASIVA ============
window.db_learn.push(...[
  { id: "pasiva_01", tema: "voz_pasiva", titulo: "Voz activa vs voz pasiva", subtitulo: "El sujeto cambia de foco",
    explicacion: "En voz activa, el sujeto hace la acción. En voz pasiva, el objeto recibe la acción y se convierte en sujeto. Se forma con 'to be' + participio pasado.",
    ejemplos: [
      { en: "The chef cooks the food", es: "El chef cocina la comida (activa)" },
      { en: "The food is cooked by the chef", es: "La comida es cocinada por el chef (pasiva)" },
      { en: "They clean the rooms daily", es: "Limpian las habitaciones a diario (activa)" },
      { en: "The rooms are cleaned daily", es: "Las habitaciones son limpiadas a diario (pasiva)" }
    ],
    errores: [{ mal: "The food is cook by the chef", bien: "The food is cooked by the chef", razon: "En voz pasiva se usa el participio pasado (cooked), no el verbo base." }],
    regla: "REGLA: VOZ PASIVA = to be (is/are/was/were) + participio pasado + (by + agente). El objeto se convierte en sujeto.",
    relacionados: [{ palabra: "by", nota: "el agente va con 'by': 'cooked by the chef'" }],
    quiz: [
      { q: "¿Cuál es pasiva?", opciones: ["The chef cooks the food", "The food is cooked by the chef", "Both"], correcta: 1, exp: "To be + participio + by" },
      { q: "¿Cuál es correcto?", opciones: ["The room is clean daily", "The room is cleaned daily", "Both"], correcta: 1, exp: "To be + participio pasado" }
    ]
  },
  { id: "pasiva_02", tema: "voz_pasiva", titulo: "Pasiva sin agente (muy común)", subtitulo: "Cuando no importa quién hace la acción",
    explicacion: "En inglés se usa mucho la voz pasiva sin agente cuando no importa quién hace la acción, o cuando se habla de procesos, reglas o servicios. En español se usa la pasiva refleja ('se habla español').",
    ejemplos: [
      { en: "English is spoken here", es: "Aquí se habla inglés" },
      { en: "The hotel was built in 1990", es: "El hotel fue construido en 1990" },
      { en: "Breakfast is served from 7 to 11", es: "El desayuno se sirve de 7 a 11" },
      { en: "Credit cards are accepted", es: "Se aceptan tarjetas de crédito" }
    ],
    errores: [{ mal: "Here speaks English", bien: "English is spoken here", razon: "En español 'se habla inglés', pero en inglés se usa pasiva: 'English is spoken'." }],
    regla: "REGLA: para 'se habla/se sirve/se acepta', el inglés usa pasiva: 'is spoken/is served/is accepted'. El agente ('by') se omite cuando no importa.",
    relacionados: [{ palabra: "se habla", nota: "Spanish 'se habla' = 'is spoken'" }],
    quiz: [
      { q: "¿Cómo se dice 'aquí se habla inglés'?", opciones: ["Here speaks English", "English is spoken here", "English speaks here"], correcta: 1, exp: "Pasiva: 'is spoken'" },
      { q: "¿Cómo se dice 'se aceptan tarjetas'?", opciones: ["Cards accept", "Credit cards are accepted", "Both"], correcta: 1, exp: "Pasiva: 'are accepted'" }
    ]
  },
  { id: "pasiva_03", tema: "voz_pasiva", titulo: "Tiempos de la voz pasiva", subtitulo: "Pasado, presente, futuro, modales",
    explicacion: "La voz pasiva puede usarse en cualquier tiempo verbal. Solo se conjuga el verbo 'to be' y el participio pasado queda fijo.",
    ejemplos: [
      { en: "The room is cleaned every day", es: "La habitación se limpia cada día (presente)" },
      { en: "The room was cleaned yesterday", es: "La habitación se limpió ayer (pasado)" },
      { en: "The room will be cleaned tomorrow", es: "La habitación se limpiará mañana (futuro)" },
      { en: "The room must be cleaned", es: "La habitación debe ser limpiada (modal)" }
    ],
    errores: [{ mal: "The room was clean yesterday", bien: "The room was cleaned yesterday", razon: "Si es acción (alguien la limpió) se usa 'cleaned'. Si es estado (estaba limpia) se usa 'clean' (adjetivo)." }],
    regla: "REGLA: presente = is/are + participio. Pasado = was/were + participio. Futuro = will be + participio. Modales = must/can/should + be + participio.",
    relacionados: [{ palabra: "was cleaned", nota: "pasado: fue limpiada" }],
    quiz: [
      { q: "¿Cuál es futuro pasivo?", opciones: ["The room is cleaned", "The room will be cleaned", "The room was cleaned"], correcta: 1, exp: "Futuro: will be + participio" },
      { q: "¿Cuál es correcto?", opciones: ["The room must cleaned", "The room must be cleaned", "Both"], correcta: 1, exp: "Modal + be + participio" }
    ]
  }
]);

// ============ TEMA 19: VERBOS DE COMUNICACIÓN ============
window.db_learn.push(...[
  { id: "com_01", tema: "verbos_comunicacion", titulo: "Say vs Tell", subtitulo: "El error más persistente de los hispanohablantes",
    explicacion: "'Tell' SIEMPRE lleva persona (told me, told him, told Maria). 'Say' NO lleva persona directamente (se dice 'said to me' o solo 'said'). Esta es la regla que más cuesta a hispanohablantes.",
    ejemplos: [
      { en: "He told me the truth", es: "Él me dijo la verdad" },
      { en: "He said to me the truth (raro)", es: "Él me dijo la verdad (poco natural)" },
      { en: "She said she was tired", es: "Ella dijo que estaba cansada" },
      { en: "She told me she was tired", es: "Ella me dijo que estaba cansada (más natural)" },
      { en: "What did you say?", es: "¿Qué dijiste?" }
    ],
    errores: [{ mal: "He said me the truth", bien: "He told me the truth", razon: "'Tell' + persona (told me). 'Say' + to + persona o sin persona." }],
    regla: "REGLA: TELL + persona (told me, told him). SAY + to + persona (said to me) o sin persona (said). Nunca 'said me'.",
    relacionados: [{ palabra: "ask", nota: "ask + persona: 'He asked me' (preguntar a alguien)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["He said me the truth", "He told me the truth", "Both"], correcta: 1, exp: "Tell + persona" },
      { q: "¿Cuál es correcto?", opciones: ["She said she was tired", "She told she was tired", "Both"], correcta: 0, exp: "Say sin persona (o said to me)" }
    ]
  },
  { id: "com_02", tema: "verbos_comunicacion", titulo: "Speak vs Talk", subtitulo: "Hablar (idioma) vs conversar",
    explicacion: "'Speak' se usa para idiomas (speak English), situaciones formales (speak to the manager), o hablar en público. 'Talk' se usa para conversaciones informales (talk to a friend).",
    ejemplos: [
      { en: "I speak English and Spanish", es: "Hablo inglés y español" },
      { en: "Can I speak to the manager?", es: "¿Puedo hablar con el gerente? (formal)" },
      { en: "Let's talk about your trip", es: "Hablemos de tu viaje (informal)" },
      { en: "I need to talk to you", es: "Necesito hablar contigo (informal)" }
    ],
    errores: [{ mal: "I speak to my friend (informal)", bien: "I talk to my friend", razon: "'Speak' es más formal. 'Talk' es informal/conversación." }],
    regla: "REGLA: SPEAK + idioma (speak English), o formal (speak to the manager). TALK = conversar (informal). 'Talk to' o 'talk with'.",
    relacionados: [{ palabra: "talk to / talk with", nota: "talk to (EE.UU.), talk with (UK)" }],
    quiz: [
      { q: "¿Cuál usarías para 'hablo inglés'?", opciones: ["I talk English", "I speak English", "Both"], correcta: 1, exp: "Idioma → speak" },
      { q: "¿Cuál es más formal?", opciones: ["Can I talk to the manager?", "Can I speak to the manager?", "Both are equal"], correcta: 1, exp: "Speak es más formal" }
    ]
  },
  { id: "com_03", tema: "verbos_comunicacion", titulo: "Say / Tell / Speak / Talk en contexto", subtitulo: "Cuándo usar cada uno",
    explicacion: "En resumen: 'tell' lleva persona, 'say' no lleva persona (o lleva 'to'), 'speak' es formal o idioma, 'talk' es conversación informal. La regla es simple pero hay que memorizarla.",
    ejemplos: [
      { en: "He told me he was sick", es: "Él me dijo que estaba enfermo" },
      { en: "He said he was sick", es: "Él dijo que estaba enfermo" },
      { en: "She speaks three languages", es: "Ella habla tres idiomas" },
      { en: "We talked for two hours", es: "Conversamos por dos horas" }
    ],
    errores: [{ mal: "She talks English", bien: "She speaks English", razon: "Para idiomas se usa 'speak', no 'talk'." }],
    regla: "REGLA: TELL + persona. SAY (sin persona). SPEAK (idioma, formal). TALK (conversación, informal).",
    relacionados: [{ palabra: "communicate", nota: "comunicar (formal, ambos)" }],
    quiz: [
      { q: "¿Cuál es correcto para un idioma?", opciones: ["She talks English", "She speaks English", "Both"], correcta: 1, exp: "Idiomas → speak" },
      { q: "¿Cuál es correcto?", opciones: ["He told me the news", "He said me the news", "Both"], correcta: 0, exp: "Tell + persona" }
    ]
  },
  { id: "com_04", tema: "verbos_comunicacion", titulo: "Ask vs Question vs Request", subtitulo: "Preguntar, cuestionar, solicitar",
    explicacion: "'Ask' es la forma general de preguntar. 'Question' como verbo es cuestionar (dudar de algo). 'Request' es solicitar formalmente.",
    ejemplos: [
      { en: "I asked him a question", es: "Le hice una pregunta" },
      { en: "I questioned his decision", es: "Cuestioné su decisión" },
      { en: "I requested a late check-out", es: "Solicité un check-out tardío" },
      { en: "Can I ask you something?", es: "¿Puedo preguntarte algo?" }
    ],
    errores: [{ mal: "I asked him a question to him", bien: "I asked him a question", razon: "'Ask' puede llevar la persona directamente sin 'to'." }],
    regla: "REGLA: ASK + persona + pregunta (ask him a question). QUESTION = cuestionar. REQUEST = solicitar (formal).",
    relacionados: [{ palabra: "inquire", nota: "preguntar (formal)" }, { palabra: "beg", nota: "rogar" }],
    quiz: [
      { q: "¿Cuál significa 'pregunté'?", opciones: ["I questioned", "I asked", "I requested"], correcta: 1, exp: "Ask = preguntar" },
      { q: "¿Cuál significa 'cuestioné'?", opciones: ["I asked", "I questioned", "I requested"], correcta: 1, exp: "Question (verbo) = cuestionar" }
    ]
  }
]);

// ============ TEMA 20: USED TO VS BE USED TO ============
window.db_learn.push(...[
  { id: "used_01", tema: "used_to", titulo: "Used to: solía (pasado)", subtitulo: "Hábitos del pasado que ya no haces",
    explicacion: "'Used to' + verbo base describe un hábito del pasado que ya no haces o un estado que cambió. En español equivale a 'solía' o al pretérito imperfecto (antes hacía).",
    ejemplos: [
      { en: "I used to smoke", es: "Solía fumar (ya no fumo)" },
      { en: "She used to live in Cancún", es: "Ella solía vivir en Cancún" },
      { en: "We used to go to the beach every weekend", es: "Solíamos ir a la playa cada fin de semana" },
      { en: "I didn't use to like coffee", es: "Antes no me gustaba el café" }
    ],
    errores: [{ mal: "I use to smoke (presente)", bien: "I used to smoke (pasado)", razon: "En 'used to' del pasado se escribe con -d: 'used to'. Sin -d es presente (use to)." }],
    regla: "REGLA: USED TO + verbo base = solía (pasado que ya no es). Negativo: didn't use to. Pregunta: Did you use to...?",
    relacionados: [{ palabra: "would (past)", nota: "también para hábitos del pasado: 'I would go every summer'" }],
    quiz: [
      { q: "¿Qué significa 'I used to smoke'?", opciones: ["Fumo actualmente", "Solía fumar (ya no)", "Fumaré"], correcta: 1, exp: "Used to = pasado que ya no" },
      { q: "¿Cuál es correcto?", opciones: ["I use to smoke when I was young", "I used to smoke when I was young", "Both"], correcta: 1, exp: "Pasado → used to" }
    ]
  },
  { id: "used_02", tema: "used_to", titulo: "Be used to: estar acostumbrado a", subtitulo: "Adaptación presente",
    explicacion: "'Be used to' + verbo-ing (o sustantivo) significa 'estar acostumbrado a'. Es completamente diferente de 'used to' (solía). Este es el error más grande.",
    ejemplos: [
      { en: "I'm used to the heat", es: "Estoy acostumbrado al calor" },
      { en: "I'm used to working long hours", es: "Estoy acostumbrado a trabajar largas horas" },
      { en: "I'm not used to spicy food", es: "No estoy acostumbrado a la comida picante" },
      { en: "She got used to the humidity", es: "Ella se acostumbró a la humedad" }
    ],
    errores: [{ mal: "I'm used to work long hours", bien: "I'm used to working long hours", razon: "Después de 'used to' en 'be used to' se usa -ing (gerundio) o sustantivo, no verbo base." }],
    regla: "REGLA: BE USED TO + sustantivo o verbo-ing = estar acostumbrado a. GET USED TO = acostumbrarse.",
    relacionados: [{ palabra: "get used to", nota: "acostumbrarse (proceso)" }],
    quiz: [
      { q: "¿Qué significa 'I'm used to the heat'?", opciones: ["Solía estar en el calor", "Estoy acostumbrado al calor", "Voy a estar en el calor"], correcta: 1, exp: "Be used to = estar acostumbrado" },
      { q: "¿Cuál es correcto?", opciones: ["I'm used to work long hours", "I'm used to working long hours", "Both"], correcta: 1, exp: "Be used to + -ing" }
    ]
  },
  { id: "used_03", tema: "used_to", titulo: "Used to vs Would (comparación)", subtitulo: "Cuándo usar cada uno para hábitos pasados",
    explicacion: "'Used to' y 'would' pueden describir hábitos del pasado. 'Would' se usa para acciones repetidas (we would go), mientras 'used to' se usa para estados (used to be, used to have) y acciones.",
    ejemplos: [
      { en: "I used to live in Cancún", es: "Solía vivir en Cancún (estado)" },
      { en: "I would go to the beach every day", es: "Solía ir a la playa todos los días (acción repetida)" },
      { en: "I used to have a dog", es: "Solía tener un perro (estado)" },
      { en: "We would play on the beach", es: "Solíamos jugar en la playa (acción repetida)" }
    ],
    errores: [{ mal: "I would live in Cancún (queriendo decir 'vivía')", bien: "I used to live in Cancún", razon: "'Would' NO se usa con estados (be, have, live, etc.) en pasado. Solo acciones repetidas." }],
    regla: "REGLA: USED TO = estados + acciones. WOULD = solo acciones repetidas (no estados). 'Would' NO se usa con 'be, have, live, know, love' etc.",
    relacionados: [{ palabra: "used to", nota: "más versátil que 'would'" }],
    quiz: [
      { q: "¿Cuál es correcto para 'vivía en Cancún'?", opciones: ["I would live in Cancún", "I used to live in Cancún", "Both"], correcta: 1, exp: "Live es estado → solo used to" },
      { q: "¿Cuál es correcto para 'iba a la playa todos los días'?", opciones: ["I would go to the beach every day", "I used to go to the beach every day", "Both"], correcta: 2, exp: "Go es acción repetida → ambos" }
    ]
  }
]);

// ============ TEMA 21: MUST VS HAVE TO ============
window.db_learn.push(...[
  { id: "must_01", tema: "must_have_to", titulo: "Must vs Have to: obligación", subtitulo: "Diferencia sutil pero importante",
    explicacion: "'Must' expresa obligación INTERNA (tú decides, sientes que debes). 'Have to' expresa obligación EXTERNA (reglas, leyes, alguien te obliga). En español ambos son 'tener que'.",
    ejemplos: [
      { en: "I must finish this (yo decido)", es: "Debo terminar esto (obligación interna)" },
      { en: "I have to wear a uniform (regla del hotel)", es: "Tengo que usar uniforme (obligación externa)" },
      { en: "You must try the tequila (recomendación)", es: "Debes probar el tequila" },
      { en: "You have to show your passport (ley)", es: "Tienes que mostrar tu pasaporte" }
    ],
    errores: [{ mal: "Usar must siempre", bien: "Have to para reglas externas, must para obligaciones personales", razon: "En inglés la diferencia es importante: must = interno, have to = externo." }],
    regla: "REGLA: MUST = obligación interna (yo decido). HAVE TO = obligación externa (reglas, leyes, otros).",
    relacionados: [{ palabra: "should", nota: "consejo (deberías)" }],
    quiz: [
      { q: "Si es una REGLA del hotel, usas:", opciones: ["must", "have to", "should"], correcta: 1, exp: "Regla externa → have to" },
      { q: "Si es tu DECISIÓN personal, usas:", opciones: ["must", "have to", "should"], correcta: 0, exp: "Obligación interna → must" }
    ]
  },
  { id: "must_02", tema: "must_have_to", titulo: "Mustn't vs Don't have to", subtitulo: "Prohibido vs no es necesario",
    explicacion: "Esta es la diferencia más crítica: 'mustn't' = PROHIBIDO (no puedes). 'Don't have to' = NO ES NECESARIO (puedes hacerlo si quieres, pero no es obligatorio).",
    ejemplos: [
      { en: "You mustn't smoke here", es: "Está PROHIBIDO fumar aquí" },
      { en: "You don't have to smoke", es: "NO es necesario fumar (puedes no hacerlo)" },
      { en: "You mustn't park here", es: "NO puedes estacionar aquí (prohibido)" },
      { en: "You don't have to park there", es: "NO tienes que estacionar allí (puedes otro lugar)" }
    ],
    errores: [{ mal: "You mustn't pay (queriendo decir 'no tienes que pagar')", bien: "You don't have to pay", razon: "'Mustn't' = prohibido. 'Don't have to' = no es necesario." }],
    regla: "REGLA: MUSTN'T = PROHIBIDO (no puedes). DON'T HAVE TO = no es necesario (puedes si quieres).",
    relacionados: [{ palabra: "can't", nota: "no puedes (también prohibición)" }],
    quiz: [
      { q: "¿Qué significa 'You mustn't smoke here'?", opciones: ["No tienes que fumar aquí", "Está prohibido fumar aquí", "Puedes fumar"], correcta: 1, exp: "Mustn't = prohibido" },
      { q: "¿Cómo se dice 'no es necesario pagar'?", opciones: ["You mustn't pay", "You don't have to pay", "Both"], correcta: 1, exp: "Don't have to = no es necesario" }
    ]
  },
  { id: "must_03", tema: "must_have_to", titulo: "Must (deducción) vs Have to (obligación)", subtitulo: "Otro uso de must: deducir",
    explicacion: "'Must' también se usa para DEDUCIR (suposición lógica, como 'debe de ser'). 'Have to' NO se usa para deducciones.",
    ejemplos: [
      { en: "He must be tired (deducción)", es: "Debe estar cansado (deduzco)" },
      { en: "She must be the manager (deducción)", es: "Debe ser la gerente (deduzco)" },
      { en: "You must be hungry (deducción)", es: "Debes tener hambre (deduzco)" },
      { en: "He has to work today (obligación)", es: "Tiene que trabajar hoy (obligación)" }
    ],
    errores: [{ mal: "He has to be tired (deducción)", bien: "He must be tired (deducción)", razon: "Para deducciones se usa 'must', no 'have to'." }],
    regla: "REGLA: MUST = deducción (debe de ser) O obligación interna. HAVE TO = solo obligación externa. Para deducciones, SIEMPRE must.",
    relacionados: [{ palabra: "must be", nota: "debe de ser (deducción)" }],
    quiz: [
      { q: "¿Cuál es correcto para 'debe de estar cansado' (deducción)?", opciones: ["He has to be tired", "He must be tired", "Both"], correcta: 1, exp: "Deducción → must" },
      { q: "¿Cuál es correcto para 'tiene que trabajar' (obligación)?", opciones: ["He must work", "He has to work", "Both"], correcta: 2, exp: "Obligación externa → has to (must también puede)" }
    ]
  }
]);

// ============ TEMA 22: PREPOSICIONES CON VERBOS ============
window.db_learn.push(...[
  { id: "prepverb_01", tema: "preposiciones_verbos", titulo: "Arrive IN / Arrive AT", subtitulo: "Llegar a un lugar",
    explicacion: "Para llegar a un lugar se usa 'arrive in' (ciudades/países) o 'arrive at' (lugares específicos). NUNCA 'arrive to' (error muy común).",
    ejemplos: [
      { en: "I arrived in Cancún", es: "Llegué a Cancún (ciudad)" },
      { en: "I arrived at the hotel", es: "Llegué al hotel (lugar específico)" },
      { en: "When did you arrive?", es: "¿Cuándo llegaste?" },
      { en: "We arrived at the airport", es: "Llegamos al aeropuerto" }
    ],
    errores: [{ mal: "I arrived to Cancún", bien: "I arrived in Cancún", razon: "Nunca 'arrive to'. Se usa 'in' (ciudades/países) o 'at' (lugares específicos)." }],
    regla: "REGLA: ARRIVE IN + ciudad/país. ARRIVE AT + lugar específico (hotel, aeropuerto, restaurante). ARRIVE + solo (sin preposición).",
    relacionados: [{ palabra: "get to", nota: "llegar a (más informal): 'I got to the hotel'" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I arrived to Cancún", "I arrived in Cancún", "Both"], correcta: 1, exp: "Ciudad → arrive in" },
      { q: "¿Cuál es correcto?", opciones: ["I arrived to the hotel", "I arrived at the hotel", "Both"], correcta: 1, exp: "Lugar específico → arrive at" }
    ]
  },
  { id: "prepverb_02", tema: "preposiciones_verbos", titulo: "Depend ON / Wait FOR / Agree WITH", subtitulo: "Preposiciones fijas con verbos comunes",
    explicacion: "En inglés cada verbo tiene su preposición fija. 'Depend on' (depender de), 'wait for' (esperar), 'agree with' (estar de acuerdo con). Estas son las más usadas y las que más se equivocan.",
    ejemplos: [
      { en: "It depends on the weather", es: "Depende del clima" },
      { en: "I'm waiting for the bus", es: "Estoy esperando el autobús" },
      { en: "I agree with you", es: "Estoy de acuerdo contigo" },
      { en: "Listen to me", es: "Escúchame" }
    ],
    errores: [{ mal: "It depends the weather", bien: "It depends on the weather", razon: "'Depend' SIEMPRE lleva 'on'. 'Wait' SIEMPRE lleva 'for'. 'Agree' lleva 'with'." }],
    regla: "REGLA: DEPEND ON, WAIT FOR, AGREE WITH, LISTEN TO, ASK FOR, LOOK AT, LOOK FOR, BELIEVE IN.",
    relacionados: [{ palabra: "wait for", nota: "esperar a (persona o cosa)" }, { palabra: "ask for", nota: "pedir algo" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["It depends the weather", "It depends on the weather", "Both"], correcta: 1, exp: "Depend on" },
      { q: "¿Cuál es correcto?", opciones: ["I'm waiting the bus", "I'm waiting for the bus", "Both"], correcta: 1, exp: "Wait for" },
      { q: "¿Cuál es correcto?", opciones: ["I agree you", "I agree with you", "Both"], correcta: 1, exp: "Agree with" }
    ]
  },
  { id: "prepverb_03", tema: "preposiciones_verbos", titulo: "Good AT / Afraid OF / Interested IN", subtitulo: "Adjetivo + preposición",
    explicacion: "Los adjetivos también llevan preposiciones fijas. 'Good at' (bueno en), 'afraid of' (asustado de), 'interested in' (interesado en). Muy comunes en conversaciones.",
    ejemplos: [
      { en: "I'm good at math", es: "Soy bueno en matemáticas" },
      { en: "I'm afraid of heights", es: "Tengo miedo a las alturas" },
      { en: "I'm interested in the tour", es: "Estoy interesado en el tour" },
      { en: "She's proud of her work", es: "Ella está orgullosa de su trabajo" }
    ],
    errores: [{ mal: "I'm good in math", bien: "I'm good at math", razon: "'Good at' (no 'good in'). 'Afraid of' (no 'afraid from')." }],
    regla: "REGLA: GOOD AT, AFRAID OF, INTERESTED IN, PROUD OF, DEPENDS ON, TIRED OF, HAPPY WITH, WORRIED ABOUT.",
    relacionados: [{ palabra: "good at", nota: "bueno en (habilidad)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["I'm good in math", "I'm good at math", "Both"], correcta: 1, exp: "Good at" },
      { q: "¿Cuál es correcto?", opciones: ["I'm afraid of heights", "I'm afraid from heights", "Both"], correcta: 0, exp: "Afraid of" },
      { q: "¿Cuál es correcto?", opciones: ["Interested on the tour", "Interested in the tour", "Both"], correcta: 1, exp: "Interested in" }
    ]
  },
  { id: "prepverb_04", tema: "preposiciones_verbos", titulo: "Look AT / Look FOR / Look AFTER", subtitulo: "El verbo 'look' con 3 preposiciones diferentes",
    explicacion: "'Look' cambia completamente de significado según la preposición: 'look at' = mirar, 'look for' = buscar, 'look after' = cuidar. Muy importante no confundirlos.",
    ejemplos: [
      { en: "Look at this photo", es: "Mira esta foto" },
      { en: "I'm looking for my keys", es: "Estoy buscando mis llaves" },
      { en: "Can you look after my bag?", es: "¿Puedes cuidar mi bolsa?" },
      { en: "Look for the sign", es: "Busca el letrero" }
    ],
    errores: [{ mal: "Look for the photo (queriendo decir 'mira la foto')", bien: "Look at the photo", razon: "'Look at' = mirar. 'Look for' = buscar. 'Look after' = cuidar." }],
    regla: "REGLA: LOOK AT = mirar. LOOK FOR = buscar. LOOK AFTER = cuidar.",
    relacionados: [{ palabra: "look forward to", nota: "esperar con ganas" }],
    quiz: [
      { q: "¿Cuál significa 'buscar'?", opciones: ["Look at", "Look for", "Look after"], correcta: 1, exp: "Look for = buscar" },
      { q: "¿Cuál significa 'mirar'?", opciones: ["Look at", "Look for", "Look after"], correcta: 0, exp: "Look at = mirar" },
      { q: "¿Cuál significa 'cuidar'?", opciones: ["Look at", "Look for", "Look after"], correcta: 2, exp: "Look after = cuidar" }
    ]
  },
  { id: "prepverb_05", tema: "preposiciones_verbos", titulo: "Turn ON / Turn OFF / Turn INTO", subtitulo: "El verbo 'turn' con preposiciones",
    explicacion: "'Turn' cambia de significado según la preposición: 'turn on' = encender, 'turn off' = apagar, 'turn into' = convertirse en. También 'turn' solo = girar.",
    ejemplos: [
      { en: "Turn on the lights", es: "Enciende las luces" },
      { en: "Turn off the TV", es: "Apaga la TV" },
      { en: "Turn left at the corner", es: "Gira a la izquierda en la esquina" },
      { en: "The caterpillar turned into a butterfly", es: "La oruga se convirtió en mariposa" }
    ],
    errores: [{ mal: "Open the lights", bien: "Turn on the lights", razon: "Para luces/aparatos se usa 'turn on/off', no 'open/close'." }],
    regla: "REGLA: TURN ON = encender. TURN OFF = apagar. TURN INTO = convertirse en. TURN = girar.",
    relacionados: [{ palabra: "switch on/off", nota: "encender/apagar (interruptor)" }],
    quiz: [
      { q: "¿Cómo se dice 'apaga la luz'?", opciones: ["Close the light", "Turn off the light", "Turn on the light"], correcta: 1, exp: "Turn off = apagar" },
      { q: "¿Qué significa 'turn into'?", opciones: ["Encender", "Apagar", "Convertirse en"], correcta: 2, exp: "Turn into = convertirse en" }
    ]
  }
]);

// ============ TEMA 23: MAKE VS DO (PROFUNDIZACIÓN) ============
window.db_learn.push(...[
  { id: "makedo_01", tema: "make_do", titulo: "Make: crear, producir, causar", subtitulo: "Lo que se CREA o PRODUCE",
    explicacion: "Regla práctica: 'make' se usa para cosas que se CREAN, se PRODUCEN, o se CAUSAN. Comidas, decisiones, dinero, ruido, errores, amigos.",
    ejemplos: [
      { en: "Make a cake", es: "Hacer un pastel (crear)" },
      { en: "Make a decision", es: "Tomar una decisión" },
      { en: "Make money", es: "Ganar dinero" },
      { en: "Make a reservation", es: "Hacer una reservación (hotel)" },
      { en: "Make a mistake", es: "Cometer un error" },
      { en: "Make noise", es: "Hacer ruido" }
    ],
    errores: [{ mal: "Do a reservation", bien: "Make a reservation", razon: "'Make' para crear o producir. Las reservaciones se hacen con 'make'." }],
    regla: "REGLA: MAKE = crear/producir/causar. Ej: make a cake, make a decision, make money, make a reservation, make a mistake, make noise, make friends.",
    relacionados: [{ palabra: "create", nota: "crear (más formal)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["Do a reservation", "Make a reservation", "Both"], correcta: 1, exp: "Make a reservation" },
      { q: "¿Cuál es correcto?", opciones: ["Do a mistake", "Make a mistake", "Both"], correcta: 1, exp: "Make a mistake" }
    ]
  },
  { id: "makedo_02", tema: "make_do", titulo: "Do: realizar, ejecutar", subtitulo: "Lo que se REALIZA o EJECUTA",
    explicacion: "'Do' se usa para acciones, tareas, trabajos, y actividades generales. No se crea nada nuevo, solo se ejecuta.",
    ejemplos: [
      { en: "Do your homework", es: "Hacer tu tarea" },
      { en: "Do the dishes", es: "Lavar los platos" },
      { en: "Do exercise", es: "Hacer ejercicio" },
      { en: "Do your job", es: "Hacer tu trabajo" },
      { en: "Do the cleaning", es: "Hacer la limpieza" },
      { en: "Do a favor", es: "Hacer un favor" }
    ],
    errores: [{ mal: "Make exercise", bien: "Do exercise", razon: "'Do' para acciones y tareas. El ejercicio se hace con 'do'." }],
    regla: "REGLA: DO = realizar/ejecutar tareas. Ej: do homework, do the dishes, do exercise, do your job, do the shopping, do a favor.",
    relacionados: [{ palabra: "perform", nota: "realizar (más formal)" }],
    quiz: [
      { q: "¿Cuál es correcto?", opciones: ["Make exercise", "Do exercise", "Both"], correcta: 1, exp: "Do exercise" },
      { q: "¿Cuál es correcto?", opciones: ["Make your homework", "Do your homework", "Both"], correcta: 1, exp: "Do homework" }
    ]
  },
  { id: "makedo_03", tema: "make_do", titulo: "Casos especiales y memoria", subtitulo: "Excepciones que hay que memorizar",
    explicacion: "Algunos casos no siguen la regla lógica y hay que memorizarlos. Los más importantes: 'make the bed' (tender la cama), 'do the laundry' (lavar la ropa), 'make breakfast' (preparar el desayuno) pero 'do the shopping' (hacer las compras).",
    ejemplos: [
      { en: "Make the bed", es: "Tender la cama" },
      { en: "Do the laundry", es: "Lavar la ropa" },
      { en: "Make breakfast", es: "Preparar el desayuno" },
      { en: "Do the shopping", es: "Hacer las compras" },
      { en: "Make the coffee", es: "Preparar el café" },
      { en: "Do the ironing", es: "Planchar la ropa" }
    ],
    errores: [{ mal: "Do the bed", bien: "Make the bed", razon: "Aunque no creas nada nuevo, se dice 'make the bed' (tender la cama)." }],
    regla: "REGLA: excepciones importantes. MAKE THE BED, MAKE BREAKFAST, MAKE THE COFFEE. DO THE LAUNDRY, DO THE SHOPPING, DO THE IRONING.",
    relacionados: [{ palabra: "make the bed", nota: "tender la cama (hotelería)" }],
    quiz: [
      { q: "¿Cómo se dice 'tender la cama'?", opciones: ["Do the bed", "Make the bed", "Both"], correcta: 1, exp: "Make the bed" },
      { q: "¿Cómo se dice 'lavar la ropa'?", opciones: ["Make the laundry", "Do the laundry", "Both"], correcta: 1, exp: "Do the laundry" }
    ]
  }
]);

// Marcar como disponible globalmente
window.db_learn = window.db_learn;
