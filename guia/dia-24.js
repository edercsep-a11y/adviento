/* Guía para el aula · Día 24 · 22 de diciembre de 2026 · Feria privilegiada de Adviento */
window.GUIA = {
  tema: "El Magníficat: la oración de alabanza y de gratitud",
  flujo: { t: "«Proclama mi alma la grandeza del Señor» (Lc 1,46)", tk: "Canto con María", pie: "«El Poderoso ha hecho obras grandes por mí» (Lc 1,49)",
    nodos: [["Ana", "ofrece a Samuel", "#E9C98E", "persona"], ["Su canto", "«mi corazón se alegra»", "#F2B45A", "musica"], ["María", "«proclama mi alma»", "#9FC3DD", "corazon"], ["Los humildes", "enaltecidos", "#C8463F", "mano"], ["Gratitud", "de generación en generación", "#4C9A5B", "sol"]] },
  docente: {
    biblia: { t: "Dos madres que cantan (1Sam 1-2; Lc 1,46-56)", p: [
      "Ana, que había sufrido por no tener hijos, había pedido a Dios un niño y prometió consagrárselo. Cuando nace Samuel y lo desteta, lo lleva al santuario de Siló y dice: «Este niño es el que yo pedía; el Señor me ha concedido lo que le pedí. Ahora yo se lo cedo al Señor». En lugar del salmo se canta el cántico de Ana: «Mi corazón se regocija en el Señor… Él levanta del polvo al desvalido y alza de la basura al pobre».",
      "En el Evangelio (Lc 1,46-56), María responde al saludo de Isabel con el Magníficat: «Proclama mi alma la grandeza del Señor, se alegra mi espíritu en Dios, mi Salvador, porque ha mirado la humildad de su esclava… El Poderoso ha hecho obras grandes por mí, su nombre es santo». Canta la misericordia de Dios de generación en generación: derriba del trono a los poderosos y enaltece a los humildes, a los hambrientos los colma de bienes, y es fiel a la promesa hecha a Abraham. María se queda unos tres meses con Isabel y vuelve a su casa."
    ]},
    teologia: { t: "La oración de alabanza y de acción de gracias", p: [
      "El Catecismo distingue varias formas de oración: bendición y adoración, petición, intercesión, acción de gracias y alabanza (Catecismo 2626-2643). La alabanza reconoce a Dios por lo que Él es; la acción de gracias, por lo que nos ha dado. El Magníficat es a la vez las dos: María canta la grandeza de Dios y le agradece lo que ha hecho en ella (Catecismo 2619).",
      "El Magníficat tiene también una dimensión profética y social: Dios mira a los pequeños, derriba a los soberbios y sacia a los hambrientos. No es una revancha, sino la revelación de un Dios que hace justicia a los últimos. La humildad de María es la clave: no se gloría de sí, sino de lo que Dios hizo en ella."
    ]},
    liturgia: { t: "Oh Rey de las naciones y el Magníficat en las Vísperas", p: [
      "La antífona de hoy dice: «Oh Rey de las naciones y Deseado de los pueblos, piedra angular de la Iglesia, que haces de dos pueblos uno solo: ven y salva al hombre que formaste del barro de la tierra». Cristo es el rey esperado por todos los pueblos, no solo por Israel.",
      "La Iglesia reza el Magníficat cada tarde en la oración de Vísperas de la Liturgia de las Horas: miles de monjes, religiosas, sacerdotes y laicos lo cantan cada día en todo el mundo. Precisamente durante el Magníficat se cantan, del 17 al 23 de diciembre, las antífonas «Oh»."
    ]},
    padres: { t: "San Ambrosio: el alma de María en cada uno", p: [
      "San Ambrosio, comentando el Magníficat, expresa un deseo precioso: que en cada cristiano esté el alma de María para glorificar al Señor, y que en cada uno esté el espíritu de María para alegrarse en Dios. Porque, aunque según la carne hay una sola madre de Cristo, según la fe Cristo es fruto de todos, cuando acogemos la Palabra.",
      "Para Ambrosio, María no se queda con nada: todo lo devuelve en alabanza. San Francisco de Asís la saludaba con un título hermoso: «virgen hecha iglesia», porque en ella la Iglesia aprende a acoger, a alabar y a dar a Cristo al mundo."
    ]},
    vida: { t: "Aprender a alabar y agradecer", p: [
      "Solemos rezar para pedir. El Magníficat nos enseña otra forma de oración: alabar y agradecer. María no pide nada: reconoce lo que Dios ha hecho y canta. Ana tampoco pide: devuelve a Dios lo que recibió. Antes de la Navidad, revisemos el año con ojos agradecidos: ¿qué obras grandes ha hecho Dios por mí?",
      "Para quien guía: hoy es día de gratitud. Proponga que cada estudiante escriba su propio Magníficat. Si es posible, cante el Magníficat con ellos. Valore el año escolar con un momento de acción de gracias: lo aprendido, los amigos, los desafíos superados."
    ]}
  },
  grados: [
    /* 0 · Inicial 3 años */
    { obj: "Descubrir que podemos cantar a Dios para darle gracias.",
      mat: ["instrumentos sencillos (panderetas, maracas)", "ficha"],
      eval: "Canta y toca un instrumento para Dios.",
      saber: { b: "María cantó muy feliz a Dios: «¡Gracias, Dios, por todo!».", t: "Dios es bueno y nos da muchas cosas.", l: "Ya casi es Navidad: ¡faltan dos días!", p: "Un santo decía que todos podemos cantar como María.", e: "Dar gracias cantando." },
      graf: "flujo", grafTxt: "Cantamos con María.",
      sesion: { inicio: { min: 10, pasos: ["Encienda las cuatro velas.", "Reparta instrumentos sencillos."] },
        desarrollo: { min: 20, pasos: ["Cuente que María cantó a Dios de alegría.", "Canten juntos una canción de gratitud con instrumentos.", "Pinten la ficha."] },
        cierre: { min: 10, pasos: ["Cada niño dice «¡Gracias, Dios!».", "Oración final."] } },
      tips: ["Los instrumentos pueden ser caseros.", "Haga una pequeña fiesta musical.", "Cuente cuántos días faltan."],
      ficha: { hoy: "María estaba tan feliz que cantó a Dios: «¡Mi alma alaba al Señor!». Yo también canto y doy gracias a Dios por todo lo bueno.", acts: [{ t: "Pinta a María cantando y las notas musicales.", tipo: "nada" }, { t: "Dibuja algo por lo que das gracias a Dios.", tipo: "dibujo", alto: 70 }], comp: "Canto una canción a Jesús con mi familia.", ora: "¡Gracias, Dios, por todo!" } },
    /* 1 · Inicial 4 años */
    { obj: "Reconocer que María alababa a Dios con alegría.",
      mat: ["música", "corazones de papel", "ficha"],
      eval: "Nombra tres cosas por las que da gracias.",
      saber: { b: "María dijo: «Mi alma alaba al Señor».", t: "Dios hace cosas grandes por nosotros.", l: "Antífona: «Oh Rey de las naciones».", p: "San Ambrosio: que cada uno tenga el corazón de María.", e: "Alabar a Dios." },
      graf: "flujo", grafTxt: "Mi alma alaba al Señor.",
      sesion: { inicio: { min: 10, pasos: ["Encienda las cuatro velas.", "Ponga música alegre."] },
        desarrollo: { min: 20, pasos: ["Cuente el canto de María.", "Cada niño escribe o dibuja en un corazón algo por lo que da gracias.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Peguen los corazones junto al pesebre.", "Oración final."] } },
      tips: ["Ayude a escribir a los que no saben.", "Valore las gratitudes sencillas.", "Use los corazones en Navidad."],
      ficha: { hoy: "María cantó: «Mi alma alaba al Señor, porque ha hecho cosas grandes por mí». Dios también ha hecho cosas grandes por mí: mi familia, mis amigos, mi vida.", acts: [{ t: "Pinta las notas de alegría.", tipo: "nada" }, { t: "Marca por qué das gracias.", tipo: "marcar", items: ["Mi familia", "Mis amigos", "Mi casa", "Jesús"] }, { t: "Dibuja tu corazón alegre.", tipo: "dibujo", alto: 44 }], comp: "Digo «gracias» a todos los que me ayudan hoy.", ora: "Mi alma alaba al Señor." } },
    /* 2 · Inicial 5 años */
    { obj: "Comprender que Dios mira a los pequeños y humildes.",
      mat: ["Biblia infantil", "ficha"],
      eval: "Explica que Dios ama a los pequeños.",
      saber: { b: "Lc 1,48: «Ha mirado la humildad de su esclava».", t: "Dios ama especialmente a los pequeños y humildes.", l: "Faltan dos días para Navidad.", p: "San Francisco: María es la Reina humilde.", e: "Ser humilde y agradecido." },
      graf: "flujo", grafTxt: "Dios mira a los pequeños.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunte: ¿Dios ama más a los grandes o a los pequeños?"] },
        desarrollo: { min: 25, pasos: ["Lean una parte del Magníficat.", "Expliquen: Dios mira a los pequeños con amor.", "Trabajen la ficha."] },
        cierre: { min: 7, pasos: ["Canten algo para Dios.", "Oración final."] } },
      tips: ["Relacione con la Navidad: Dios se hace pequeño.", "Valore a todos por igual.", "Destaque la gratitud."],
      ficha: { hoy: "María cantó: «Dios miró mi pequeñez y ha hecho cosas grandes por mí». Dios ama mucho a los pequeños y humildes. ¡Por eso Jesús nació pequeño en Belén!", acts: [{ t: "Pinta el camino del canto de María.", tipo: "nada" }, { t: "Une.", tipo: "unir", izq: ["María", "Ana", "Dios"], der: ["Mira a los pequeños", "Cantó el Magníficat", "Le dio su hijo Samuel a Dios"] }, { t: "Dibuja al Niño Jesús pequeño en el pesebre.", tipo: "dibujo", alto: 40 }], comp: "Trato bien a los más pequeños de mi casa.", ora: "Gracias, Dios, porque me miras con amor." } },
    /* 3 · 1.º Primaria */
    { obj: "Conocer el Magníficat como canto de alabanza de María.",
      mat: ["Biblia", "texto del Magníficat", "ficha"],
      eval: "Reza la primera parte del Magníficat.",
      saber: { b: "Lc 1,46-49: «Proclama mi alma la grandeza del Señor».", t: "Alabar a Dios es reconocer lo bueno que es.", l: "La Iglesia reza el Magníficat cada tarde.", p: "San Ambrosio: que todos tengamos el alma de María.", e: "Alabar a Dios cada día." },
      graf: "flujo", grafTxt: "Proclama mi alma.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunte: ¿qué es alabar?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-50.", "Memoricen la primera frase.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Canten o reciten el Magníficat.", "Oración final."] } },
      tips: ["Use una versión cantada si es posible.", "Explique «proclamar» y «alabar».", "Invite a rezarlo en casa."],
      ficha: { hoy: "Cuando Isabel la saludó, María cantó: «Proclama mi alma la grandeza del Señor, se alegra mi espíritu en Dios, mi Salvador». Este canto se llama Magníficat. La Iglesia lo reza todas las tardes.", acts: [{ t: "Completa.", tipo: "completar", texto: "«Proclama mi ___ la grandeza del Señor». Este canto se llama ___. La Iglesia lo reza cada ___.", banco: ["alma", "Magníficat", "tarde"] }, { t: "Escribe una frase para alabar a Dios.", tipo: "lineas", n: 2 }, { t: "Dibuja a María cantando.", tipo: "dibujo", alto: 34 }], comp: "Rezo la primera frase del Magníficat al dormir.", ora: "Proclama mi alma la grandeza del Señor." } },
    /* 4 · 2.º Primaria */
    { obj: "Conocer a Ana, la madre de Samuel, y su gratitud.",
      mat: ["Biblia", "ficha"],
      eval: "Cuenta la historia de Ana y Samuel.",
      saber: { b: "1Sam 1,27-28: «Este niño es el que yo pedía; ahora se lo cedo al Señor».", t: "Todo lo que tenemos es regalo de Dios.", l: "Antífona: «Oh Rey de las naciones».", p: "San Ambrosio: María devuelve todo a Dios en alabanza.", e: "Devolver a Dios con gratitud." },
      graf: "flujo", grafTxt: "Ana da gracias.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunte: ¿qué harías con un regalo muy esperado?"] },
        desarrollo: { min: 27, pasos: ["Cuente la historia de Ana: pidió un hijo, nació Samuel y lo ofreció a Dios.", "Comparen el canto de Ana con el de María.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Ofrezcan a Dios algo propio.", "Oración final."] } },
      tips: ["Relacione con Isabel (día 21).", "Destaque la generosidad de Ana.", "Ofrezcan simbólicamente un talento."],
      ficha: { hoy: "Ana pidió mucho tiempo a Dios un hijo. Cuando nació Samuel, lo llevó al templo y dijo: «Este niño es el que yo pedía. Ahora se lo ofrezco al Señor». Luego cantó de alegría, como después cantaría María.", acts: [{ t: "Une.", tipo: "unir", izq: ["Ana", "Samuel", "María"], der: ["Cantó el Magníficat", "Mamá de Samuel", "Hijo ofrecido a Dios"] }, { t: "¿Qué puedes ofrecer tú a Dios?", tipo: "lineas", n: 2 }, { t: "Dibuja a Ana con el niño Samuel en el templo.", tipo: "dibujo", alto: 30 }], comp: "Ofrezco a Dios mi día con alegría.", ora: "Señor, todo te lo ofrezco." } },
    /* 5 · 3.º Primaria */
    { obj: "Distinguir la oración de alabanza, de petición y de acción de gracias.",
      mat: ["Biblias", "tarjetas de oraciones", "ficha"],
      eval: "Clasifica oraciones según su tipo.",
      saber: { b: "Lc 1,46-55: el Magníficat alaba y agradece.", t: "Formas de oración: alabanza, petición, intercesión y acción de gracias.", l: "El Magníficat se reza en las Vísperas.", p: "San Ambrosio: el alma de María glorifica al Señor.", e: "Equilibrar mi oración." },
      graf: "flujo", grafTxt: "Formas de oración.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿para qué rezas normalmente?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-55.", "Clasifiquen tarjetas: alabanza, petición, intercesión, gracias.", "Escriban una oración de cada tipo.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Recen una oración de cada tipo.", "Oración final."] } },
      tips: ["El juego de clasificación es muy didáctico.", "Muestre que el Magníficat no pide nada.", "Proponga más alabanza y gratitud."],
      ficha: { hoy: "Hay distintas formas de rezar: pedir (petición), pedir por otros (intercesión), dar gracias (acción de gracias) y reconocer lo grande que es Dios (alabanza). El Magníficat de María es alabanza y gratitud: ¡no pide nada! Solo canta lo que Dios ha hecho.", acts: [{ t: "Escribe una oración de alabanza.", tipo: "lineas", n: 2 }, { t: "Escribe una oración de acción de gracias.", tipo: "lineas", n: 2 }, { t: "¿Qué tipo de oración rezas más? ¿Cuál te falta?", tipo: "lineas", n: 2 }], comp: "Hoy rezo solo para alabar y dar gracias.", ora: "Te alabamos, Señor, y te damos gracias." } },
    /* 6 · 4.º Primaria */
    { obj: "Analizar el mensaje del Magníficat sobre los humildes y los poderosos.",
      mat: ["Biblias", "ficha"],
      eval: "Explica qué hace Dios según el Magníficat.",
      saber: { b: "Lc 1,51-53: derriba a los poderosos, enaltece a los humildes, colma de bienes a los hambrientos.", t: "Dios está del lado de los pequeños.", l: "Antífona «Oh Rey de las naciones».", p: "San Francisco: María, Reina humilde.", e: "Ponerme del lado de los pequeños." },
      graf: "flujo", grafTxt: "Dios enaltece a los humildes.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿de qué lado está Dios?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,51-55.", "Hagan dos columnas: lo que Dios hace con los soberbios y con los humildes.", "Relacionen con Navidad: Dios nace pobre.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Compromiso con los pequeños.", "Oración final."] } },
      tips: ["Evite lecturas de odio a los ricos: hable de humildad.", "Relacione con el pesebre.", "Proponga ayudar a alguien necesitado."],
      ficha: { hoy: "María canta que Dios «derriba del trono a los poderosos y enaltece a los humildes; a los hambrientos los colma de bienes». Dios está del lado de los pequeños y de los pobres. Por eso Jesús no nació en un palacio, sino en un pesebre.", acts: [{ t: "Escribe qué hace Dios con los soberbios y con los humildes.", tipo: "lineas", n: 3 }, { t: "¿Por qué Jesús nació pobre?", tipo: "lineas", n: 2 }, { t: "¿Cómo puedes ponerte del lado de los pequeños?", tipo: "lineas", n: 2 }], comp: "Ayudo a alguien que tiene menos que yo.", ora: "Señor, que esté del lado de los pequeños." } },
    /* 7 · 5.º Primaria */
    { obj: "Comparar el cántico de Ana y el Magníficat.",
      mat: ["Biblias", "cuadro comparativo", "ficha"],
      eval: "Identifica tres semejanzas entre los dos cánticos.",
      saber: { b: "1Sam 2,1-8 y Lc 1,46-55.", t: "María conoce y reza la Escritura de su pueblo.", l: "Hoy, en lugar del salmo, se reza el cántico de Ana.", p: "San Ambrosio: el espíritu de María para alegrarse en Dios.", e: "Rezar con la Biblia." },
      graf: "flujo", grafTxt: "Dos cánticos hermanos.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿María conocía la Biblia?"] },
        desarrollo: { min: 27, pasos: ["Lean 1Sam 2,1-8 y Lc 1,46-55.", "Completen un cuadro con semejanzas.", "Concluyan: María rezaba con la Escritura.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Recen el Magníficat.", "Oración final."] } },
      tips: ["Use colores para marcar semejanzas.", "Destaque que María conocía la Palabra.", "Proponga rezar con salmos."],
      ficha: { hoy: "Mil años antes de María, Ana cantó: «Mi corazón se regocija en el Señor… Él levanta del polvo al desvalido». María canta algo muy parecido: «Se alegra mi espíritu en Dios… enaltece a los humildes». María conocía y rezaba la Escritura de su pueblo, y la hizo suya.", acts: [{ t: "Escribe tres semejanzas entre el cántico de Ana y el de María.", tipo: "lineas", n: 3 }, { t: "¿Qué nos enseña que María rezara con la Biblia?", tipo: "lineas", n: 2 }, { t: "Elige un versículo bíblico para hacerlo tu oración.", tipo: "lineas", n: 2 }], comp: "Rezo con un salmo cada día.", ora: "Mi corazón se regocija en el Señor." } },
    /* 8 · 6.º Primaria */
    { obj: "Escribir el propio Magníficat a partir de la experiencia personal.",
      mat: ["Biblias", "hojas decoradas", "ficha"],
      eval: "Escribe un Magníficat personal.",
      saber: { b: "Lc 1,49: «El Poderoso ha hecho obras grandes por mí».", t: "La acción de gracias reconoce los dones de Dios (Catecismo 2637-2638).", l: "Magníficat: oración diaria de la Iglesia.", p: "San Ambrosio: que cada uno tenga el alma de María.", e: "Hacer memoria agradecida del año." },
      graf: "flujo", grafTxt: "Mi propio Magníficat.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿qué cosas grandes hizo Dios por ti este año?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-55.", "Hagan memoria del año: logros, amigos, desafíos superados.", "Escriban su propio Magníficat.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Algunos leen su Magníficat.", "Oración final."] } },
      tips: ["Cree un ambiente de calma.", "Respete la privacidad.", "Exponga los textos voluntarios."],
      ficha: { hoy: "María cantó: «El Poderoso ha hecho obras grandes por mí». Tú también puedes escribir tu Magníficat: un canto de gratitud por las cosas grandes que Dios ha hecho en tu vida este año. San Ambrosio deseaba que cada uno tuviera el alma de María para alabar al Señor.", acts: [{ t: "Escribe cinco cosas grandes que Dios hizo por ti este año.", tipo: "lineas", n: 3 }, { t: "Escribe tu propio Magníficat (empieza: «Proclama mi alma…»).", tipo: "lineas", n: 4 }], comp: "Leo mi Magníficat ante el pesebre en Navidad.", ora: "El Poderoso ha hecho obras grandes por mí." } },
    /* 9 · 1.º Secundaria */
    { obj: "Reflexionar sobre la gratitud como actitud de vida.",
      mat: ["Biblias", "ficha"],
      eval: "Identifica motivos de gratitud y obstáculos para agradecer.",
      saber: { b: "Lc 1,46-55 y 1Sam 2,1-8.", t: "La gratitud es reconocer que todo es don.", l: "Magníficat en Vísperas.", p: "San Ambrosio: María devuelve todo a Dios.", e: "Vivir agradecidos." },
      graf: "flujo", grafTxt: "Una vida agradecida.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿por qué nos cuesta agradecer?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-55.", "Analicen obstáculos: dar todo por sentado, compararse, quejarse.", "Hagan un ejercicio de gratitud.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Compartan motivos de gratitud.", "Oración final."] } },
      tips: ["Mencione estudios sobre gratitud y bienestar.", "Valore la gratitud cotidiana.", "Proponga un diario de gratitud."],
      ficha: { hoy: "María no se queja ni se compara: reconoce lo que Dios ha hecho y canta. Muchas veces damos todo por sentado o nos fijamos solo en lo que falta. La gratitud es una forma de mirar la vida: reconocer que todo es don. Quien agradece vive con más alegría.", acts: [{ t: "¿Qué te impide agradecer más?", tipo: "lineas", n: 2 }, { t: "Escribe diez cosas por las que estás agradecido.", tipo: "lineas", n: 4 }, { t: "¿A quién no has agradecido y deberías hacerlo?", tipo: "lineas", n: 2 }], comp: "Empiezo un diario de gratitud y escribo tres cosas cada noche.", ora: "Gracias, Señor, porque todo es don." } },
    /* 10 · 2.º Secundaria */
    { obj: "Analizar la dimensión profética y social del Magníficat.",
      mat: ["Biblias", "ficha"],
      eval: "Explica la «revolución» del Magníficat.",
      saber: { b: "Lc 1,51-53: inversión de suertes.", t: "Dios hace justicia a los humildes y hambrientos.", l: "Antífona «Oh Rey de las naciones».", p: "San Francisco: María, virgen hecha iglesia.", e: "Construir un mundo según el Magníficat." },
      graf: "flujo", grafTxt: "La revolución de Dios.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿qué tiene de revolucionario el canto de una joven pobre?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-55.", "Analicen los verbos de Dios: dispersa, derriba, enaltece, colma, despide.", "Relacionen con la doctrina social de la Iglesia.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Compromiso de justicia.", "Oración final."] } },
      tips: ["Aclare que no es una ideología política.", "Destaque la humildad como clave.", "Conecte con el día 18 (pobres)."],
      ficha: { hoy: "El Magníficat es un canto revolucionario: Dios dispersa a los soberbios, derriba a los poderosos, enaltece a los humildes, colma de bienes a los hambrientos y despide vacíos a los ricos. No es una revancha, sino la revelación de un Dios que hace justicia a los últimos. María, joven y pobre, lo canta con alegría.", acts: [{ t: "Escribe los verbos que describen lo que hace Dios en Lc 1,51-53.", tipo: "lineas", n: 3 }, { t: "¿Por qué decimos que es un canto revolucionario?", tipo: "lineas", n: 2 }, { t: "¿Cómo puedes construir un mundo según el Magníficat?", tipo: "lineas", n: 2 }], comp: "Hago un gesto de justicia con alguien marginado.", ora: "Señor, enaltece a los humildes a través de mí." } },
    /* 11 · 3.º Secundaria */
    { obj: "Comprender las formas de oración según el Catecismo.",
      mat: ["Biblias", "Catecismo (2626-2643)", "ficha"],
      eval: "Describe las cinco formas de oración.",
      saber: { b: "Lc 1,46-55: alabanza y acción de gracias.", t: "Formas de oración: bendición y adoración, petición, intercesión, acción de gracias y alabanza (Catecismo 2626-2643).", l: "La Liturgia de las Horas: el Magníficat en Vísperas.", p: "San Ambrosio: el espíritu de María para alegrarse en Dios.", e: "Una vida de oración completa." },
      graf: "flujo", grafTxt: "Las formas de la oración.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿tu oración es solo pedir?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-55.", "Lean Catecismo 2626-2643 por grupos.", "Presenten cada forma de oración con un ejemplo.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Recen juntos las Vísperas o el Magníficat.", "Oración final."] } },
      tips: ["Use una app de la Liturgia de las Horas.", "Destaque la alabanza: la más desinteresada.", "Proponga un plan de oración."],
      ficha: { hoy: "El Catecismo describe cinco formas de oración: bendición y adoración, petición, intercesión, acción de gracias y alabanza (2626-2643). La alabanza es la más desinteresada: alaba a Dios por lo que Él es. El Magníficat une alabanza y acción de gracias. La Iglesia lo reza cada tarde en las Vísperas.", acts: [{ t: "Escribe las cinco formas de oración y un ejemplo de cada una.", tipo: "lineas", n: 4 }, { t: "¿Por qué la alabanza es la oración más desinteresada?", tipo: "lineas", n: 2 }, { t: "¿Qué forma de oración te falta practicar?", tipo: "lineas", n: 2 }], comp: "Rezo el Magníficat en las Vísperas de hoy.", ora: "Te alabamos, te bendecimos, te damos gracias." } },
    /* 12 · 4.º Secundaria */
    { obj: "Analizar la estructura teológica del Magníficat.",
      mat: ["Biblias", "Catecismo 2619", "ficha"],
      eval: "Identifica las partes del Magníficat y su contenido teológico.",
      saber: { b: "Lc 1,46-55: tres partes: lo que Dios hizo en María, en la historia y con Israel.", t: "El Magníficat es el cántico de la Madre de Dios y de la Iglesia (Catecismo 2619).", l: "Las antífonas «Oh» se cantan durante el Magníficat.", p: "San Ambrosio: según la fe, Cristo es fruto de todos.", e: "Hacer del Magníficat mi oración." },
      graf: "flujo", grafTxt: "El cántico de la Iglesia.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿cómo está organizado el Magníficat?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-55.", "Dividan en tres partes: María (46-50), la historia (51-53), Israel (54-55).", "Lean Catecismo 2619.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Canten el Magníficat.", "Oración final."] } },
      tips: ["El análisis estructural ayuda a memorizar.", "Destaque la fidelidad de Dios a Abraham.", "Relacione con la Iglesia que canta."],
      ficha: { hoy: "El Magníficat tiene tres partes: lo que Dios hizo en María (Lc 1,46-50), lo que hace en la historia con los humildes y los soberbios (51-53) y su fidelidad a Israel y a Abraham (54-55). El Catecismo lo llama cántico de la Madre de Dios y de la Iglesia (2619). San Ambrosio deseaba el alma de María en cada creyente.", acts: [{ t: "Escribe las tres partes del Magníficat y su contenido.", tipo: "lineas", n: 3 }, { t: "¿Por qué es también el cántico de la Iglesia?", tipo: "lineas", n: 2 }, { t: "¿Qué parte te dice más hoy?", tipo: "lineas", n: 2 }], comp: "Memorizo el Magníficat.", ora: "Su misericordia llega de generación en generación." } },
    /* 13 · 5.º Secundaria */
    { obj: "Cerrar la etapa escolar con un Magníficat personal.",
      mat: ["Biblias", "hojas decoradas", "ficha"],
      eval: "Escribe su Magníficat de fin de etapa.",
      saber: { b: "Lc 1,46-55.", t: "La gratitud es memoria del corazón.", l: "Magníficat: canto de la Iglesia cada tarde.", p: "San Francisco: «Salve, Señora, santa Reina».", e: "Agradecer la etapa que termina." },
      graf: "flujo", grafTxt: "Mi Magníficat de promoción.",
      sesion: { inicio: { min: 8, pasos: ["Encienda las velas.", "Pregunta: ¿qué obras grandes hizo Dios en tus años de colegio?"] },
        desarrollo: { min: 27, pasos: ["Lean Lc 1,46-55.", "Hagan memoria de su etapa escolar.", "Escriban su Magníficat de fin de etapa.", "Trabajen la ficha."] },
        cierre: { min: 10, pasos: ["Lectura voluntaria de algunos Magníficat.", "Oración de gratitud de la promoción."] } },
      tips: ["Momento muy emotivo: cuide el ambiente.", "Puede compilarse en un libro de promoción.", "Invite a los docentes a escuchar."],
      ficha: { hoy: "María cantó lo que Dios había hecho en ella. Al terminar tu etapa escolar, mira atrás: amigos, profesores, aprendizajes, dificultades superadas, momentos de fe. Escribe tu propio Magníficat: «Proclama mi alma la grandeza del Señor, porque…».", acts: [{ t: "Escribe cinco «obras grandes» de Dios en tu etapa escolar.", tipo: "lineas", n: 3 }, { t: "Escribe tu Magníficat de fin de etapa.", tipo: "lineas", n: 5 }], comp: "Agradezco a mis profesores y compañeros por estos años.", ora: "Proclama mi alma la grandeza del Señor." } }
  ]
};

