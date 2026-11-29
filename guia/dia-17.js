/* Guía para el aula · Día 17 · Martes de la III semana de Adviento · 15 de diciembre de 2026 */
window.GUIA = {
  tema: "Los dos hijos: decir «sí» con la vida y volver a Dios",
  flujo: { t: "¿Cuál de los dos hizo la voluntad del padre? (Mt 21,31)", tk: "Digo «sí» con hechos", pie: "«Gusten y vean qué bueno es el Señor» (Sal 33,9)",
    nodos: [["El padre", "«ve a la viña»", "#F2B45A", "persona"], ["«No quiero»", "el primer hijo", "#B9B2C9", "voz"], ["Se arrepiente", "cambia el corazón", "#C8463F", "corazon"], ["Va", "a trabajar", "#C9A27A", "camino"], ["Cumple", "la voluntad", "#4C9A5B", "trigo"]] },
  docente: {
    biblia: { t: "Un pueblo humilde y dos hijos distintos (Sof 3; Mt 21)", p: [
      "El profeta Sofonías denuncia a la ciudad rebelde que no escuchó ni aceptó la corrección. Pero anuncia que Dios dejará en medio de ella un pueblo pobre y humilde, que se refugiará en el nombre del Señor: no cometerá maldad ni dirá mentiras. El salmo 33 canta: «El afligido invocó al Señor y Él lo escuchó… Gusten y vean qué bueno es el Señor».",
      "En el Evangelio (Mt 21,28-32), Jesús cuenta la parábola de un padre que pide a sus dos hijos ir a trabajar a la viña. El primero responde «No quiero», pero después se arrepiente y va. El segundo dice «Voy, señor», pero no va. Jesús pregunta: «¿Cuál de los dos hizo la voluntad del padre?». Y añade que los publicanos y los pecadores que creyeron a Juan y se arrepintieron van por delante en el Reino de Dios."
    ]},
    teologia: { t: "El arrepentimiento y el sacramento de la Penitencia", p: [
      "Lo que agrada a Dios no son las palabras bonitas, sino la conversión real. El primer hijo representa a quien se equivoca pero se arrepiente; el segundo, a quien promete mucho y no cumple. La contrición es el dolor del alma y el rechazo del pecado cometido, con el propósito de no volver a pecar (Catecismo 1451). Puede nacer del amor a Dios (contrición perfecta) o de otros motivos como el temor (atrición), y en ambos casos nos dispone al perdón (Catecismo 1452-1453).",
      "El «resto» pobre y humilde del que habla Sofonías son los anawim, los pobres de Yahvé, que confían solo en Dios. María, José, Zacarías e Isabel pertenecen a ese pueblo que espera al Mesías con corazón humilde."
    ]},
    liturgia: { t: "Confesarse antes de Navidad", p: [
      "Estamos en la tercera semana de Adviento: muchas parroquias organizan celebraciones penitenciales. El Adviento es un tiempo privilegiado para el sacramento de la Reconciliación: preparar la casa del corazón para recibir a Jesús. La Iglesia pide confesarse al menos una vez al año (Catecismo 2042), y la Navidad es una ocasión preciosa.",
      "La celebración del sacramento tiene estos pasos: acogida, lectura de la Palabra (opcional), confesión de los pecados, aceptación de la penitencia, acto de contrición y absolución. Las palabras de la absolución dicen: «Yo te absuelvo de tus pecados, en el nombre del Padre, y del Hijo, y del Espíritu Santo»."
    ]},
    padres: { t: "San Juan Crisóstomo: la obediencia, no la promesa", p: [
      "San Juan Crisóstomo, comentando esta parábola, explica que al Padre no le agrada la promesa sino la obediencia. El segundo hijo dijo «sí» de palabra y su respuesta no valió nada; el primero, aunque empezó mal, terminó haciendo la voluntad del padre. Las palabras sin obras no sirven; el arrepentimiento sincero abre la puerta.",
      "San Juan María Vianney, el Cura de Ars, que pasaba hasta dieciséis horas al día en el confesionario, enseñaba que no es el pecador quien vuelve primero a Dios para pedirle perdón: es Dios quien corre tras el pecador y lo hace volver."
    ]},
    vida: { t: "Del «sí» de palabra al «sí» de la vida", p: [
      "Todos hemos sido los dos hijos. A veces decimos «sí» a Dios en la Misa, en la oración o en un propósito, y no lo cumplimos. Otras veces decimos «no», pero algo nos mueve por dentro y volvemos. Lo importante no es cómo empezamos, sino cómo terminamos. Dios siempre nos espera para que volvamos a la viña.",
      "Para quien guía: hoy es el día ideal para preparar la confesión de Adviento con un examen de conciencia adaptado a cada edad. Presente el sacramento como encuentro con el Padre que corre a nuestro encuentro. Trabaje también la responsabilidad: cumplir lo que prometemos."
    ]}
  },
  grados: [
    /* 0 · Inicial 3 años */
    { obj: "Descubrir que podemos decir «perdón» y volver a portarnos bien.",
      mat: ["títeres", "uvas de papel", "ficha"],
      eval: "Dice «perdón» y da un abrazo.",
      saber: { b: "Un papá pidió a sus hijos ayudar en el campo. Uno dijo «no», pero después fue.", t: "Papá Dios siempre nos perdona.", l: "Tercera semana de Adviento: preparamos el corazón.", p: "Un santo dijo que Dios corre a abrazarnos cuando pedimos perdón.", e: "Pedir perdón y ayudar." },
      graf: "flujo", grafTxt: "Digo «perdón» y ayudo.",
      sesion: { inicio: { min: 10, pasos: ["Encienda las tres velas.", "Títeres: un hijo dice «no quiero» y luego va a ayudar."] },
        desarrollo: { min: 20, pasos: ["Explique: Dios se alegra cuando cambiamos y ayudamos.", "Practiquen: decir «perdón» y dar un abrazo.", "Pinten la ficha."] },
        cierre: { min: 10, pasos: ["Canción del perdón.", "Oración: «Papá Dios, perdón»."] } },
      tips: ["Use títeres muy expresivos.", "Haga el abrazo del perdón.", "Refuerce en casa."],
      ficha: { hoy: "Un papá pidió a su hijo: «Ve a ayudar al campo». El hijo dijo: «¡No quiero!». Pero después se arrepintió y fue a ayudar. ¡Papá Dios se pone feliz cuando cambiamos!", acts: [{ t: "Pinta al hijo que fue a ayudar.", tipo: "nada" }, { t: "Dibújate dando un abrazo de perdón.", tipo: "dibujo", alto: 70 }], comp: "Digo «perdón» cuando me equivoco.", ora: "Papá Dios, perdóname." } },
    /* 1 · Inicial 4 años */
    { obj: "Reconocer que ayudar vale más que decir «sí» y no hacerlo.",
      mat: ["canasta", "uvas de papel", "ficha"],
      eval: "Cumple un encargo que aceptó.",
      saber: { b: "Un hijo dijo «sí» pero no fue; otro dijo «no» pero fue a ayudar.", t: "A Dios le gusta que hagamos lo que decimos.", l: "Adviento: preparamos el corazón para Jesús.", p: "San Juan Crisóstomo: lo que vale es hacer, no solo prometer.", e: "Cumplir lo que digo." },
      graf: "flujo", grafTxt: "Hacer lo que digo.",
      sesion: { inicio: { min: 10, pasos: ["Encienda las velas.", "Juego: cosechar uvas de papel en la canasta."] },
        desarrollo: { min: 20, pasos: ["Cuente la parábola de los dos hijos con títeres.", "Encargue tareas pequeñas a cada niño y verifiquen que las cumplan.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Feliciten a todos los que cumplieron.", "Oración final."] } },
      tips: ["Use encargos sencillos.", "Felicite el cumplimiento.", "Relacione la viña con las uvas."],
      ficha: { hoy: "Un papá tenía dos hijos. Uno dijo «sí, voy», pero no fue. El otro dijo «no quiero», pero después fue a ayudar. ¿Cuál hizo lo que pidió el papá? ¡El que fue a ayudar!", acts: [{ t: "Pinta las uvas de la viña.", tipo: "nada" }, { t: "Marca lo que harás hoy.", tipo: "marcar", items: ["Ayudar en casa", "Cumplir lo que prometo", "Decir «sí» y no hacerlo", "Pedir perdón"] }, { t: "Dibuja una canasta con uvas.", tipo: "dibujo", alto: 44 }], comp: "Hago lo que me piden en casa.", ora: "Jesús, quiero cumplir lo que digo." } },
    /* 2 · Inicial 5 años */
    { obj: "Comprender la parábola de los dos hijos.",
      mat: ["Biblia infantil", "títeres", "ficha"],
      eval: "Explica cuál de los dos hijos hizo bien.",
      saber: { b: "Mt 21,28-31: los dos hijos y la viña.", t: "Dios mira lo que hacemos, no solo lo que decimos.", l: "Adviento: tiempo de pedir perdón.", p: "San Juan María Vianney: Dios corre a buscarnos.", e: "Arrepentirme y cambiar." },
      graf: "flujo", grafTxt: "Arrepentirse y cambiar.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunte: ¿qué haces cuando te equivocas?"] },
        desarrollo: { min: 25, pasos: ["Lean Mt 21,28-31.", "Dramaticen la parábola.", "Trabajen la ficha."] },
        cierre: { min: 7, pasos: ["Pidan perdón a quien lo necesiten.", "Oración final."] } },
      tips: ["La dramatización ayuda a comprender.", "Destaque que el primer hijo cambió.", "Cuide un clima de confianza."],
      ficha: { hoy: "Jesús contó de dos hijos. El primero dijo «no quiero», pero después se arrepintió y fue a trabajar. El segundo dijo «voy», pero no fue. Jesús dijo que el primero hizo lo que el papá quería. ¡Dios se alegra cuando nos arrepentimos y cambiamos!", acts: [{ t: "Pinta el camino del hijo que cambió.", tipo: "nada" }, { t: "Une.", tipo: "unir", izq: ["Primer hijo", "Segundo hijo", "El papá"], der: ["Pidió ayuda en la viña", "Dijo «sí» y no fue", "Dijo «no» y luego fue"] }, { t: "Dibuja al hijo trabajando en la viña.", tipo: "dibujo", alto: 40 }], comp: "Cuando digo «no», lo pienso y cambio para bien.", ora: "Jesús, ayúdame a cambiar." } },
    /* 3 · 1.º Primaria */
    { obj: "Comprender que Dios quiere hechos y no solo palabras.",
      mat: ["Biblia", "ficha"],
      eval: "Da un ejemplo de «sí» con hechos.",
      saber: { b: "Mt 21,28-32: los dos hijos.", t: "Dios nos perdona cuando nos arrepentimos.", l: "Adviento: buen tiempo para confesarse.", p: "San Juan Crisóstomo: al Padre le agrada la obediencia, no la promesa.", e: "Cumplir lo que prometo." },
      graf: "flujo", grafTxt: "Un «sí» con hechos.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunte: ¿alguna vez prometiste algo y no lo cumpliste?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Comparen a los dos hijos en un cuadro.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Compromiso de cumplir una promesa.", "Oración final."] } },
      tips: ["El cuadro comparativo es claro.", "Hable de promesas cotidianas.", "No culpabilice: invite a cambiar."],
      ficha: { hoy: "Jesús contó la historia de dos hijos. Uno prometió ir a trabajar y no fue. El otro dijo que no, pero se arrepintió y fue. A Dios le agrada más el que cambia y hace el bien que el que solo promete. Lo importante son los hechos.", acts: [{ t: "Completa.", tipo: "completar", texto: "El primer hijo dijo «no», pero se ___ y fue. El segundo dijo «___», pero no fue. A Dios le agradan los ___.", banco: ["arrepintió", "voy", "hechos"] }, { t: "Escribe una promesa que vas a cumplir.", tipo: "lineas", n: 2 }, { t: "Dibuja a los dos hijos.", tipo: "dibujo", alto: 34 }], comp: "Cumplo una promesa que hice.", ora: "Jesús, que mi «sí» sea de verdad." } },
    /* 4 · 2.º Primaria */
    { obj: "Prepararse para el sacramento de la Reconciliación.",
      mat: ["Biblia", "examen de conciencia para niños", "ficha"],
      eval: "Hace un examen de conciencia sencillo.",
      saber: { b: "Mt 21,29: «después se arrepintió y fue».", t: "Arrepentirse es sentir dolor por el mal y querer cambiar.", l: "Antes de Navidad, muchas parroquias celebran confesiones.", p: "Cura de Ars: Dios corre tras el pecador.", e: "Preparar el corazón con el perdón." },
      graf: "flujo", grafTxt: "Volver al Padre.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunte: ¿qué sientes cuando hiciste algo mal?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Hagan un examen de conciencia guiado con preguntas sencillas.", "Explique los pasos de la confesión.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Recen el acto de contrición.", "Oración final."] } },
      tips: ["Adapte a quienes preparan la primera confesión.", "Asegure privacidad en el examen.", "Hable del perdón con alegría."],
      ficha: { hoy: "El primer hijo se arrepintió: sintió que había hecho mal y cambió. Eso hacemos al confesarnos: miramos nuestro corazón (examen de conciencia), sentimos dolor por el mal, se lo decimos al sacerdote y Jesús nos perdona. El Cura de Ars decía que Dios corre a buscarnos.", acts: [{ t: "Une.", tipo: "unir", izq: ["Examen de conciencia", "Arrepentirse", "Confesión"], der: ["Decir los pecados al sacerdote", "Mirar mi corazón", "Sentir dolor y querer cambiar"] }, { t: "Escribe algo por lo que quieres pedir perdón a Jesús.", tipo: "lineas", n: 2 }, { t: "Dibuja tu corazón limpio.", tipo: "dibujo", alto: 30 }], comp: "Me preparo para confesarme antes de Navidad.", ora: "Jesús, perdóname; quiero cambiar." } },
    /* 5 · 3.º Primaria */
    { obj: "Comprender el arrepentimiento como camino de vuelta a Dios.",
      mat: ["Biblias", "ficha"],
      eval: "Explica qué es arrepentirse con un ejemplo.",
      saber: { b: "Mt 21,28-32 y Sal 33: el Señor escucha al afligido.", t: "El arrepentimiento abre la puerta al perdón.", l: "Celebraciones penitenciales de Adviento.", p: "San Juan Crisóstomo: lo que importa es la obediencia.", e: "No importa cómo empiezo, sino cómo termino." },
      graf: "flujo", grafTxt: "Cómo termino.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿qué es más importante: empezar bien o terminar bien?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Expliquen el arrepentimiento: reconocer, sentir, cambiar.", "Lean el salmo 33,7-9.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Acto de contrición.", "Oración final."] } },
      tips: ["Destaque la esperanza: siempre se puede volver.", "Use el salmo como oración.", "Anuncie fechas de confesión."],
      ficha: { hoy: "El primer hijo empezó mal, pero terminó bien: se arrepintió y fue a la viña. Arrepentirse es reconocer el error, sentir dolor por haber ofendido a Dios y decidir cambiar. El salmo dice: «El afligido invocó al Señor y Él lo escuchó». Dios siempre nos espera.", acts: [{ t: "Escribe los tres pasos del arrepentimiento.", tipo: "lineas", n: 2 }, { t: "¿Por qué importa más cómo terminamos que cómo empezamos?", tipo: "lineas", n: 3 }, { t: "Escribe una oración de arrepentimiento.", tipo: "lineas", n: 2 }], comp: "Reconozco un error y lo reparo.", ora: "Señor, me arrepiento y vuelvo a ti." } },
    /* 6 · 4.º Primaria */
    { obj: "Conocer los pasos del sacramento de la Reconciliación.",
      mat: ["Biblias", "Catecismo (1450-1460)", "ficha"],
      eval: "Ordena los pasos de la confesión.",
      saber: { b: "Mt 21,28-32: el hijo que se arrepintió.", t: "Actos del penitente: contrición, confesión y satisfacción (Catecismo 1450-1460).", l: "La Iglesia pide confesarse al menos una vez al año (Catecismo 2042).", p: "Cura de Ars: pasaba horas confesando por amor a los pecadores.", e: "Vivir una buena confesión." },
      graf: "flujo", grafTxt: "El camino del perdón.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿quién fue el Cura de Ars?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Ordenen tarjetas con los pasos de la confesión.", "Cuenten la historia del Cura de Ars.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Acto de contrición.", "Oración final."] } },
      tips: ["Las tarjetas ordenables son muy útiles.", "Explique el secreto de confesión.", "Coordine una visita a la parroquia."],
      ficha: { hoy: "Para confesarnos bien: 1) hacemos examen de conciencia; 2) sentimos dolor por nuestros pecados; 3) tenemos propósito de no volver a pecar; 4) decimos los pecados al sacerdote; 5) cumplimos la penitencia. El santo Cura de Ars pasaba muchas horas al día confesando, porque sabía cuánto nos ama Dios.", acts: [{ t: "Escribe en orden los cinco pasos de la confesión.", tipo: "lineas", n: 3 }, { t: "¿Por qué el sacerdote guarda secreto absoluto?", tipo: "lineas", n: 2 }, { t: "¿Qué te ayudaría a confesarte con confianza?", tipo: "lineas", n: 2 }], comp: "Busco un día para confesarme antes de Navidad.", ora: "Jesús, gracias por tu perdón." } },
    /* 7 · 5.º Primaria */
    { obj: "Interpretar la profecía de Sofonías sobre el pueblo humilde.",
      mat: ["Biblias", "ficha"],
      eval: "Explica quiénes son los «pobres del Señor».",
      saber: { b: "Sof 3,12: «Dejaré en medio de ti un pueblo pobre y humilde».", t: "Dios prefiere a los humildes que confían en Él.", l: "María, José, Zacarías e Isabel: los pobres que esperan al Mesías.", p: "San Juan Crisóstomo: obedecer más que prometer.", e: "Ser humilde y confiar en Dios." },
      graf: "flujo", grafTxt: "Un pueblo humilde.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿quiénes esperaban al Mesías con más fe?"] },
        desarrollo: { min: 27, pasos: ["Lean Sof 3,9-13.", "Expliquen la palabra «anawim»: los pobres del Señor.", "Relacionen con María, José, Zacarías e Isabel.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Recen el salmo 33.", "Oración final."] } },
      tips: ["Use la palabra hebrea como curiosidad.", "Anticipe los personajes de los próximos días.", "Valore la humildad."],
      ficha: { hoy: "Sofonías anunció que Dios dejaría un pueblo pobre y humilde que confía en su nombre y no dice mentiras. En hebreo se les llama «anawim», los pobres del Señor. Son personas sencillas que esperan todo de Dios, como María, José, Zacarías e Isabel, que esperaban al Mesías.", acts: [{ t: "¿Quiénes son los «pobres del Señor»?", tipo: "lineas", n: 3 }, { t: "Nombra cuatro personajes del Adviento que fueron así.", tipo: "lineas", n: 2 }, { t: "¿Cómo puedes ser humilde y confiar en Dios?", tipo: "lineas", n: 2 }], comp: "Confío en Dios en algo que me preocupa.", ora: "Señor, quiero ser de tu pueblo humilde." } },
    /* 8 · 6.º Primaria */
    { obj: "Distinguir la contrición perfecta e imperfecta.",
      mat: ["Biblias", "Catecismo (1451-1453)", "ficha"],
      eval: "Explica la diferencia entre contrición perfecta e imperfecta.",
      saber: { b: "Mt 21,29: el hijo se arrepintió.", t: "Contrición perfecta: dolor por amor a Dios. Imperfecta (atrición): por otros motivos, como el temor (Catecismo 1452-1453).", l: "Adviento: preparar la confesión.", p: "San Juan Crisóstomo: lo que agrada al Padre es la obediencia.", e: "Arrepentirse por amor." },
      graf: "flujo", grafTxt: "Dolor por amor.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿por qué nos arrepentimos de algo?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Lean Catecismo 1451-1453.", "Comparen los motivos del arrepentimiento.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Recen el acto de contrición despacio.", "Oración final."] } },
      tips: ["Explique que ambas disponen al perdón en la confesión.", "Use ejemplos de la vida diaria.", "Invite a crecer hacia el amor."],
      ficha: { hoy: "Contrición es el dolor del alma por el pecado, con el propósito de no volver a pecar (Catecismo 1451). Es perfecta cuando nace del amor a Dios; es imperfecta (atrición) cuando nace de otros motivos, como el temor al castigo (1452-1453). Las dos nos preparan para recibir el perdón en la confesión.", acts: [{ t: "¿Qué es la contrición?", tipo: "lineas", n: 2 }, { t: "Explica la diferencia entre contrición perfecta e imperfecta.", tipo: "lineas", n: 3 }, { t: "Escribe tu propio acto de contrición.", tipo: "lineas", n: 2 }], comp: "Rezo el acto de contrición cada noche.", ora: "Dios mío, me arrepiento de haberte ofendido." } },
    /* 9 · 1.º Secundaria */
    { obj: "Reflexionar sobre la coherencia entre lo que prometemos y lo que hacemos.",
      mat: ["Biblias", "ficha"],
      eval: "Identifica promesas incumplidas y propone repararlas.",
      saber: { b: "Mt 21,28-32: «Voy, señor», pero no fue.", t: "La fe se demuestra con obras y fidelidad.", l: "Adviento: tiempo de revisar la vida.", p: "San Juan Crisóstomo: las palabras sin obras no valen.", e: "Cumplir la palabra dada." },
      graf: "flujo", grafTxt: "Palabra cumplida.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿confías en alguien que siempre promete y nunca cumple?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Hagan una lista de promesas típicas de jóvenes que no se cumplen.", "Reflexión personal.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Compromiso de cumplir.", "Oración final."] } },
      tips: ["Conecte con la confianza en las amistades.", "Sea concreto.", "Proponga reparar una promesa rota."],
      ficha: { hoy: "El segundo hijo dijo «Voy, señor», pero no fue. Muchas veces decimos «sí» con facilidad: «mañana estudio», «te ayudo», «voy a cambiar». San Juan Crisóstomo enseña que al Padre no le agrada la promesa, sino la obediencia. Cumplir la palabra genera confianza.", acts: [{ t: "Escribe una promesa que hiciste y no cumpliste.", tipo: "lineas", n: 2 }, { t: "¿Qué consecuencias tiene no cumplir la palabra?", tipo: "lineas", n: 3 }, { t: "¿Cómo puedes reparar esa promesa?", tipo: "lineas", n: 2 }], comp: "Cumplo hoy una promesa pendiente.", ora: "Señor, que mi palabra valga." } },
    /* 10 · 2.º Secundaria */
    { obj: "Comprender la misericordia de Dios con los que se arrepienten.",
      mat: ["Biblias", "parábola del hijo pródigo", "ficha"],
      eval: "Relaciona Mt 21,28-32 con Lc 15,11-32.",
      saber: { b: "Mt 21,31: los pecadores arrepentidos van delante en el Reino. Lc 15: el padre que corre.", t: "La misericordia de Dios es más grande que nuestro pecado.", l: "La Reconciliación: el abrazo del Padre.", p: "Cura de Ars: Dios corre tras el pecador.", e: "No desesperar nunca del perdón." },
      graf: "flujo", grafTxt: "El Padre corre.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿hay algo que Dios no pueda perdonar?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32 y Lc 15,20-24.", "Comparen los dos relatos.", "Comenten la frase del Cura de Ars.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Silencio ante la misericordia.", "Oración final."] } },
      tips: ["La imagen del padre que corre es muy poderosa.", "Acoja a quien se siente indigno.", "Anuncie fechas de confesión."],
      ficha: { hoy: "Jesús dice que los pecadores que se arrepintieron van delante en el Reino. Es como el padre del hijo pródigo, que corre a abrazar a su hijo (Lc 15,20). El Cura de Ars decía que no es el pecador quien vuelve primero: es Dios quien corre tras él. Su misericordia es más grande que cualquier pecado.", acts: [{ t: "¿Qué tienen en común Mt 21,28-32 y Lc 15,11-32?", tipo: "lineas", n: 3 }, { t: "¿Qué te dice la frase del Cura de Ars?", tipo: "lineas", n: 2 }, { t: "¿Qué te impide volver a Dios?", tipo: "lineas", n: 2 }], comp: "Me acerco a la confesión con confianza.", ora: "Padre, corro hacia ti; tú ya vienes a mi encuentro." } },
    /* 11 · 3.º Secundaria */
    { obj: "Analizar la hipocresía religiosa y la autenticidad de la fe.",
      mat: ["Biblias", "ficha"],
      eval: "Distingue fe auténtica de religiosidad aparente.",
      saber: { b: "Mt 21,32: Juan vino y no le creyeron; los pecadores sí.", t: "La fe auténtica transforma la vida.", l: "Adviento: preparación sincera, no de apariencia.", p: "San Juan Crisóstomo: la promesa sin obediencia no sirve.", e: "Ser auténtico ante Dios." },
      graf: "flujo", grafTxt: "Fe auténtica.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿qué es la hipocresía religiosa?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Identifiquen a quién representa cada hijo en el contexto de Jesús.", "Reflexionen sobre su propia fe.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Examen personal en silencio.", "Oración final."] } },
      tips: ["Evite que la reflexión apunte a otros.", "Lleve a la autocrítica sana.", "Valore la sinceridad."],
      ficha: { hoy: "En tiempos de Jesús, los dirigentes religiosos decían «sí» a Dios con palabras y ritos, pero no se convirtieron cuando vino Juan. En cambio, publicanos y pecadores, que habían dicho «no», se arrepintieron. Jesús denuncia la religiosidad de apariencia y valora la conversión real.", acts: [{ t: "¿A quién representaba cada hijo en tiempos de Jesús?", tipo: "lineas", n: 3 }, { t: "¿Qué diferencia hay entre fe auténtica y religiosidad aparente?", tipo: "lineas", n: 2 }, { t: "¿En qué te pareces al segundo hijo?", tipo: "lineas", n: 2 }], comp: "Vivo con autenticidad un compromiso de fe.", ora: "Señor, líbrame de una fe de apariencias." } },
    /* 12 · 4.º Secundaria */
    { obj: "Fundamentar el sacramento de la Penitencia en la Escritura y el Catecismo.",
      mat: ["Biblias", "Catecismo (1440-1449)", "ficha"],
      eval: "Explica por qué la confesión es un sacramento instituido por Cristo.",
      saber: { b: "Jn 20,22-23: «A quienes perdonen los pecados, les quedan perdonados».", t: "Cristo instituyó el sacramento de la Penitencia para los pecados cometidos después del bautismo (Catecismo 1446).", l: "Absolución: «Yo te absuelvo de tus pecados…».", p: "Cura de Ars: el confesor como instrumento de la misericordia.", e: "Valorar el sacramento." },
      graf: "flujo", grafTxt: "El sacramento del perdón.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿por qué confesarse con un sacerdote?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32 y Jn 20,21-23.", "Lean Catecismo 1440-1449.", "Respondan objeciones frecuentes.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Recen las palabras de la absolución en silencio.", "Oración final."] } },
      tips: ["Responda con respeto a objeciones.", "Explique la dimensión eclesial.", "Ofrezca fechas de confesión."],
      ficha: { hoy: "Después de resucitar, Jesús dijo a sus apóstoles: «A quienes perdonen los pecados, les quedan perdonados» (Jn 20,23). Así instituyó el sacramento de la Penitencia para los pecados cometidos después del bautismo (Catecismo 1446). El sacerdote absuelve en nombre de Cristo y de la Iglesia: «Yo te absuelvo de tus pecados».", acts: [{ t: "¿Dónde instituyó Cristo el sacramento de la Penitencia?", tipo: "lineas", n: 2 }, { t: "¿Por qué confesarse con un sacerdote y no solo con Dios?", tipo: "lineas", n: 3 }, { t: "¿Qué te gustaría preguntarle a un sacerdote sobre la confesión?", tipo: "lineas", n: 2 }], comp: "Me confieso antes de Navidad.", ora: "Señor, gracias por el sacramento del perdón." } },
    /* 13 · 5.º Secundaria */
    { obj: "Asumir la responsabilidad personal ante Dios en la vida adulta.",
      mat: ["Biblias", "ficha"],
      eval: "Formula su respuesta personal a la invitación de Dios.",
      saber: { b: "Mt 21,28: «Hijo, ve hoy a trabajar a la viña».", t: "Cada uno responde personalmente a la llamada de Dios.", l: "Adviento: tiempo de decisión y conversión.", p: "San Juan Crisóstomo: lo que agrada al Padre es la obediencia.", e: "Ir a la viña: trabajar por el Reino." },
      graf: "flujo", grafTxt: "Ve hoy a la viña.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿cuál es tu «viña» en la próxima etapa?"] },
        desarrollo: { min: 27, pasos: ["Lean Mt 21,28-32.", "Reflexionen: la viña es el mundo donde Dios nos envía.", "Escriban su respuesta personal.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Oración de envío.", "Silencio final."] } },
      tips: ["Conecte con el proyecto de vida.", "Respete los procesos personales.", "Ofrezca acompañamiento."],
      ficha: { hoy: "El padre dice: «Hijo, ve hoy a trabajar a la viña». La viña es el mundo donde Dios te envía: la universidad, el trabajo, tu futura familia. Lo importante no es lo que prometes, sino lo que haces. Y si algún día dices «no», siempre puedes arrepentirte y volver.", acts: [{ t: "¿Cuál es tu «viña» en la próxima etapa?", tipo: "lineas", n: 3 }, { t: "¿Qué «sí» de palabra quieres convertir en hechos?", tipo: "lineas", n: 2 }, { t: "Escribe tu respuesta personal a Dios.", tipo: "lineas", n: 3 }], comp: "Convierto un «sí» de palabra en un hecho concreto.", ora: "Señor, voy a tu viña." } }
  ]
};

