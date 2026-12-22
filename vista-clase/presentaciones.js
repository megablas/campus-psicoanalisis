'use strict';
const presentaciones = {
  1: {
    titulo:'Los orígenes del <em>psicoanálisis</em>',
    pasos:[
      ['El síntoma','¿Qué puede contar un síntoma?',
       'Una persona no puede mover un brazo. El límite de la parálisis coincide con lo que en la vida cotidiana llamamos «brazo». Para Freud, esa diferencia entre el dibujo del síntoma y el de la anatomía abre una pregunta sobre cómo nos representamos el cuerpo.'],
      ['El recuerdo','¿Qué cambia cuando alguien relata una escena?',
       'Breuer y Freud escuchan cómo sus pacientes enlazan ciertos síntomas con escenas pasadas. En el método catártico importa recuperar el afecto ligado al recuerdo. Poder enumerar lo ocurrido es apenas una parte del trabajo.'],
      ['La defensa','¿Por qué cuesta tanto recordar?',
       'Al seguir las asociaciones, Freud encuentra interrupciones. Se pregunta si la fuerza que hoy dificulta hablar pudo haber apartado antes una idea incompatible. Así, un obstáculo de la entrevista se convierte en una pista sobre la formación del síntoma.']
    ],
    hilo:'Del examen del cuerpo a la escucha',
    desarrollo:[
      'En la clase 01, seguí qué hace cada investigador. Charcot observa, compara y reproduce ciertos fenómenos bajo hipnosis. Breuer escucha a Anna O. reconstruir circunstancias en las que aparecieron sus síntomas. Al cambiar el procedimiento, cambia también el tipo de evidencia que se obtiene.',
      'La clase 03 vuelve sobre un problema que el relato de una escena deja pendiente. ¿Por qué esa experiencia quedó apartada? Freud llama defensa al proceso que intenta explicar ese apartamiento. La resistencia es lo que encuentra al intentar reconstruirlo durante el tratamiento.'
    ],
    clave:'Si hablás de resistencia, señalá qué sucede en la entrevista. Si hablás de defensa, explicá qué estás infiriendo sobre un momento anterior.',
    taller:'03', puente:'En la unidad siguiente, la búsqueda de conexiones se extiende a los sueños y a los olvidos de la vida cotidiana.'
  },
  2: {
    titulo:'Los sueños y <em>el inconsciente</em>',
    pasos:[
      ['El sueño','¿De dónde sale una imagen del sueño?',
       'Freud sueña que escribió una monografía sobre una planta. Al contar el sueño, recuerda que el día anterior vio un libro sobre el ciclamen en una vidriera. El libro que vio despierto y el que escribió en el sueño ocupan lugares distintos en su relato.'],
      ['Las asociaciones','¿Cuántos caminos llegan a «botánica»?',
       'El ciclamen le recuerda las flores preferidas de su mujer. También aparece un colega de apellido Gärtner, que significa jardinero en alemán. Varias series de pensamientos confluyen en un detalle. Freud llama condensación a esta operación.'],
      ['El olvido','¿Por qué aparecen otros nombres?',
       'Cuando intenta recordar a Signorelli, a Freud le vienen Botticelli y Boltraffio. Los nombres equivocados conservan fragmentos que permiten seguir una cadena. Ahora hay que investigar qué conectan esos fragmentos con la conversación anterior.']
    ],
    hilo:'Dos recorridos en sentidos opuestos',
    cuadro:{
      titulo:'Un detalle del sueño, tres vías de asociación',
      columnas:['Punto de partida','Conexión con «botánica»'],
      filas:[
        ['Recuerdo del día','El libro de la vidriera trata sobre una planta, el ciclamen.'],
        ['Vínculo personal','El ciclamen le recuerda a Freud las flores que le gustan a su mujer y que rara vez le lleva.'],
        ['Asociación verbal','El apellido Gärtner remite a la jardinería por su significado en alemán.']
      ]
    },
    desarrollo:[
      'En la clase 04, probá leer el ejemplo en dos sentidos. Primero, partí de los recuerdos y preguntate cómo varios de ellos pudieron quedar reunidos en una imagen. Después, empezá por el sueño tal como Freud lo cuenta. ¿Qué necesitás escuchar para llegar desde esa imagen a los pensamientos que la hicieron posible?',
      'En la clase 05, el olvido de un nombre permite investigar conexiones parecidas durante la vigilia. La primera tópica intenta explicar por qué ciertos pensamientos permanecen fuera de la conciencia y, aun así, producen efectos. Sus sistemas describen formas de funcionamiento psíquico.'
    ],
    clave:'En el ejemplo de la monografía, separá lo soñado, lo vivido el día anterior y lo que Freud asocia después. ¿En cuál de esas columnas pondrías la vidriera?',
    taller:'04', puente:'La unidad 03 retoma la pregunta por el deseo desde otra entrada. ¿Cómo se constituye una forma de satisfacción?'
  },
  3: {
    titulo:'Sexualidad infantil y <em>pulsión</em>',
    pasos:[
      ['Alimentación','¿Qué queda cuando pasa el hambre?',
       'Al mamar, el bebé se alimenta y a la vez experimenta placer en los labios. Freud observa que la succión puede continuar una vez que terminó la alimentación. Esa pequeña diferencia le permite distinguir dos satisfacciones.'],
      ['Satisfacción','¿Qué se repite en el chupeteo?',
       'Al succionar el pulgar, se conserva la actividad de los labios aunque ya no se obtenga leche. Freud llama apuntalamiento al modo en que el placer oral surge apoyado en una función vital y luego puede buscarse por separado.'],
      ['Pulsión','¿Qué cambia si cambia el objeto?',
       'El pulgar puede ser reemplazado por otra parte de la mano. Cambia aquello de lo que se sirve la actividad, mientras se mantiene la búsqueda de satisfacción. Esta distinción entre objeto y meta es una de las claves para pensar la pulsión.']
    ],
    hilo:'Un mismo ejemplo, tres problemas',
    cuadro:{
      titulo:'Qué cambia al pasar de la alimentación al chupeteo',
      columnas:['Pregunta','Al mamar','Al chuparse el pulgar'],
      filas:[
        ['¿De qué se sirve?','Del pecho.','Del pulgar.'],
        ['¿Qué actividad realiza?','Succiona y recibe leche.','Succiona sin recibir leche.'],
        ['¿Qué satisfacción obtiene?','Se alivia el hambre y hay placer oral.','Busca repetir el placer oral por separado.']
      ]
    },
    desarrollo:[
      'La clase 07 explora por qué Freud amplía el concepto de sexualidad. El chupeteo le permite pensar una satisfacción localizada en una zona del cuerpo y obtenida en el cuerpo propio. En la clase 08, leé de nuevo el ejemplo y distinguí la fuente de la excitación, la exigencia de trabajo, el objeto y la meta.',
      'La clase 09 cambia el punto de vista. Ahora interesa cómo un niño construye explicaciones sobre las diferencias que observa. En el historial de Hans, compará lo que el niño ve con lo que espera que suceda. Esa distancia permite estudiar la lógica de una teoría infantil y su relación con la castración y el Edipo.'
    ],
    clave:'Para distinguir objeto y meta, completá dos frases sobre el chupeteo. «La actividad se sirve de…» y «La satisfacción que procura es…».',
    taller:'08', puente:'En la unidad 04, la repetición de una experiencia desagradable pone a prueba lo que entendemos por satisfacción.'
  },
  4: {
    titulo:'Clínica, conflicto y <em>cultura</em>',
    pasos:[
      ['Transferencia','¿Se puede repetir sin recordar?',
       'En el tratamiento, una forma de relacionarse con alguien del pasado puede reaparecer en el vínculo con el analista. Freud se pregunta cómo trabajar con algo que el paciente pone en acto antes de poder contarlo como parte de su historia.'],
      ['Repetición','¿Por qué hacer desaparecer el carretel?',
       'Un niño arroja un carretel y tira del hilo para recuperarlo. Lo que más le alegra es la vuelta, pero muchas veces repite solo la partida. Freud se pregunta qué gana el niño al producir por sí mismo una separación que antes vivió pasivamente.'],
      ['Culpa','¿Alcanza con renunciar a una acción?',
       'Una persona puede evitar una sanción externa si desiste de actuar. Ante el superyó también cuenta lo que deseó hacer. Para Freud, la agresividad que se inhibe puede volverse contra el propio yo y aumentar el sentimiento de culpa.']
    ],
    hilo:'Tres preguntas sobre el conflicto',
    desarrollo:[
      'La clase 10 parte de la experiencia analítica. Leé el caso Dora preguntándote en qué momento el vínculo con Freud se vuelve parte de aquello que hay que interpretar. La clase 13 lleva el problema de la repetición al juego y a los sueños traumáticos. ¿Cómo explicar lo que insiste cuando también produce displacer?',
      'Con la segunda tópica, Freud distingue las exigencias del ello, las mediaciones del yo y la severidad del superyó. La clase 15 sigue esa tensión en la vida colectiva. Al leer después a Lacan y a Klein, ubicá qué pregunta retoma cada autor sobre la constitución del yo y sus vínculos con los otros.'
    ],
    clave:'Al leer el juego del carretel, separá la conducta observada de las explicaciones que ensaya Freud. ¿Qué detalle pone en duda que todo se explique por la alegría del regreso?',
    taller:'13', puente:'Para preparar el final, volvé a la defensa de la unidad 01. ¿Qué podés explicar ahora sobre el conflicto que todavía faltaba en aquel primer modelo?'
  }
};