window.GUIA.familia = {
  t: "Nuestro Magníficat familiar",
  obj: "Hacer en familia memoria agradecida del año y cantar la alabanza a Dios con María.",
  pasos: [
    { m: "Preparamos", min: 5, p: ["Enciendan las cuatro velas y continúen la novena.", "Pongan música suave o el Magníficat cantado."] },
    { m: "Escuchamos", min: 8, p: ["Lean Lc 1,46-55.", "Pregunten: ¿qué obras grandes hizo Dios por nuestra familia este año?"] },
    { m: "Vivimos", min: 7, p: ["Cada uno dice tres motivos de gratitud del año.", "Escriban juntos un «Magníficat familiar» y pónganlo en el pesebre."] },
    { m: "Rezamos", min: 5, p: ["Recen el Magníficat juntos.", "Terminen con la antífona: «Oh Rey de las naciones, ven y salva al hombre»."] }
  ],
  tip: "Lean su Magníficat familiar en la cena de Nochebuena, antes de bendecir la mesa."
};

window.GUIA.grupo = {
  t: "Una comunidad que alaba",
  obj: "Hacer memoria agradecida del año del grupo y rezar juntos el Magníficat.",
  pasos: [
    { m: "Oración inicial", min: 10, p: ["Enciendan la corona y recen juntos las Vísperas o el Magníficat.", "Antífona «Oh Rey de las naciones»."] },
    { m: "Palabra", min: 15, p: ["Lectura de 1Sam 1,24-28 y Lc 1,46-56.", "Comenten la frase de san Ambrosio."] },
    { m: "Diálogo", min: 20, p: ["¿Qué obras grandes hizo Dios en nuestro grupo este año?", "¿A quién tenemos que agradecer?"] },
    { m: "Compromiso y envío", min: 15, p: ["Escriban un Magníficat comunitario.", "Planifiquen un gesto de gratitud a los servidores de la parroquia."] }
  ],
  tip: "Lean el Magníficat comunitario en la Misa de Navidad o compártanlo en el mural parroquial."
};

