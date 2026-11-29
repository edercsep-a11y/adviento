/*
  ENCENDIDO DE LA VELA · domingos de Adviento · Divina Data
  Cada domingo se enciende una vela más de la corona. Primero el rito y la oración;
  con la vela encendida empieza la meditación del día.
  Lecturas breves en traducción propia. Oraciones redactadas por Divina Data
  (la bendición de la corona sigue la oración tradicional del Ritual Romano).
  Lo usan index.html (camino), encuentro.html (proyección) y pdf.html (PDF del día).
*/
window.ENCENDIDO = {
  intro: "Hoy es domingo: encendemos una vela más de la corona. Primero la encendemos y rezamos; con la vela encendida, empezamos la meditación.",
  versiculo: ["Nuestro auxilio es el nombre del Señor.", "Que hizo el cielo y la tierra."],

  /* Solo el Día 1 */
  bienvenida: {
    titulo: "Bienvenidos al Adviento",
    texto: "Hoy empezamos juntos un camino de 26 días hasta la Nochebuena. Cada noche a las 10:00 p. m. rezamos esta ruta en seis pasos, como una sola familia, cada uno desde su casa.",
    nota: "Puedes rezarla solo cuando quieras, pero la vivimos juntos: así nos sostenemos unos a otros mientras esperamos al Señor."
  },
  corona: {
    titulo: "La corona de Adviento",
    puntos: [
      "El círculo no tiene principio ni fin: así es el amor de Dios, que es eterno.",
      "Las ramas verdes son la vida y la esperanza que no se apagan, aunque todo parezca seco.",
      "Las cuatro velas son los cuatro domingos de Adviento: tres moradas, color de la espera y la conversión, y una rosa para el domingo de la alegría.",
      "Cada domingo encendemos una vela más: la luz crece porque Cristo, Luz del mundo, se acerca."
    ]
  },
  bendicion: {
    rubrica: "Si hay un sacerdote o un diácono, él bendice la corona. Si no, quien guía reza esta oración con las manos juntas, y al final todos se santiguan.",
    texto: "Oh Dios, por tu Palabra todas las cosas son santificadas: derrama tu bendición sobre esta corona y sobre todos nosotros, que la encendemos. Concédenos que, al preparar el corazón para la venida de tu Hijo, recibamos de ti abundantes gracias. Por Jesucristo, nuestro Señor. Amén."
  },

  semanas: {
    1: {
      vela: "la primera vela, morada",
      monicion: "Hoy empieza el Adviento y un nuevo año de la Iglesia. Encendemos la primera vela: la luz de Cristo comienza a abrirse paso en nuestra noche. Es la vela de la vigilancia, la de quien espera despierto.",
      lectura: { cita: "Is 9,1", texto: "El pueblo que caminaba en tinieblas vio una gran luz." },
      oracion: "Señor Jesús, encendemos esta primera vela mientras empezamos a esperarte. Que su luz nos despierte del sueño y de la rutina, para que cuando vengas nos encuentres velando, con la lámpara de la fe encendida. Ven, Señor, no tardes. Tú que vives y reinas por los siglos de los siglos. Amén."
    },
    2: {
      vela: "la segunda vela, morada",
      monicion: "Encendemos la segunda vela. Juan el Bautista grita en el desierto y nos pide preparar el camino del Señor. La luz crece y nos invita a cambiar lo que nos aleja de Dios.",
      lectura: { cita: "Is 40,3", texto: "Preparen en el desierto el camino del Señor." },
      oracion: "Señor Jesús, encendemos la segunda vela. Endereza lo que está torcido en nosotros, baja nuestro orgullo y llena nuestros vacíos, para que encuentres abierto el camino de nuestra casa y de nuestro corazón. Ven, Señor, no tardes. Tú que vives y reinas por los siglos de los siglos. Amén."
    },
    3: {
      vela: "la vela rosa de la alegría",
      monicion: "Es el domingo de la alegría, Gaudete. Encendemos la vela rosa: nuestra espera ya se alegra, porque el Señor está cerca.",
      lectura: { cita: "Flp 4,4-5", texto: "Alégrense siempre en el Señor; se lo repito: alégrense. El Señor está cerca." },
      oracion: "Señor Jesús, encendemos la vela rosa porque ya estás cerca. Llena de tu alegría a los que están tristes, enfermos o solos, y haz que nuestra alegría se note en el servicio a los demás. Ven, Señor, no tardes. Tú que vives y reinas por los siglos de los siglos. Amén."
    },
    4: {
      vela: "la cuarta vela, morada",
      monicion: "Encendemos la última vela: la corona está completa y la Navidad está a la puerta. Con María, que dijo sí y llevó a Jesús en su seno, abrimos la casa para recibirlo.",
      lectura: { cita: "Is 7,14", texto: "La virgen concebirá y dará a luz un hijo, y le pondrá por nombre Emmanuel: Dios con nosotros." },
      oracion: "Señor Jesús, encendemos la cuarta vela. Con María queremos recibirte con fe y con un corazón disponible. Que nada nos distraiga de tu llegada y que nuestra casa sea para ti un pesebre limpio y acogedor. Ven, Señor, no tardes. Tú que vives y reinas por los siglos de los siglos. Amén."
    }
  },

  /* Texto para compartir el día antes de vivirlo */
  juntos: "Puedes rezarlo solo cuando quieras, pero el objetivo es vivirlo juntos: cada noche a las 10:00 p. m."
};
