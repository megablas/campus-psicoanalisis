'use strict';
// Adaptaciones de cátedra. Cada error remite a un eje de la guía de esta clase.
const cierres = {
  c01: {
    titulo:'De reconocer un síntoma a investigar su historia',
    sintesis:[
      'Charcot necesitaba reconocer una regularidad donde otros veían engaño o desorden. Comparó las formas clínicas y consiguió reproducir bajo hipnosis ciertas parálisis que aparecían después de accidentes. Si una indicación podía tener ese efecto, había que investigar qué papel cumplía la representación del accidente en la producción del síntoma.',
      'Con Breuer cambia la fuente de la evidencia. En el relato de Anna O., la imposibilidad de beber adquiere una historia cuando la paciente recuerda una escena de repugnancia y expresa el enojo que había callado. El método catártico se apoya en ese enlace. La hipótesis de los estados hipnoides intenta responder otra pregunta. ¿Por qué ese recuerdo había quedado separado de las asociaciones habituales?'
    ],
    errores:[
      [1,'La histeria fue una superstición que la medicina dejó atrás',
       'Las explicaciones antiguas resultan extrañas y es fácil descartar junto con ellas el padecimiento que intentaban explicar. En Tallaferro, la discusión sobre episodios en varones permite cuestionar la hipótesis uterina. Queda todavía por justificar qué cuadros se pueden comparar y qué mecanismo daría cuenta de ellos.',
       'Separá la descripción de un fenómeno, el nombre que recibe y la causa que se le atribuye. Cada afirmación necesita su propia evidencia.'],
      [2,'El aporte de Charcot fue hipnotizar pacientes',
       'La reproducción de una parálisis llama la atención, pero el experimento presupone un trabajo anterior. Para decir que obtuvo una parálisis semejante a la traumática, Charcot ya tenía que saber qué rasgos comparar y cómo distinguirla de otras presentaciones.',
       'Explicá primero cómo construye el tipo clínico. Después precisá qué pregunta puede investigar mediante la sugestión.'],
      [3,'La escena del vaso explica por sí sola el caso de Anna O.',
       'El perro y el vaso son detalles fáciles de recordar. El valor del episodio para Breuer está en la secuencia completa, que incluye la reacción inhibida por cortesía, su expresión posterior y el cambio que registra en un síntoma particular.',
       'Distinguí lo que la paciente relata de la hipótesis que el médico construye. El episodio ilustra un mecanismo y deja otros síntomas por investigar.'],
      [3,'El método catártico ya era la asociación libre',
       'En ambos procedimientos importa la palabra. En la catarsis, el médico busca reconstruir la ocasión de aparición de un síntoma y favorecer la expresión del afecto. Más adelante, Freud dará valor incluso a ocurrencias que parecen alejarse de esa escena.',
       'Compará quién decide el punto de partida y qué hace el médico cuando aparece algo que no esperaba.']
    ],
    enlace:'Si el recuerdo puede producir efectos y, a la vez, resultar inaccesible, ¿qué fuerza se opone a recuperarlo? La clase 03 explora cómo Freud convierte esa dificultad técnica en un problema teórico.'
  },
  c03: {
    titulo:'¿Qué hace el yo con una idea inconciliable?',
    sintesis:[
      'En la Comunicación preliminar, Breuer y Freud investigan por qué un recuerdo puede conservar durante años la intensidad de una experiencia reciente. Poder responder a lo sucedido y enlazarlo con otras experiencias son dos vías de elaboración. Cuando ambas quedan obstaculizadas, el recuerdo puede seguir actuando de forma aislada.',
      'En 1894 Freud propone que, en ciertos casos, el propio intento de apartar una representación contribuye a esa separación. La defensa debilita la idea al separar de ella su carga afectiva. El destino de la excitación permite distinguir la conversión y el enlace falso. En el tratamiento, la resistencia presente le da a Freud una pista para reconstruir aquella operación anterior.'
    ],
    errores:[
      [2,'La gravedad del hecho alcanza para definir el trauma',
       'La intensidad del acontecimiento importa, pero el teórico del 27 de marzo invita a pensar por qué también una palabra puede tener efectos duraderos. Frente a una afrenta, las posibilidades de contestar, pedir ayuda o revisar lo ocurrido modifican el destino del recuerdo.',
       'Para explicar el efecto traumático en este modelo, incluí las condiciones en que la persona pudo reaccionar y elaborar la experiencia.'],
      [2,'Abreaccionar es desahogarse',
       'Una emoción intensa puede aparecer sin que se reconstruya su relación con lo sucedido. En el método catártico importa que la reacción encuentre una vía vinculada con la escena. Contestar una afrenta con palabras es uno de los ejemplos del texto.',
       'Diferenciá la abreacción de la rectificación asociativa. El recuerdo del rescate puede modificar el del peligro aun sin una nueva descarga intensa.'],
      [3,'La defensa es señal de debilidad o falta de voluntad',
       'Freud investiga una operación ante el conflicto. Que alguien quiera apartar una idea penosa permite entender el motivo de la defensa. De ahí no se desprende que haya elegido cómo se separaría el afecto ni qué síntoma aparecería.',
       'Distinguí el propósito de olvidar de los efectos que esa tentativa produce fuera del dominio consciente.'],
      [3,'Si un reproche es absurdo, carece de sentido',
       'En el ejemplo de la moneda falsa, la paciente reconoce lo inverosímil de su acusación y aun así padece la culpa. Esa desproporción permite preguntar si la intensidad del reproche procede de otra representación.',
       'Seguí dos historias distintas, la del contenido que ahora ocupa la conciencia y la del afecto que terminó ligado a él.'],
      [1,'La resistencia de hoy demuestra exactamente qué ocurrió antes',
       'La paciente vacila en comunicar la palabra «casero» porque le parece absurda. Esa objeción se escucha en la entrevista. La operación que pudo haber apartado una experiencia anterior pertenece a una reconstrucción posterior.',
       'La resistencia aporta una pista. Para sostener la hipótesis de defensa hay que reconstruir los nexos que conducen al conflicto.']
    ],
    enlace:'Si una ocurrencia que parecía absurda permitió llegar a un recuerdo, ¿qué harías con un sueño que parece incoherente? En la clase 04 cambia el material y se conserva la pregunta por sus conexiones.'
  },
  c04: {
    titulo:'Del sueño contado a los pensamientos que lo hicieron posible',
    sintesis:[
      'Freud toma un fragmento del sueño y pide ocurrencias a quien soñó. En el sueño de Irma, el comentario de Otto de la víspera permite leer juntas varias explicaciones incompatibles de los dolores. Todas contribuyen a aliviar a Freud de un reproche. La hipótesis del deseo se sostiene en esa convergencia.',
      'El trabajo del sueño reúne cadenas de pensamientos, cambia sus acentos y busca formas de figurarlas. La elaboración secundaria puede dar al resultado una apariencia de relato coherente. En el capítulo VII la pregunta cambia. Para explicar por qué una escena soñada parece percibida, Freud propone un recorrido regresivo hacia el extremo perceptivo del aparato.'
    ],
    errores:[
      [1,'Un símbolo tiene el mismo significado en cualquier sueño',
       'La jeringa del sueño de Irma podría sugerir muchas cosas. Para investigar qué función cumple acá, Freud recupera su conversación con Otto y la responsabilidad que se siente llamado a asumir. Una clave fija dejaría afuera ese recorrido.',
       'Aunque reconozcas un símbolo, preguntá qué lugar adquiere en las asociaciones de esta persona.'],
      [2,'Lo latente es el mismo relato escrito en otras palabras',
       'La espinaca conduce al rechazo del hijo, al recuerdo de Freud de niño y a una conexión con los ojos. Hay más de un camino para ese único detalle. Una traducción término por término perdería precisamente la condensación.',
       'Dibujá varias asociaciones que confluyen en un elemento manifiesto. Después buscá qué otra parte del relato se enlaza con ellas.'],
      [1,'Cumplir un deseo significa soñar lo que se quiere conscientemente',
       'La escena médica de Irma resulta inquietante. El alivio de responsabilidad aparece al analizar hacia dónde apuntan las explicaciones de la enfermedad. Ese resultado puede pasar inadvertido al despertar.',
       'Diferenciá la emoción que provoca la escena de la función que Freud reconstruye para el conjunto del sueño.'],
      [2,'La defensa deja de operar mientras dormimos',
       'El desplazamiento permite que un detalle aparentemente menor reciba una intensidad que en los pensamientos corresponde a otra cosa. Freud vincula esa alteración de los acentos con la censura. La condensación, por su parte, explica cómo un elemento reúne varias cadenas.',
       'Para mostrar la desfiguración, compará la importancia de un detalle en el relato y en las asociaciones.'],
      [3,'El esquema del capítulo VII representa partes del cerebro',
       'La posición de los sistemas en el dibujo puede sugerir una localización física. Freud necesita distinguir funciones, entre ellas recibir estímulos nuevos y conservar huellas duraderas, para ensayar una explicación de la regresión.',
       'Explicá el sentido de las flechas y qué proceso cambia de dirección durante el sueño.']
    ],
    enlace:'En el sueño seguimos cadenas que convergían en una imagen. En la clase 05 vamos a seguir fragmentos que reaparecen en dos nombres equivocados. ¿Qué se conserva de un nombre cuando no podemos recordarlo?'
  },
  c05: {
    titulo:'Lo que un nombre ausente permite reconstruir',
    sintesis:[
      'Si Freud se hubiera detenido en el olvido, habría perdido la parte más informativa del episodio. Botticelli y Boltraffio conservan fragmentos que lo llevan desde Signorelli hasta la conversación sobre Bosnia y un recuerdo personal de Trafoi. La historia de lo que prefirió callar permite entender por qué la perturbación tomó esa forma.',
      'Los textos de 1915 precisan cómo puede seguir actuando una representación apartada. La represión exige un gasto continuo y permite la aparición de derivados. La primera tópica distingue las condiciones de acceso entre sistemas. En el ejemplo de la fobia, Freud muestra además cómo el esfuerzo defensivo puede extenderse a todo lo que anuncia la presencia del animal.'
    ],
    errores:[
      [1,'El cansancio explica por qué aparecieron esos nombres',
       'La fatiga puede favorecer un olvido. Queda sin explicar por qué se imponen justamente Botticelli y Boltraffio. Las coincidencias sonoras orientan la búsqueda, pero para avanzar Freud necesita la conversación anterior y el recuerdo de Trafoi.',
       'Diferenciá las condiciones que facilitan una falla de las conexiones que permiten explicar la forma particular que tomó.'],
      [2,'Reprimir equivale a borrar',
       'Si la representación hubiera desaparecido, sería difícil explicar el trabajo permanente necesario para mantenerla apartada. También quedaría sin explicar que sus derivados puedan llegar a la conciencia bajo ciertas condiciones.',
       'Preguntá por separado qué acceso tiene la representación y qué efectos continúa produciendo.'],
      [2,'La represión primordial es el primer olvido de la infancia',
       'La palabra primordial invita a buscar una fecha. Freud postula una fijación para explicar cómo algo ya reprimido puede atraer derivados posteriores. El concepto responde a una dificultad de la teoría.',
       'Contrastá la constitución de un núcleo reprimido con la represión posterior de representaciones que entran en conexión con él.'],
      [3,'Todo lo que ahora ignoro pertenece al sistema Icc',
       'Podés recordar el título de la clase anterior cuando alguien te lo pregunta. También puede ocurrir que un recuerdo encuentre resistencias. En ambos casos estaba ausente de la conciencia, pero el modo de recuperarlo cambia.',
       'Separá la descripción de un estado, la pregunta por las fuerzas en juego y la hipótesis sobre el sistema en que opera una representación.'],
      [1,'El olvido y el sueño necesitan métodos completamente distintos',
       'La espinaca del sueño y los nombres sustitutos parecen materiales muy alejados. En ambos casos Freud demora el juicio sobre lo que parece irrelevante y sigue conexiones que solo cobran valor dentro de una historia.',
       'Compará el procedimiento de investigación y conservá la diferencia entre una imagen soñada y una perturbación del recuerdo en la vigilia.']
    ],
    enlace:'La represión tiene que sostenerse porque algo sigue ejerciendo presión. ¿De dónde viene esa insistencia? La clase 07 abre la pregunta por la sexualidad y las distintas formas de satisfacción.'
  },
  c07: {
    titulo:'Qué cambia cuando separamos objeto y meta',
    sintesis:[
      'Freud pone a prueba la opinión de que la sexualidad comienza en la pubertad y se dirige naturalmente hacia la reproducción. El beso entre amantes basta para plantear una dificultad. Puede preparar otra actividad o ser la satisfacción buscada. El mismo gesto ocupa lugares distintos según la secuencia en que aparece.',
      'El primer ensayo separa aquello hacia lo cual se dirige la atracción de la actividad que procura satisfacción. Esa distinción permite preguntar cómo se estableció un enlace que hoy parece natural. También abre la investigación sobre los placeres parciales de la infancia y sobre la intensidad con que se sostienen.'
    ],
    errores:[
      [2,'La pulsión trae fijado desde el inicio el objeto adecuado',
       'Una preferencia muy estable puede parecer innata porque cuesta imaginar otra posibilidad. La metáfora de la soldadura, retomada en el teórico del 12 de junio, permite pensar una unión firme entre elementos que pueden distinguirse.',
       'Separá la estabilidad actual de un vínculo de la pregunta por cómo llegó a constituirse.'],
      [1,'Solo lo genital cuenta como sexual',
       'Si aplicás el criterio reproductivo al beso, su clasificación cambia según lo que ocurra después. Freud usa esa dificultad para mostrar que una actividad preliminar puede adquirir valor de satisfacción por sí misma.',
       'Ubicá qué satisfacción se busca en la actividad y evitá atribuirle por anticipado una única finalidad.'],
      [1,'Libido es otra palabra para actividad genital',
       'En la conferencia 20, la comparación con el hambre ayuda a introducir una dimensión de intensidad. Una medida de la fuerza de una aspiración y una descripción de la parte del cuerpo implicada contestan preguntas distintas.',
       'Para hablar de libido, explicá qué dimensión de la aspiración sexual quiere conceptualizar Freud.'],
      [2,'El objeto de la pulsión siempre es una persona entera',
       'En el primer ensayo, la expresión objeto sexual suele designar a la persona hacia quien se dirige la atracción. Al formalizar la pulsión en 1915, Freud precisa que una parte del propio cuerpo también puede servir de objeto. El cambio de texto importa.',
       'Indicá en qué sentido estás usando objeto y comprobá qué definición permite pensar el ejemplo del pulgar.']
    ],
    enlace:'En la clase 08 vas a poner a prueba estas distinciones con el chupeteo. ¿Cómo puede continuar la búsqueda de satisfacción cuando el hambre ya se calmó?'
  },
  c08: {
    titulo:'Una satisfacción puede cambiar de objeto y conservar su meta',
    sintesis:[
      'Retirar el brazo interrumpe el contacto con algo que pincha. Ante una excitación que proviene del cuerpo, alejarse no resuelve el problema. Freud llama esfuerzo a la exigencia de trabajo que esa fuente impone al psiquismo. La meta es la satisfacción y el objeto ofrece un medio para alcanzarla.',
      'En la alimentación coinciden el alivio del hambre y el placer oral. Cuando la succión se repite con el pulgar, se vuelve visible que el placer de los labios puede buscarse por separado. El apuntalamiento permite reconstruir ese origen. El autoerotismo describe cómo puede obtenerse la satisfacción en el cuerpo propio.'
    ],
    errores:[
      [1,'El pulgar es la meta del chupeteo',
       'El pulgar es la parte más visible de la escena y por eso puede ocupar toda la explicación. Probá cambiarlo por otro dedo. La actividad puede seguir procurando placer oral aunque cambie el medio del que se sirve.',
       'Distinguí la zona donde se origina la excitación, la exigencia de trabajo, aquello de lo que se sirve la actividad y la satisfacción que busca.'],
      [2,'Los primeros años importan poco porque casi no los recordamos',
       'Freud encuentra una dificultad precisamente en la coexistencia de pocos recuerdos accesibles y efectos duraderos. La amnesia infantil plantea cómo investigar una historia de la que el adulto conserva huellas sin poder narrarla por completo.',
       'La dificultad para recordar no demuestra que una experiencia careciera de eficacia. Tampoco permite deducir por sí sola qué se reprimió.'],
      [2,'El bebé elige separar el placer de la alimentación',
       'Podemos distinguir dos satisfacciones al reconstruir la secuencia. Atribuir esa distinción al bebé como una decisión consciente agrega algo que la observación no proporciona.',
       'Explicá el apuntalamiento como una relación de origen y la independencia posterior como una posibilidad que muestra la repetición.'],
      [2,'Cada fase borra las formas de satisfacción anteriores',
       'El teórico del 3 de julio destaca la idea de primacía. Una actividad adquiere un papel organizador y otras pueden coexistir con ella. En la organización oral, por ejemplo, incorporar también ofrece un modelo de relación con el objeto.',
       'Al comparar las organizaciones oral y sádico-anal, preguntá qué relación con el objeto predomina y cómo se ordenan las satisfacciones parciales.']
    ],
    enlace:'Hasta acá preguntamos cómo se organiza una satisfacción. En la clase 09 vamos a preguntar cómo organiza un niño sus explicaciones sobre las diferencias que observa.'
  },
  c09: {
    titulo:'Entre lo que Hans observa y lo que espera encontrar',
    sintesis:[
      'El dibujo de la jirafa permite seguir una investigación en acto. El padre dibuja, Hans pide que agregue un detalle y, cuando recibe el lápiz, corrige el tamaño del trazo. La escena muestra el valor que tiene para el niño aquello que busca. En 1923 Freud propone que una referencia privilegiada organiza la interpretación infantil de ciertas diferencias corporales.',
      'El paso decisivo para el argumento de 1924 es que la pérdida se vuelva imaginable para el propio niño. En el recorrido que Freud describe para el varón, la amenaza adquiere eficacia y entra en conflicto con las aspiraciones edípicas. Las identificaciones permiten pensar qué queda de los vínculos que se abandonan y cómo la autoridad adquiere eficacia dentro del yo.'
    ],
    errores:[
      [1,'La diferencia anatómica explica por sí sola la castración',
       'Ante una misma observación caben dos explicaciones infantiles que Freud distingue. Algo podría crecer más adelante o podría haberse perdido. Solo la segunda vuelve pensable que el propio niño pierda algo que valora.',
       'Separá el dato corporal, la teoría infantil que lo interpreta y la hipótesis freudiana sobre sus consecuencias.'],
      [2,'Freud propone dos recorridos edípicos idénticos e invertidos',
       'En 1924, Freud distingue una pérdida temida de una pérdida que, según su reconstrucción, la niña supone ya ocurrida. En el mismo escrito reconoce que su conocimiento de ambos recorridos es desigual.',
       'Señalá la asimetría del argumento y sus límites históricos. Diferenciá lo que el artículo sostiene de lo que Freud desarrollará más tarde.'],
      [2,'El niño decide conscientemente renunciar a sus deseos edípicos',
       'El lenguaje de elección puede hacer pensar en una deliberación. Freud propone un conflicto entre investiduras. La identificación permite que una exigencia antes ligada a la autoridad externa siga operando en su ausencia.',
       'Distinguí obedecer ante una amenaza, reprimir una aspiración y modificar el yo mediante una identificación.'],
      [3,'Hans ya habla con los conceptos de Freud',
       'En el episodio de la locomotora, Hans usa una expresión propia para averiguar dónde está lo que busca. El padre registra el intercambio. El concepto de primado del falo se formula años después del historial.',
       'Atribuí cada afirmación a su fuente. ¿Qué dijo Hans, qué hizo el padre y qué permite pensar la lectura de 1923?']
    ],
    enlace:'Si ciertos vínculos dejan marcas que siguen orientando nuestras expectativas, ¿qué sucede cuando alguien dirige esas expectativas al analista? Esa es la entrada a la transferencia en la clase 10.'
  },
  c10: {
    titulo:'Cuando la historia se vuelve presente en la sesión',
    sintesis:[
      'En la introducción de Dora, Freud explica que ahora sigue lo que la paciente trae a cada sesión. Un mismo síntoma aparece en momentos distintos y obliga a reconstruir sus conexiones. Pero también importa a quién se dirige el relato. Una expectativa sobre la reacción del médico puede orientar lo que se cuenta y aquello que se calla.',
      'Con la imagen del clisé, Freud piensa cómo una manera de establecer vínculos puede repetirse con un destinatario nuevo. En 1914 agrega que lo olvidado puede actualizarse en una acción. Señalarla apenas abre el trabajo de reelaboración. Hay que volver a encontrar la resistencia, reconocer sus variaciones y seguir asociando allí donde el trabajo se detenía.'
    ],
    errores:[
      [2,'Si aparece transferencia, el analista se equivocó',
       'Los modos de esperar amor, reconocimiento o rechazo tienen una historia previa al tratamiento. Como explica el teórico del 21 de agosto, una misma matriz puede producir impresiones diferentes. El analista puede quedar incluido en una serie de vínculos.',
       'Diferenciá la aparición de la transferencia del modo de manejarla. También investigá qué hizo efectivamente el analista en ese intercambio.'],
      [3,'Actuar significa volverse violento',
       'En el texto de 1914, el paciente puede mostrarse incrédulo y desafiante ante el médico. Lo que importa es la forma en que vuelve una posición frente a la autoridad, aun cuando el paciente no la reconozca como parte de su historia.',
       'Para sostener que hay repetición, reconstruí la relación con experiencias anteriores. Discrepar con el analista también puede tener razones actuales.'],
      [2,'La transferencia positiva siempre favorece la cura',
       'La confianza puede facilitar el relato. Al mismo tiempo, el interés por conservar la estima del médico puede llevar a omitir algo. Freud distingue los sentimientos amistosos accesibles a la conciencia y sus prolongaciones eróticas reprimidas.',
       'Preguntá por la cualidad del afecto y después por su función en ese momento del tratamiento.'],
      [3,'Entender una interpretación equivale a reelaborar',
       'Una persona puede estar de acuerdo con una explicación y volver a interrumpir sus asociaciones cuando se acerca al mismo punto. Freud llama la atención sobre el tiempo que debe concederse para trabajar la resistencia.',
       'Ubicá qué se pudo hacer en una nueva aparición del obstáculo. El asentimiento inicial ofrece poca información sobre ese proceso.']
    ],
    enlace:'Si una experiencia se repite incluso cuando vuelve a producir sufrimiento, ¿hasta dónde alcanza la explicación por el placer? En la clase 13 Freud lleva esa pregunta más allá del vínculo analítico.'
  },
  c13: {
    titulo:'Dos dificultades que obligan a revisar la teoría',
    sintesis:[
      'En 1920, Freud se pregunta por la repetición de experiencias penosas. En los sueños traumáticos ensaya una hipótesis económica. Cuando la excitación desborda la protección del aparato, ligarla puede tener prioridad sobre la búsqueda de placer. La tesis de una tendencia de lo vivo a retornar a un estado anterior lleva el argumento a un terreno más especulativo.',
      'En 1923, el problema surge de la resistencia. Si una defensa del yo puede ser inconsciente, saber que algo es inconsciente ya no permite decidir de qué lado del conflicto se encuentra. La segunda tópica distingue instancias y relaciones de dependencia. La pregunta por las condiciones de acceso a la conciencia sigue teniendo sentido.'
    ],
    errores:[
      [1,'Toda repetición penosa encubre un placer',
       'El teórico del 4 de septiembre recupera una explicación que Freud ya tenía. Una satisfacción puede ser displacentera para el yo. La dificultad nueva aparece cuando cuesta localizar una satisfacción anterior, como en la vuelta insistente a un accidente.',
       'Preguntá qué permite explicar el conflicto entre sistemas y qué problema adicional intenta resolver la hipótesis de la ligazón.'],
      [1,'El juego del carretel prueba la pulsión de muerte',
       'El niño repite la desaparición incluso sin completar el regreso. Freud considera que producir activamente una separación antes padecida podría aportar otra satisfacción. Esa posibilidad mantiene abierta la discusión.',
       'Separá la observación del juego, la hipótesis de dominio y el paso especulativo del capítulo V. La escena del carretel pertenece al capítulo II, como antecedente del recorte asignado.'],
      [2,'El yo sabe por qué hace lo que hace',
       'La imagen del jinete resulta engañosa si solo vemos a quien sostiene las riendas. Freud señala que a veces el jinete conduce al caballo adonde este ya quería ir. También el yo puede presentar como decisión propia algo que no domina por completo.',
       'Volvé al argumento clínico. Una resistencia del yo puede producir efectos mientras quien la ejerce desconoce que está resistiendo.'],
      [2,'La segunda tópica vuelve inútil la primera',
       'El hallazgo de defensas inconscientes desarma la equivalencia entre yo y conciencia. Todavía necesitamos explicar cómo una representación llega a la conciencia y qué obstáculos encuentra. Nombrar las instancias por sí solo no resuelve esa cuestión.',
       'Formulá dos preguntas sobre una defensa. ¿A qué instancia se atribuye? ¿En qué condiciones puede volverse consciente?']
    ],
    enlace:'La autoridad puede seguir operando dentro del yo cuando nadie vigila. En la clase 15 vamos a investigar cómo las regulaciones de la vida común protegen a las personas y también participan de su malestar.'
  },
  c15: {
    titulo:'Lo que recibimos de los otros y lo que nos cuesta',
    sintesis:[
      'Freud compara la precisión del ceremonial obsesivo con la del rito compartido. Una semejanza exterior abre la investigación, pero entender la escena del mantel exige la historia de la paciente. En El malestar en la cultura, la escala cambia. Las reglas comunes limitan el uso de la fuerza y, a la vez, exigen renuncias a las personas que protegen.',
      'Lacan y Klein, leída a través de Segal, plantean dos preguntas sobre la constitución psíquica. Lacan estudia cómo una imagen exterior anticipa la unidad del cuerpo. Segal explica cómo la fantasía organiza desde temprano la relación con un objeto y cómo un encuentro efectivo puede modificar esa experiencia. Para comparar ambos argumentos, precisá qué relación estudia cada uno y qué observación intenta explicar.'
    ],
    errores:[
      [1,'Un ritual religioso permite diagnosticar una neurosis obsesiva',
       'La precisión del orden y la inquietud ante una omisión pueden aparecer en ambos ceremoniales. En el caso del mantel, sin embargo, la función de la mancha y de la testigo se reconstruye a partir de una historia singular.',
       'La analogía permite comparar mecanismos. Diferenciá los significados compartidos por una comunidad del sentido que se reconstruye para una persona.'],
      [2,'Freud concluye que viviríamos mejor sin cultura',
       'El teléfono permite escuchar al hijo que vive lejos y el ferrocarril hizo posible que se alejara. La comparación muestra por qué un progreso técnico no garantiza un aumento equivalente de felicidad. También deja ver qué protección perderíamos si se eliminara una conquista cultural.',
       'Explicá qué se gana al regular la convivencia y qué satisfacción se limita. En los capítulos II y III, esa tensión es más importante que un juicio global sobre la civilización.'],
      [3,'El estadio del espejo consiste en reconocer un reflejo',
       'El niño necesita apoyo para sostenerse y al mismo tiempo encuentra en la imagen una forma corporal unificada. Ese contraste le permite a Lacan hablar de anticipación. El paso teórico consiste en atribuir a la identificación con esa imagen un papel en la constitución del yo.',
       'Separá la conducta visible, la identificación propuesta por Lacan y la dependencia respecto de una forma exterior que introduce la alienación.'],
      [4,'La fantasía inconsciente se observa directamente en la conducta',
       'En el ejemplo de Segal, el bebé se aparta del pecho ofrecido. La autora plantea como hipótesis una fantasía de haber dañado al objeto en el enojo. La conducta admite otras explicaciones y no basta por sí sola para decidir entre ellas.',
       'Distinguí qué describe Segal, qué propone desde el modelo kleiniano y cómo una experiencia de satisfacción podría modificar esa relación.'],
      [4,'Lacan y Klein dan la misma respuesta y dejan atrás a Freud',
       'Ambos retoman problemas freudianos, pero la unidad de la imagen especular y la relación fantaseada con el objeto responden a interrogantes diferentes. Compararlas exige explicar primero qué quiere decir identificación en un argumento y fantasía inconsciente en el otro.',
       'Elegí un concepto de Freud y mostrale a otra persona qué pregunta se conserva y qué cambia al leer a uno de los autores posteriores.']
    ],
    enlace:'Para preparar el final, volvé a la escena de Anna O., al olvido de Signorelli y al ejemplo del mantel. En cada caso distinguí qué se observa, qué asociaciones aporta la persona y qué parte de la explicación construye quien interpreta.'
  }
};