window.GUIA.profundiza = {
  intro: "Dos madres cantan: Ana, que ofrece a su hijo Samuel a Dios, y María, que proclama la grandeza del Señor. El Magníficat es la oración de quien lo ha recibido todo de Dios. A dos días de Navidad, recorre las cinco estaciones y escribe tu propio canto de gratitud.",
  tiempo: "30 a 40 minutos",
  objetivos: ["Comprender el Magníficat y su relación con el cántico de Ana.", "Conocer las formas de oración, especialmente la alabanza y la acción de gracias.", "Hacer memoria agradecida del año y escribir mi propio Magníficat."],
  empezar: { t: "Piensa en tu año", p: "Diciembre es tiempo de balances: lo que logramos, lo que no, lo que perdimos, lo que ganamos. Muchas veces el balance se queda en lo que faltó. María propone otra mirada: «El Poderoso ha hecho obras grandes por mí». No niega las dificultades, pero empieza por la gratitud.", q: "¿Qué «obras grandes» hizo Dios por mí este año, aunque haya sido difícil?" },
  mapa: [["Biblia", "Dos madres cantan"], ["Teología", "Alabar y agradecer"], ["Liturgia", "Oh Rey de las naciones"], ["Padres", "El alma de María"], ["Vida", "Una vida agradecida"]],
  cartas: {
    b: { t: "La Palabra: dos madres cantan",
      intro: "Ana había pedido un hijo con lágrimas. Cuando nace Samuel, lo devuelve a Dios y canta. Mil años después, María, que lleva en su seno al Hijo de Dios, responde al saludo de Isabel con el canto más hermoso del Nuevo Testamento.",
      pts: ["«Este niño es el que yo pedía… Ahora yo se lo cedo al Señor» (1Sam 1,27-28).", "«Mi corazón se regocija en el Señor… Él levanta del polvo al desvalido» (1Sam 2,1.8).", "«Proclama mi alma la grandeza del Señor, se alegra mi espíritu en Dios, mi Salvador» (Lc 1,46-47).", "«Derriba del trono a los poderosos y enaltece a los humildes» (Lc 1,52).", "«Su misericordia llega a sus fieles de generación en generación» (Lc 1,50)."],
      dato: "«Magníficat» es la primera palabra del canto en latín: Magnificat anima mea Dominum, «proclama mi alma la grandeza del Señor».",
      pensar: "¿Qué he recibido de Dios que debería devolverle, como Ana?" },
    t: { t: "La fe: alabar y agradecer",
      intro: "Solemos rezar para pedir. El Catecismo describe cinco formas de oración: bendición y adoración, petición, intercesión, acción de gracias y alabanza. El Magníficat une las dos últimas: alaba a Dios por lo que es y le agradece lo que ha hecho.",
      pts: ["Formas de oración: bendición, petición, intercesión, acción de gracias, alabanza (Catecismo 2626-2643).", "La alabanza reconoce a Dios por sí mismo, no por lo que da (Catecismo 2639).", "El Magníficat es el cántico de la Madre de Dios y de la Iglesia (Catecismo 2619).", "Tiene una dimensión profética: Dios enaltece a los humildes y sacia a los hambrientos."],
      dato: "El Magníficat tiene tres partes: lo que Dios hizo en María, lo que hace en la historia y su fidelidad a Israel.",
      pensar: "¿Qué proporción de mi oración es alabanza y gratitud, y cuánta es petición?" },
    l: { t: "La liturgia: Oh Rey de las naciones",
      intro: "La antífona de hoy invoca a Cristo como Rey de todos los pueblos y piedra angular que une. Y nos recuerda que el Magníficat es la oración de cada tarde: la Iglesia lo canta en las Vísperas en todo el mundo.",
      pts: ["«Oh Rey de las naciones y Deseado de los pueblos, piedra angular de la Iglesia…».", "«…que haces de dos pueblos uno solo: ven y salva al hombre que formaste del barro».", "El Magníficat se reza cada día en las Vísperas.", "Las antífonas «Oh» se cantan precisamente antes y después del Magníficat."],
      dato: "La Liturgia de las Horas es la oración oficial de la Iglesia; cualquier laico puede rezarla, también con aplicaciones móviles.",
      pensar: "¿Podría rezar las Vísperas con la Iglesia, al menos estos días?" },
    p: { t: "Los Padres: el alma de María en cada uno",
      intro: "San Ambrosio, comentando el Magníficat, expresa un deseo: que en cada cristiano esté el alma de María para glorificar al Señor y su espíritu para alegrarse en Dios. Según la carne, Cristo tiene una sola madre; según la fe, Cristo nace en todos los que acogen la Palabra.",
      pts: ["María no se queda con nada: todo lo devuelve en alabanza.", "Cada creyente puede hacer suyo el canto de María.", "San Francisco de Asís la saludaba: «virgen hecha iglesia»."],
      cita: { t: "Que en cada uno esté el alma de María para glorificar al Señor.", a: "San Ambrosio, Exposición del Evangelio según san Lucas, libro II" },
      pensar: "¿Tengo un alma que glorifica o un alma que se queja?" },
    e: { t: "La vida: una vida agradecida",
      intro: "María no pide nada en el Magníficat: reconoce lo que Dios ha hecho y canta. Ana tampoco pide: devuelve lo recibido. Antes de Navidad, revisemos el año con ojos agradecidos y aprendamos una forma de rezar que muchas veces olvidamos.",
      pts: ["Hacer memoria: ¿qué obras grandes hizo Dios este año?", "Agradecer a las personas: familia, amigos, maestros.", "Devolver a Dios: ofrecer lo recibido.", "Escribir mi propio Magníficat."],
      dato: "Reto de hoy: escribe tu Magníficat personal y léelo en la Nochebuena ante el pesebre.",
      pensar: "¿Por qué tres cosas daré gracias en la cena de Nochebuena?" }
  },
  pausa: { t: "El Poderoso ha hecho obras grandes por mí, su nombre es santo", ref: "Lc 1,49", pasos: ["Cierra los ojos y recorre tu año mes a mes.", "Detente en tres «obras grandes» de Dios.", "Dale gracias por cada una.", "Termina: «Proclama mi alma la grandeza del Señor»."] },
  mitos: [["Rezar es pedir cosas.", "Rezar es también alabar y agradecer."], ["El Magníficat es un canto solo para María.", "Es el cántico de toda la Iglesia, cada tarde."], ["Dios está del lado de los fuertes.", "Dios enaltece a los humildes."], ["Solo se agradece cuando todo va bien.", "María agradece en medio de la incertidumbre."], ["La Liturgia de las Horas es solo para sacerdotes.", "Cualquier fiel puede rezarla."]],
  quiz: [
    ["Ana era la madre de…", ["Samuel", "Sansón", "Juan"], 0],
    ["«Magníficat» es la primera palabra en…", ["Griego", "Latín", "Arameo"], 1],
    ["Según el Magníficat, Dios enaltece a…", ["Los poderosos", "Los humildes", "Los sabios"], 1],
    ["La Iglesia reza el Magníficat en…", ["Laudes", "Vísperas", "Completas"], 1],
    ["La antífona de hoy es…", ["Oh Rey de las naciones", "Oh Emmanuel", "Oh Adonai"], 0],
    ["San Ambrosio deseaba que en cada uno estuviera…", ["El alma de María", "La fuerza de Pedro", "La sabiduría de Salomón"], 0]
  ],
  glosario: [["Magníficat", "Cántico de María (Lc 1,46-55)."], ["Alabanza", "Oración que reconoce a Dios por lo que Él es."], ["Acción de gracias", "Oración que agradece los dones recibidos."], ["Vísperas", "Oración de la tarde de la Liturgia de las Horas."], ["Cántico de Ana", "Canto de la madre de Samuel (1Sam 2,1-10)."]],
  lectio: [["Lectura", "Lee Lc 1,46-55 en voz alta, como un canto."], ["Meditación", "¿Qué obras grandes ha hecho Dios por mí?"], ["Oración", "Escribe tu propio Magníficat."], ["Contemplación y acción", "Contempla a María cantando. Agradece a tres personas hoy."]],
  examen: ["¿Mi oración es solo pedir?", "¿Reconozco lo que Dios ha hecho por mí?", "¿Me quejo más de lo que agradezco?", "¿Estoy del lado de los humildes?", "¿Devuelvo a Dios lo que me ha dado?", "¿Con qué gratitud llego a la Navidad?"],
  compromisos: [
    ["Oración", ["Rezar el Magníficat hoy.", "Rezar las Vísperas hasta Navidad.", "Hacer una hora de alabanza."]],
    ["Palabra", ["Leer Lc 1,46-56.", "Leer 1Sam 1-2.", "Memorizar el Magníficat."]],
    ["Gratitud", ["Escribir tres motivos de gratitud.", "Agradecer en persona a tres personas.", "Escribir mi Magníficat del año."]],
    ["Humildad", ["No presumir de nada hoy.", "Reconocer en público un don de otro.", "Servir en algo humilde en Navidad."]],
    ["Ofrenda", ["Ofrecer a Dios mi día.", "Donar algo valioso para mí.", "Ofrecer un talento al servicio de la parroquia."]]
  ],
  semana: [["Mié 23", "Su nombre es Juan. Oh Emmanuel."], ["Jue 24", "Nochebuena: pon al Niño en el pesebre."], ["Vie 25", "¡Feliz Navidad!"]],
  conversar: ["¿Qué obras grandes hizo Dios en nuestra familia o comunidad este año?", "¿A quién tenemos que agradecer?", "¿Cómo podemos cantar juntos un Magníficat?"],
  llevar: { t: "El Poderoso ha hecho obras grandes por ti.", p: "Antes de pedir, agradece. Que tu alma, como la de María, proclame la grandeza del Señor." },
  graf: "flujo"
};
