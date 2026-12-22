'use strict';
// Paráfrasis para la guía de UFLO. Fuentes y criterios en NOVEDADES_DESDE_FORMACION.md.
// El último campo remite a uno o varios ejes de lectura, contados desde 1.
const entradasDeClase = {
  c01: [
    ['La clínica','¿Cómo se investiga un síntoma que desconcierta?',
     'A fines del siglo XIX, en la Salpêtrière de París, Charcot compara parálisis que aparecen después de accidentes. Algunas presentan una distribución que la anatomía nerviosa de la época no permite explicar. Para investigarlas, registra qué movimientos se pierden, cuáles se conservan y en qué circunstancias comenzó el padecimiento. Esos detalles vuelven discutible la sospecha de que la persona simplemente finge.',1],
    ['La hipnosis','¿Qué enseña reproducir una parálisis?',
     'Según cuenta Freud, Charcot consigue provocar bajo hipnosis una parálisis semejante a la que observa después de un accidente. Una indicación verbal puede producir un efecto corporal. Esto abre la posibilidad de que la representación que alguien se forma de lo ocurrido intervenga en el síntoma. Todavía queda por explicar cómo se produjo ese efecto en cada historia.',2],
    ['La palabra','¿Qué puede aportar la paciente a la investigación?',
     'En el historial de Anna O., Breuer relata que la paciente pudo volver a beber agua tras recordar el asco que sintió al ver a un perro beber de un vaso y expresar el enojo que había callado por cortesía. El método catártico intenta recuperar la escena junto con el afecto que quedó ligado a ella. Al leer el episodio, distinguí lo que cuenta la paciente del mecanismo que propone Breuer.',3]
  ],
  c03: [
    ['El método','¿Qué hacer cuando el recuerdo esperado no llega?',
     'Freud ensaya una técnica de presión sobre la frente para ayudar a recordar. Una paciente duda en decir lo que se le ocurre porque le parece absurdo. Al insistir Freud, aparecen palabras sueltas, entre ellas «casero», «camisón» y «cama». Si solo aceptara un relato completo de lo ocurrido, ¿qué material perdería?',1],
    ['Las cadenas','¿Cómo se pasa de palabras sueltas a una escena?',
     'A la serie se suman «ciudad» y «carromato». La paciente recuerda entonces una noche de su infancia en que llevaron a su hermana a la ciudad con ayuda del casero. Su relato permite reconstruir el enlace entre las palabras. Al leer la Comunicación preliminar, preguntate qué faltaría investigar sobre el afecto ligado a esa escena. ¿Alcanza con recuperar los hechos?',2],
    ['La defensa','¿Qué destino tiene el afecto?',
     'En 1894 Freud propone que, ante una representación incompatible, el yo intenta debilitarla separándola de su carga afectiva. Esa excitación puede tomar una vía corporal, como en la conversión, o enlazarse con otra idea, como en ciertas representaciones obsesivas. Al comparar las dos vías, seguí por separado qué ocurre con la idea y qué ocurre con la excitación.',3]
  ],
  c04: [
    ['El método','¿Qué harías con una persona que tiene dos rostros?',
     'Freud describe figuras de sueño que llevan el nombre de una persona y tienen los rasgos de otra. Incluso pueden parecerse a alguien por la cara y a otra persona por sus gestos. Antes de buscar un significado para el personaje entero, conviene distinguir cada detalle y preguntar qué le evoca a quien soñó.',1],
    ['El trabajo','¿Cómo caben varias personas en una sola figura?',
     'Una figura mixta permite estudiar la condensación. Varias cadenas de pensamientos aportan rasgos a un mismo personaje. El desplazamiento plantea otra pregunta. Algo decisivo en esos pensamientos puede quedar representado por un detalle que en el relato parece insignificante. Para reconocerlo, compará el peso de cada elemento en el sueño y en las asociaciones.',2],
    ['La regresión','¿Por qué al soñar parece que estamos viendo?',
     'En el capítulo VII, Freud distingue el extremo perceptivo del aparato y los sistemas que conservan huellas de memoria. Para explicar la vivacidad del sueño propone una regresión. La excitación recorre el aparato en dirección al extremo perceptivo y los pensamientos adquieren forma de imágenes sensibles. Leé el esquema como un modelo de funcionamiento psíquico.',3]
  ],
  c05: [
    ['El olvido','¿Es lo mismo no recordar que haber reprimido?',
     'Mientras leés esta frase, probablemente no pensás en el título de la clase anterior. Si lo evocás ahora, algo que estaba fuera de tu conciencia se vuelve accesible. Freud llama preconsciente a lo que puede hacerse consciente de este modo. El olvido de Signorelli plantea otro problema porque el esfuerzo por recordar produce nombres que se interponen.',1],
    ['La represión','¿Cómo puede actuar una idea que no reconocemos?',
     'En el modelo freudiano, la represión mantiene a una representación apartada de la conciencia. Sostener esa separación exige trabajo. Aun así, la representación puede entrar en nuevas conexiones y producir derivados. Por eso interesa tanto lo que aparece en lugar del nombre buscado como la ausencia del nombre mismo.',2],
    ['Los sistemas','¿Qué cambia al hablar de un sistema inconsciente?',
     'Decir que ahora no sabemos algo describe un estado. Hablar del sistema inconsciente supone además una forma de funcionamiento. En el proceso primario, la intensidad puede pasar de una representación a otra o reunirse en una sola. Volvé a la condensación y al desplazamiento del sueño. ¿Cómo ayudan esas operaciones a pensar el recorrido de los nombres sustitutivos?',3]
  ],
  c07: [
    ['El supuesto','¿Cuándo dirías que empieza la sexualidad?',
     'Al comienzo de Tres ensayos, Freud reconstruye una opinión muy extendida en su época. La sexualidad despertaría en la pubertad, se dirigiría naturalmente a una persona del otro sexo y tendría una meta genital. Leé cada afirmación por separado. ¿Qué tendría que observar Freud para poner en cuestión la edad de comienzo, el objeto o la meta?',1],
    ['Objeto y meta','¿Qué se gana separando dos preguntas?',
     'El objeto indica aquello hacia lo cual se dirige la pulsión. La meta indica qué actividad procura la satisfacción. Al estudiar el placer de mirar, Freud encuentra que una actividad que podría preparar un encuentro sexual también puede adquirir valor por sí misma. Así empieza a distinguir satisfacciones parciales que la definición inicial dejaba fuera.',2],
    ['La infancia','¿Por qué Freud habla de amnesia infantil?',
     'Freud observa una dificultad para investigar los primeros años. Un adulto puede conservar pocos recuerdos de experiencias que tuvieron efectos duraderos. La amnesia infantil lo lleva a preguntar cómo se reconstruye esa historia a partir de sus huellas. Al leer la Conferencia 20, distinguí la observación del niño de la reconstrucción posterior en análisis. En la clase 08 vas a retomar esta pregunta con el segundo de los Tres ensayos.',1]
  ],
  c08: [
    ['El estímulo','¿De qué podemos alejarnos?',
     'Si algo te pincha el brazo, podés retirarlo y cortar el contacto. El teórico de la UNLP propone partir de ese gesto para entender una diferencia. ¿Qué movimiento permitiría escapar de una excitación que se origina en el propio cuerpo? Freud introduce la pulsión para pensar la exigencia de trabajo que esa fuente interna impone al aparato psíquico.',1],
    ['El esfuerzo','¿Qué significa que la fuerza sea constante?',
     'Alejarse del lugar donde apareció la excitación resulta inútil cuando la fuente se desplaza con uno. Para alcanzar la satisfacción hace falta una actividad que modifique las condiciones de esa excitación. Freud llama esfuerzo a la medida de la exigencia de trabajo. La constancia de la presión es compatible con que cambien el objeto y el camino hacia la satisfacción.',1],
    ['La organización','¿Qué quiere decir que una zona tenga primacía?',
     'Cuando Freud describe una organización oral, destaca el lugar que adquiere la incorporación como modo de satisfacción y de relación con el objeto. Otras formas de placer pueden coexistir con ella. Al pasar a la organización sádico-anal, preguntate qué lugar toman la actividad y la pasividad. ¿Qué perderíamos si redujéramos estas organizaciones a una lista de edades?',2]
  ],
  c09: [
    ['La pregunta','¿Por qué Hans interroga a una locomotora?',
     'En una estación, Hans ve salir agua de una locomotora y pregunta dónde tiene su «hace-pipí». Poco después compara animales y muebles. ¿Cómo decide qué cosas están vivas? El episodio permite seguir a un niño que usa una idea sobre su propio cuerpo para investigar el mundo y ensaya una clasificación.',3],
    ['La premisa','¿Qué ocurre cuando algo contradice su teoría?',
     'Una premisa organiza de antemano lo que Hans espera encontrar. Cuando observa una diferencia en el cuerpo de su hermana, puede tratarla como algo transitorio. En 1923 Freud llama primado del falo al lugar que asigna a un único término de referencia en su teoría de la organización genital infantil. Leé esa formulación posterior junto al historial de 1909.',1],
    ['El Edipo','¿Cómo entra en juego la posibilidad de perder?',
     'En el modelo que Freud desarrolla para el niño varón, la diferencia observada puede dar eficacia a una amenaza anterior. Se abre un conflicto entre conservar aquello que valora de su cuerpo y sostener sus deseos edípicos. Al estudiar el sepultamiento del Edipo, seguí qué vínculos se abandonan y qué identificaciones quedan en su lugar.',2]
  ],
  c10: [
    ['El clisé','¿Qué tiene que ver una imprenta con el análisis?',
     'En una imprenta, un clisé permite obtener varias impresiones a partir de una misma matriz. Freud toma esa imagen para pensar cómo se reiteran ciertas condiciones de la vida amorosa. Cambian las personas y las circunstancias, pero pueden reconocerse expectativas y modos de vincularse que reaparecen también en la relación con el analista.',2],
    ['La transferencia','¿En qué momento el vínculo se vuelve un obstáculo?',
     'Si una expectativa se dirige al analista, puede influir en lo que el paciente se anima a contarle o prefiere callar. Ese vínculo sostiene el trabajo y también puede servir a la resistencia. En el epílogo del caso Dora, Freud vuelve sobre la interrupción del tratamiento. Buscá qué reconoce, retrospectivamente, que dejó de interpretar a tiempo.',1],
    ['La elaboración','¿Por qué señalar una repetición puede ser insuficiente?',
     'En 1914 Freud distingue recordar una experiencia de repetirla en acto. El paciente puede volver a poner en juego una posición anterior sin advertir que la está repitiendo. La reelaboración lleva tiempo porque exige reconocer la resistencia en sus distintas apariciones y seguir trabajando a través de ella. ¿Qué cambia entonces en la tarea del analista?',3]
  ],
  c13: [
    ['El sueño','¿Por qué volver en sueños al accidente?',
     'Freud encuentra un problema en los sueños de las neurosis traumáticas. La persona vuelve a la situación del accidente y se despierta aterrada. Recordá la tesis del cumplimiento de deseo de la clase 04. ¿Qué tendría que explicar ahora esa teoría para dar cuenta de una escena que insiste y vuelve a producir terror?',1],
    ['La repetición','¿Para quién resulta displacentero?',
     'Freud ya disponía de una explicación para algunos casos. Una satisfacción puede producir placer para un sistema y displacer para otro. La dificultad aumenta cuando se repiten experiencias en las que cuesta encontrar una satisfacción anterior. Ahí cobra fuerza la hipótesis de una compulsión de repetición. Conviene distinguir ese problema de la hipótesis posterior sobre la pulsión de muerte.',1],
    ['El yo','¿Puede el yo resistirse sin saberlo?',
     'En el análisis, el paciente puede desconocer la resistencia con que intenta mantener apartado lo reprimido. Si una parte del yo opera inconscientemente, la oposición entre consciente e inconsciente ya no permite nombrar por sí sola a las partes en conflicto. En El yo y el ello, Freud vuelve a plantear el problema con tres instancias. ¿Qué exigencias recibe el yo del ello y del superyó?',2]
  ],
  c15: [
    ['El ceremonial','¿Cuándo un hábito se vuelve una obligación?',
     'En 1907 Freud describe un ceremonial para acostarse. Hay que ubicar una banqueta en un lugar preciso, doblar la ropa en cierto orden y adoptar una postura determinada. ¿Qué pasaría si se omitiera un paso? La angustia ante esa posibilidad permite investigar la función del ritual y comparar el ceremonial privado con las prácticas religiosas compartidas.',1],
    ['La cultura','¿Qué une a quienes obedecen al mismo jefe?',
     'Al estudiar el ejército, Freud distingue la ligazón de cada integrante con el jefe y la que une a los integrantes entre sí. La pérdida del jefe puede desorganizar ambas. En El malestar en la cultura aparece otra dificultad. Para sostener la vida en común hay que limitar la agresión. ¿Qué destino tiene la hostilidad que ya no se dirige hacia los demás?',2],
    ['El yo y los otros','¿Cómo se llega a sentir que uno es uno?',
     'Lacan estudia la identificación con la imagen unificada del cuerpo en el espejo. En la lectura de Klein que presenta Segal, una pregunta central es cómo llegan a integrarse los aspectos amados y odiados de un mismo objeto. Compará qué significa unidad en cada texto. ¿En qué sentido se habla de la imagen del propio cuerpo y en cuál de la relación con el otro?',[3,4]]
  ]
};