window.GUIA.familia = {
  t: "En casa decimos «sí» con hechos",
  obj: "Reconocer en familia los «sí» incumplidos, pedir perdón y prepararse para la confesión de Navidad.",
  pasos: [
    { m: "Preparamos", min: 5, p: ["Enciendan las tres velas.", "Pongan un racimo de uvas o un dibujo de una viña."] },
    { m: "Escuchamos", min: 8, p: ["Lean Mt 21,28-32.", "Pregunten: ¿en qué nos parecemos a cada hijo?"] },
    { m: "Vivimos", min: 7, p: ["Cada uno recuerda un «sí» que dio en casa y no cumplió, y lo cumple esta semana.", "Pídanse perdón con un abrazo."] },
    { m: "Rezamos", min: 5, p: ["Recen juntos el acto de contrición.", "Terminen con el salmo 33: «Gusten y vean qué bueno es el Señor»."] }
  ],
  tip: "Elijan juntos el día para confesarse en familia antes de Navidad y celébrenlo después con algo especial."
};

window.GUIA.grupo = {
  t: "Un grupo que vuelve a la viña",
  obj: "Revisar los compromisos incumplidos del grupo y vivir una celebración penitencial.",
  pasos: [
    { m: "Oración inicial", min: 10, p: ["Enciendan la corona y recen el salmo 33.", "Silencio."] },
    { m: "Palabra", min: 15, p: ["Lectura de Mt 21,28-32 y Sof 3,9-13.", "Comenten: ¿qué «sí» dimos como grupo y no cumplimos?"] },
    { m: "Diálogo", min: 20, p: ["¿Somos un grupo de promesas o de hechos?", "¿Qué tenemos que pedir perdón como comunidad?"] },
    { m: "Compromiso y envío", min: 15, p: ["Participen juntos en la celebración penitencial de la parroquia.", "Asuman un compromiso pendiente y fijen fecha."] }
  ],
  tip: "Si es posible, inviten a un sacerdote a la reunión para ofrecer confesiones."
};

window.GUIA.profundiza = {
  intro: "Un padre, dos hijos y una viña. Uno dice «no» y después va; el otro dice «sí» y no va. Con esta parábola sencilla, Jesús nos pregunta qué vale más: las palabras o los hechos. Hoy es un día ideal para preparar la confesión de Navidad. Recorre las cinco estaciones y vuelve a la viña.",
  tiempo: "30 a 40 minutos",
  objetivos: ["Comprender la parábola de los dos hijos y su mensaje sobre palabras y hechos.", "Conocer los actos del penitente y el valor de la contrición.", "Preparar una buena confesión antes de Navidad."],
  empezar: { t: "Piensa en tus «sí» olvidados", p: "«Sí, mañana te llamo», «sí, voy a rezar más», «sí, este año cambio». Todos tenemos una colección de «sí» que no cumplimos. Y también tenemos algún «no» que se convirtió en «sí» después de pensarlo mejor. Jesús dice que eso último es lo que agrada a Dios.", q: "¿Qué «sí» le di a Dios este año y todavía no he cumplido?" },
  mapa: [["Biblia", "Los dos hijos"], ["Teología", "La contrición"], ["Liturgia", "Confesarse en Adviento"], ["Padres", "Obediencia, no promesa"], ["Vida", "El «sí» de la vida"]],
  cartas: {
    b: { t: "La Palabra: los dos hijos",
      intro: "Sofonías denuncia a una ciudad que no escucha, pero promete un resto pobre y humilde que confía en el Señor. Jesús, frente a los dirigentes del templo, cuenta una parábola sencilla con una pregunta final que obliga a responder. La respuesta es evidente; aplicarla a la propia vida, no tanto.",
      pts: ["«Dejaré en medio de ti un pueblo pobre y humilde» (Sof 3,12).", "«El afligido invocó al Señor y Él lo escuchó» (Sal 33,7).", "«Hijo, ve hoy a trabajar a la viña» (Mt 21,28).", "«No quiero», pero después se arrepintió y fue (Mt 21,29).", "«Los publicanos y los pecadores les llevan la delantera en el Reino de Dios» (Mt 21,31)."],
      dato: "En la Biblia, la viña es imagen del pueblo de Dios y del Reino: trabajar en ella es colaborar con el plan de Dios.",
      pensar: "¿Soy el hijo que dice «sí» y no va, o el que dice «no» pero vuelve?" },
    t: { t: "La fe: la contrición",
      intro: "Lo que agrada a Dios no son las palabras bonitas, sino la conversión real. La contrición es el dolor del alma por el pecado cometido, con el propósito de no volver a pecar. Es el primero de los actos del penitente y abre la puerta al perdón.",
      pts: ["Contrición: dolor y rechazo del pecado, con propósito de enmienda (Catecismo 1451).", "Perfecta: nace del amor a Dios (Catecismo 1452).", "Imperfecta o atrición: nace de otros motivos, como el temor (Catecismo 1453).", "Actos del penitente: contrición, confesión y satisfacción (Catecismo 1450-1460)."],
      dato: "Los «anawim» o pobres del Señor —el resto de Sofonías— son los humildes que lo esperan todo de Dios, como María y José.",
      pensar: "¿Me arrepiento por amor a Dios o solo por miedo o vergüenza?" },
    l: { t: "La liturgia: confesarse antes de Navidad",
      intro: "En la tercera semana de Adviento muchas parroquias organizan celebraciones penitenciales. Es el momento ideal para preparar la casa del corazón. La Iglesia pide confesarse al menos una vez al año, y la Navidad es una ocasión preciosa.",
      pts: ["Acogida y, si se desea, una lectura de la Palabra.", "Confesión de los pecados y aceptación de la penitencia.", "Acto de contrición.", "Absolución: «Yo te absuelvo de tus pecados, en el nombre del Padre, y del Hijo, y del Espíritu Santo»."],
      dato: "El secreto de confesión es absoluto: el sacerdote no puede revelar nada de lo que escucha, bajo ninguna circunstancia (Catecismo 1467).",
      pensar: "¿Qué día de esta semana voy a confesarme?" },
    p: { t: "Los Padres: obediencia, no promesa",
      intro: "San Juan Crisóstomo, comentando esta parábola, explica que al Padre no le agrada la promesa, sino la obediencia. El segundo hijo dijo «sí» y su respuesta no valió nada; el primero empezó mal, pero terminó haciendo la voluntad del padre.",
      pts: ["Las palabras sin obras no sirven ante Dios.", "El arrepentimiento sincero abre la puerta del Reino.", "El santo Cura de Ars pasaba hasta dieciséis horas diarias confesando."],
      cita: { t: "Lo que agrada al Padre no es la promesa, sino la obediencia.", a: "Idea de san Juan Crisóstomo, Homilías sobre san Mateo, 67" },
      pensar: "¿Cuántas promesas a Dios necesito convertir en obediencia concreta?" },
    e: { t: "La vida: el «sí» de la vida",
      intro: "Todos hemos sido los dos hijos. Decimos «sí» en la Misa y no lo vivimos; decimos «no» y algo nos mueve a volver. Lo importante no es cómo empezamos, sino cómo terminamos. El Cura de Ars lo decía con ternura: es Dios quien corre tras el pecador.",
      pts: ["Revisar los «sí» incumplidos.", "Arrepentirse sin desesperar: Dios corre a nuestro encuentro.", "Confesarse antes de Navidad.", "Cumplir hoy algo concreto."],
      dato: "Reto de hoy: haz tu examen de conciencia y fija la fecha de tu confesión.",
      pensar: "¿Qué me impide volver a la viña hoy?" }
  },
  pausa: { t: "Gusten y vean qué bueno es el Señor", ref: "Sal 33,9", pasos: ["Respira despacio y recuerda una vez en que Dios te perdonó.", "Saborea esa experiencia en silencio.", "Reza: «Señor, me arrepiento y vuelvo a ti».", "Elige un «sí» para cumplir hoy."] },
  mitos: [["Basta con confesarme directamente con Dios.", "Cristo dio a la Iglesia el poder de perdonar (Jn 20,23)."], ["Mis pecados son demasiado grandes.", "La misericordia de Dios es más grande que cualquier pecado."], ["Lo que vale es la buena intención.", "Lo que agrada al Padre es la obediencia."], ["Confesarse es humillante.", "Es el abrazo del Padre que corre a nuestro encuentro."], ["El sacerdote contará lo que digo.", "El secreto de confesión es absoluto."]],
  quiz: [
    ["El padre pide a sus hijos ir a…", ["La ciudad", "La viña", "El templo"], 1],
    ["El hijo que hizo la voluntad del padre fue el que…", ["Dijo «sí» y no fue", "Dijo «no» y luego fue", "No respondió"], 1],
    ["La contrición perfecta nace del…", ["Miedo", "Amor a Dios", "Castigo"], 1],
    ["Sofonías anuncia un pueblo…", ["Rico y poderoso", "Pobre y humilde", "Grande y fuerte"], 1],
    ["El Cura de Ars enseñaba que quien corre primero es…", ["El pecador", "Dios", "El sacerdote"], 1],
    ["La Iglesia pide confesarse al menos…", ["Una vez al año", "Cada domingo", "Una vez en la vida"], 0]
  ],
  glosario: [["Contrición", "Dolor del alma por el pecado, con propósito de no volver a pecar."], ["Atrición", "Contrición imperfecta, motivada por el temor u otras razones."], ["Absolución", "Palabras con las que el sacerdote perdona los pecados en nombre de Cristo."], ["Anawim", "«Pobres del Señor»: humildes que confían solo en Dios."], ["Penitencia", "Obra que el penitente cumple para reparar el daño del pecado."]],
  lectio: [["Lectura", "Lee Mt 21,28-32. Ponte en el lugar de cada hijo."], ["Meditación", "¿Qué «sí» no he cumplido? ¿Qué «no» debo cambiar?"], ["Oración", "Reza el acto de contrición despacio, con el corazón."], ["Contemplación y acción", "Contempla al Padre que espera. Haz tu examen y fija tu confesión."]],
  examen: ["¿Cumplo lo que prometo a Dios y a los demás?", "¿Vivo una fe de apariencias o de hechos?", "¿Me arrepiento de verdad de mis pecados?", "¿Desespero de la misericordia de Dios?", "¿Trabajo en la «viña» del Señor: familia, trabajo, parroquia?", "¿Ya preparé mi confesión de Navidad?"],
  compromisos: [
    ["Oración", ["Rezar el acto de contrición cada noche.", "Rezar el salmo 33.", "Pasar un rato ante el Santísimo antes de confesarme."]],
    ["Palabra", ["Leer Mt 21,28-32.", "Leer Lc 15,11-32.", "Leer Sofonías 3."]],
    ["Reconciliación", ["Hacer un examen de conciencia.", "Pedir perdón a alguien.", "Confesarme esta semana."]],
    ["Coherencia", ["Cumplir una promesa pendiente.", "Decir «sí» solo si voy a cumplir.", "Reparar un daño causado."]],
    ["La viña", ["Ayudar en casa sin que me lo pidan.", "Servir en una tarea de la parroquia.", "Asumir un compromiso estable de servicio."]]
  ],
  semana: [["Mié 16", "Empieza la novena de Navidad."], ["Jue 17", "Primera antífona «Oh Sabiduría»."], ["Vie 18", "San José: obedece y protege."], ["Sáb 19", "Confía en Dios que cumple."], ["Dom 20", "Enciende la cuarta vela."]],
  conversar: ["¿Qué «sí» incumplidos tenemos como familia o comunidad?", "¿Cómo vivimos el perdón entre nosotros?", "¿Cuándo nos confesaremos antes de Navidad?"],
  llevar: { t: "No importa cómo empiezas, sino cómo terminas.", p: "Dios no quiere promesas, quiere tu vida. Vuelve a la viña: el Padre corre a tu encuentro." },
  graf: "flujo"
};
