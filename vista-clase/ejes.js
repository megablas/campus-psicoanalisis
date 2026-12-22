'use strict';
// Las páginas son posiciones del archivo servido, contando la portada como 1.
// Son explicaciones docentes. La procedencia de cada selección figura en NOVEDADES_DESDE_FORMACION.md.
function eje(pagina, titulo, desarrollo, ejemplo, lectura, pregunta, respuesta) {
  return {pagina, titulo, desarrollo, ejemplo, lectura, pregunta, respuesta};
}
// Se conservan los bloques del programa cuando no hay una aclaración específica.
const orientaciones = {
  c03: {
    2:'<p>Compará tres explicaciones de la escisión. Janet la relaciona con una debilidad de la síntesis psíquica. Breuer considera los estados hipnoides. Freud investiga la participación de la defensa. Buscá dónde limita el alcance de su hipótesis a ciertos casos.</p>'
  },
  c05: {
    0:'<p>Leé el capítulo I sobre Signorelli junto a las conferencias 5 y 6 sobre el sueño. La primera plantea dificultades para explicar el sueño por los estímulos. La segunda propone una técnica para investigar las ocurrencias. En el segundo PDF, la conferencia 6 comienza en la hoja 17.</p>',
    2:'<p>En los capítulos II y IV de Lo inconsciente, ubicá primero la diferencia entre Icc y Prcc. Después buscá cómo se explica la censura en términos de investiduras. La exposición de las propiedades del sistema Icc está en el capítulo V, fuera de la selección obligatoria.</p>'
  },
  c07: {
    0:'<p>Subrayá las objeciones a definir la sexualidad por la pubertad, la elección de objeto o la reproducción. Cuando aparezca la libido, distinguí la intensidad de la aspiración sexual del objeto hacia el cual se dirige.</p>'
  },
  c08: {
    1:'<ul><li>Págs. 158–160 · Amnesia infantil. ¿Cómo relaciona Freud el olvido con la persistencia de huellas?</li><li>Págs. 160–164 · Latencia y formación de diques.</li><li>Págs. 164–167 · Chupeteo, apuntalamiento y autoerotismo.</li><li>Págs. 179–180 · Incorporación oral y oposición entre actividad y pasividad.</li></ul>'
  },
  c09: {
    0:'<p>Buscá qué pregunta de los Tres ensayos intenta precisar Freud en 1923. Distinguí el primado del falo en este artículo de la elaboración simbólica que harán otras lecturas psicoanalíticas.</p>',
    1:'<p>En las últimas páginas compará cómo Freud plantea la amenaza de pérdida para el niño y la pérdida supuesta como ya ocurrida para la niña. La formulación sobre la entrada de la niña en el Edipo se desarrolla en escritos posteriores. Evitá convertir esta hipótesis histórica en una regla sobre todas las infancias.</p>',
    2:'<p>Leé la introducción siguiendo las fechas. Compará la locomotora, la jirafa y el baño de la hermana. Antes de hablar de desmentida, señalá qué observación registra Hans y cómo intenta sostener su premisa.</p>'
  },
  c13: {
    0:'<p>Capítulo IV · Seguí el argumento desde la protección antiestímulo hasta la ligazón. Capítulo V · Localizá el momento en que Freud generaliza la tendencia a restablecer un estado anterior. ¿Qué cambia cuando pasa de la clínica a la especulación biológica?</p>',
    1:'<p>Capítulo I · Explicá por qué lo reprimido forma parte de lo inconsciente y por qué lo inconsciente tiene mayor extensión. Capítulo II · Compará la imagen del jinete con el esquema de las relaciones entre yo y ello.</p>'
  },
  c15: {
    0:'<p>Compará la preparación para acostarse con el acto del mantel. Ubicá la angustia ante la omisión, la función protectora del acto y el sentido que se reconstruye al investigar su historia.</p>',
    1:'<p>En el capítulo II, ordená las fuentes de sufrimiento y los recursos para afrontarlas. En el III, buscá por qué Freud incluye la belleza, la limpieza y el orden entre las exigencias culturales. El desarrollo de la culpa en el capítulo VII es una ampliación del taller.</p>',
    2:'<p>Seguí el recorrido desde la insuficiencia motriz hasta la anticipación de una forma unificada. Buscá dónde intervienen la identificación, la imagen exterior y el desconocimiento.</p>',
    3:'<p>Las páginas impresas 20 y 21 están en la segunda hoja del PDF. Para ampliar, compará con las páginas 24 y 25, donde Segal relaciona situaciones analíticas con fantasías de escisión e idealización.</p>'
  }
};
const guiasDeLectura = {
  c01: [
    eje(3, '¿Qué ocurre cuando una observación contradice la causa propuesta?',
      'Tallaferro recorre explicaciones muy distintas de la histeria. Conviene separar tres decisiones que suelen quedar mezcladas en esa historia. Primero, qué fenómenos se reúnen bajo un nombre. Después, a qué causa se atribuyen. Finalmente, qué se considera una prueba aceptable de esa causa.',
      'Una antigua explicación atribuía el cuadro a desplazamientos del útero. Al recorrer relatos de convulsiones y posesiones, Tallaferro señala que también se describían episodios en varones. Si se admite que algunos de esos episodios pertenecen al mismo cuadro, la presencia del útero deja de ser una condición necesaria para explicarlo.',
      'Acá hay una dificultad histórica. El autor está leyendo documentos antiguos con una categoría posterior. Para evaluar su argumento, buscá qué semejanzas encuentra entre los relatos. Una descripción de convulsiones, por sí sola, deja abierta la cuestión de cómo clasificar el episodio.',
      '¿Qué conclusión permite extraer el contraejemplo de los varones?',
      'Permite discutir que el útero sea una causa necesaria, siempre que se justifique la comparación entre los cuadros. Todavía falta explicar qué los produce. Esa distancia entre refutar una causa y proponer otra organiza el capítulo.'),
    eje(8, '¿Cómo se aprende a reconocer una forma clínica?',
      'En su homenaje a Charcot, Freud describe un trabajo de observación. Frente a una variedad de manifestaciones, Charcot comienza por casos donde los rasgos aparecen reunidos con claridad. Construye así un tipo clínico que le permite volver sobre presentaciones parciales y reconocer relaciones que antes pasaban inadvertidas.',
      'Pensá en la diferencia entre reunir todas las parálisis en una sola categoría y comparar qué movimientos están afectados en cada una. Al ordenar las observaciones en series, una semejanza de apariencia puede dar lugar a distinciones precisas. Freud describe este recorrido desde los tipos hasta las formas incompletas.',
      'Más adelante cambia la pregunta. Una vez diferenciadas ciertas parálisis, Charcot intenta reproducirlas bajo hipnosis. El experimento permite discutir el papel de una representación en la aparición del fenómeno. Al leer las páginas finales, distinguí el trabajo de clasificación de la explicación que Freud extrae del experimento.',
      '¿Por qué importa que Charcot haya diferenciado las parálisis antes de reproducirlas?',
      'Para afirmar que reprodujo un fenómeno determinado necesitaba criterios que permitieran reconocerlo. La comparación clínica aporta esos criterios. La hipnosis abre otra investigación, la de las condiciones bajo las cuales puede aparecer.'),
    eje(7, '¿Cómo puede un síntoma conservar el recuerdo de una escena?',
      'En la primera conferencia, Freud llama símbolo mnémico a algo presente que representa un acontecimiento pasado. La expresión permite reunir dos observaciones del historial de Anna O. Un padecimiento persiste cuando la escena ya terminó y la paciente puede desconocer el vínculo entre ambos.',
      'Freud invita al auditorio a recorrer Londres. Un monumento mantiene presente una pérdida ocurrida siglos atrás. Ahora imagina a un transeúnte que se detiene a llorar ante él todos los días, hasta descuidar su vida actual. La comparación introduce la persistencia del afecto, además de la conservación del recuerdo.',
      'En el método catártico, Breuer procura que la paciente recupere las circunstancias precisas de aparición del síntoma y pueda expresar el afecto retenido. Su hipótesis de los estados hipnoides intenta explicar por qué ciertos recuerdos quedaron separados de las asociaciones habituales. En la clase 03 vas a encontrar otra explicación de esa separación.',
      '¿En qué punto deja de servir la comparación con un monumento?',
      'Quien reconoce un monumento suele saber qué conmemora. En el historial, reconstruir qué escena representa un síntoma requiere trabajo con la paciente. La comparación ilustra la persistencia, pero no proporciona la interpretación.')
  ],
  c03: [
    eje(7, '¿Qué valor tiene la razón que alguien da de su acto?',
      'En Nancy, Freud encuentra dos problemas que conviene leer juntos. Una indicación recibida durante la hipnosis puede seguir operando después del despertar. Además, mediante la insistencia del médico, una persona puede recuperar algo que inicialmente declara desconocer. Esto abre una vía de investigación en estado de vigilia.',
      'En la exposición de Tallaferro, el hipnotizador indica que, al despertar, el sujeto se ponga un sombrero. El sujeto cumple la orden y, al preguntársele por qué, puede explicar que quería salir o comprobar si el sombrero era suyo. La explicación resulta razonable, aunque deja afuera la indicación previa.',
      'Con la técnica de presión, Freud intenta favorecer la aparición de recuerdos. En ese trabajo empieza a atender a las objeciones que interrumpen el relato. La perspectiva dinámica pregunta qué fuerzas se oponen. La económica pregunta qué sucede con la cantidad de excitación cuando una vía de descarga queda impedida.',
      '¿Qué aporta esta experiencia al problema del olvido?',
      'La orden conserva eficacia aunque el sujeto no pueda evocarla al explicar su acción. Esto permite separar la eficacia de una representación de su disponibilidad para el recuerdo. Para hablar de defensa todavía habría que investigar el conflicto.'),
    eje(7, '¿Por qué dos recuerdos pueden envejecer de manera distinta?',
      'En la Comunicación preliminar, Breuer y Freud se preguntan por qué algunos recuerdos conservan su intensidad afectiva. Consideran dos vías por las cuales una experiencia puede perder fuerza. Una es la reacción ante el acontecimiento, incluso mediante palabras. Otra es su incorporación a una red de recuerdos y juicios que modifica su valor.',
      'Los autores comparan una afrenta respondida con otra que se soportó en silencio. Poder contestar puede dar curso al afecto. También describen cómo el recuerdo del peligro, después de un accidente, se enlaza con el rescate y la seguridad posterior. En este segundo caso cambia la experiencia al quedar situada en una historia más amplia.',
      'La abreacción designa la descarga del afecto por una reacción adecuada. La rectificación asociativa permite entender otra vía de elaboración. Buscá en qué circunstancias una reacción resultaba imposible y en cuáles el estado psíquico dificultaba integrar lo sucedido. Las dos situaciones ayudan a discutir por qué el recuerdo permanece aislado.',
      '¿Bastaría con que transcurriera mucho tiempo desde el episodio?',
      'En este modelo, importa qué pudo hacerse con la experiencia durante ese tiempo. Un recuerdo apartado de la elaboración asociativa y ligado a un afecto que no encontró salida puede conservar su eficacia.'),
    eje(14, '¿Cómo puede sentirse culpa por algo que se sabe absurdo?',
      'Freud parte de una representación que entra en conflicto con el yo. Su hipótesis de 1894 es que la defensa intenta debilitarla separándola de la suma de excitación que la acompaña. El problema siguiente es económico. Si la excitación queda disponible, ¿qué destino encuentra?',
      'En uno de los ejemplos, una joven lee una noticia sobre falsificadores y se reprocha haber fabricado moneda falsa. Por momentos reconoce lo desproporcionado de esa acusación. Freud propone investigar por qué un reproche tan intenso quedó unido a un contenido que la propia joven considera inverosímil.',
      'En el enlace falso, la intensidad se liga a otra representación. En la conversión, Freud propone que la excitación toma una vía corporal. La diferencia con Breuer aparece ya en el punto de partida. La defensa explica la separación por un conflicto, mientras que los estados hipnoides la explicaban por las condiciones de conciencia en que surgió una representación.',
      '¿Qué se conserva y qué cambia en el reproche obsesivo?',
      'Se conserva la fuerza del reproche y cambia la idea a la que aparece unido. La noticia ofrece un contenido sustituto. Para reconstruir el conflicto anterior hacen falta las asociaciones de la paciente.')
  ],
  c04: [
    eje(10, '¿Qué problema de la víspera intenta resolver el sueño de Irma?',
      'Freud compara dos maneras tradicionales de interpretar. Una toma el sueño como un todo y busca otro relato que lo sustituya. La otra asigna a cada elemento un significado según una clave. Freud conserva la posibilidad de trabajar por fragmentos y pregunta qué se le ocurre al soñante a partir de cada uno.',
      'Antes del sueño, Otto le dice a Freud que Irma ha mejorado, aunque todavía tiene molestias. Freud escucha allí un reproche. En el sueño aparecen una afección corporal, una inyección administrada por Otto y la sospecha de una jeringa sucia. Probá leer esas explicaciones juntas. Si alguna bastara para explicar los dolores, ¿quién quedaría libre de responsabilidad?',
      'Las explicaciones se contradicen como informe médico y convergen como intentos de disculpar a Freud. Esa convergencia le permite formular la hipótesis de un cumplimiento de deseo. El interés del análisis está en mostrar cómo llega a esa lectura a través de sus propias asociaciones.',
      '¿Qué se perdería si la jeringa tuviera un significado universal?',
      'Se perderían la intervención de Otto, el reproche escuchado la víspera y la manera en que el sueño redistribuye la responsabilidad. La función de la jeringa se entiende dentro de esa trama.'),
    eje(6, '¿Qué hace una espinaca en el centro de un sueño?',
      'En Sobre el sueño conviene escribir en dos columnas el contenido manifiesto, que es el relato recordado, y los pensamientos latentes reconstruidos en el análisis. El trabajo del sueño transforma esos pensamientos. La interpretación intenta seguir las vías de esa transformación en sentido inverso.',
      'Freud relata una comida en una mesa compartida, un plato de espinaca y una observación sobre sus ojos. La espinaca le recuerda que uno de sus hijos se negó a comerla y que él también la rechazaba de chico. Ese mismo hijo se distingue por sus ojos. Dos detalles que parecían aislados encuentran una conexión en el recuerdo familiar.',
      'Preguntá qué pensamientos se reúnen en un detalle para estudiar la condensación. Compará lo que llama la atención en el relato con lo que tiene mayor importancia en las asociaciones para estudiar el desplazamiento. La figurabilidad concierne a cómo algo llega a representarse en imágenes. La elaboración secundaria aporta enlaces que dan al conjunto apariencia de historia coherente.',
      '¿Por qué el recuerdo del hijo es un hallazgo y todavía no una interpretación completa?',
      'Conecta la comida con los ojos y abre una segunda vía hacia la infancia de Freud. Queda por investigar cómo se relacionan esas vías con los otros comensales y con el deseo que Freud reconstruye.'),
    eje(9, '¿Cómo puede el aparato recibir algo nuevo y conservar lo anterior?',
      'Freud parte de una tensión. Si cada percepción modificara de manera permanente la misma superficie que recibe los estímulos, ¿cómo conservaría esa superficie su disponibilidad para lo nuevo? El modelo distribuye las funciones. Un sistema recibe las percepciones y otros conservan huellas y relaciones entre ellas.',
      'Volvé a la espinaca. El color que alguien ve en el plato, la huella que deja esa experiencia y el recuerdo que se despierta años después son problemas distintos. Para pensar la imagen vívida del sueño, Freud propone una regresión hacia el extremo perceptivo. Así explica que un pensamiento pueda adquirir la intensidad de algo que se está viendo.',
      'La distinción entre proceso primario y secundario agrega otra dimensión. En el primero, la intensidad puede desplazarse y condensarse con facilidad. En el segundo, la ligazón permite demorar la descarga y examinar caminos de acción. Recordar una satisfacción, alucinarla y buscar en el mundo aquello que la procura requieren operaciones diferentes.',
      'En la comparación del empresario y el capitalista, ¿qué aporta cada uno?',
      'Un pensamiento diurno puede aportar el proyecto del sueño, como el empresario. El deseo inconsciente aporta la fuerza para realizarlo, como el capitalista aporta fondos. Buscá la comparación en el apartado C y distinguí el material reciente de la fuerza que lo pone a trabajar.'),
  ],
  c05: [
    eje(3, '¿Por qué llegaron esos dos nombres y no otros?',
      'Una explicación por cansancio podría decir por qué cuesta recordar. Freud quiere entender además la selección de los sustitutos. En el viaje hacia Herzegovina, una conversación cambia de tema y el nombre del pintor de Orvieto deja de estar disponible. Para seguir el argumento hay que reconstruir también aquello que Freud decidió callar.',
      'Signor puede traducirse al alemán como Herr, tratamiento que había aparecido en una anécdota sobre Bosnia y Herzegovina. La terminación de Signorelli reaparece en Botticelli. Boltraffio conduce a Trafoi, lugar donde Freud recibió una noticia penosa. Un tramo del recorrido depende de una traducción, otro de sonidos y otro de una experiencia personal.',
      'La intención de apartar un tema interfiere con la intención de recordar otro. Freud propone un desplazamiento a través de conexiones laterales. En la conferencia 6, compará este modo de reconstruir un nombre con el de pedir ocurrencias sobre un elemento del sueño. En ambos casos la primera respuesta puede parecer ajena a la búsqueda.',
      'Si solo conociéramos los tres nombres, ¿qué parte de la explicación podríamos defender?',
      'Podríamos señalar coincidencias sonoras. Para sostener la hipótesis de una interferencia motivada necesitamos los temas de conversación, lo omitido y los recuerdos de Freud. Él mismo limita el alcance de este análisis al final del capítulo.'),
    eje(15, '¿Cómo puede fracasar una represión que mantuvo una idea fuera de la conciencia?',
      'Freud distingue el destino de la representación del destino del monto de afecto. La representación puede quedar apartada mientras la intensidad afectiva se transforma o aparece ligada a otro contenido. Para evaluar el resultado de la defensa, preguntá también qué ocurrió con el displacer que se intentaba evitar.',
      'En el ejemplo de la fobia a los animales, Freud reconstruye una moción dirigida al padre. El animal ocupa el lugar de una representación sustitutiva y se vuelve ocasión de angustia. Evitarlo puede aliviar momentáneamente al niño, pero obliga a organizar recorridos y precauciones. La defensa tiene un costo incluso cuando consigue mantener algo apartado.',
      'La represión primordial designa una primera fijación que Freud postula para explicar cómo se constituye un núcleo reprimido. La represión propiamente dicha recae sobre sus derivados o sobre ideas que entran en conexión con él. Convergen la repulsión desde lo consciente y la atracción de lo ya reprimido.',
      '¿Por qué la aparición de angustia cambia el balance de la operación?',
      'Aunque la representación inicial no acceda a la conciencia, el displacer persiste. En este texto de 1915, ese resultado obliga a estudiar por separado la represión, la formación del sustituto y las restricciones que la persona adopta.'),
    eje(27, '¿Qué trabajo hace falta para mantener algo apartado?',
      'Un recuerdo que ahora no tenés presente puede volverse consciente al recibir una indicación. Ese uso descriptivo de inconsciente incluye materiales preconscientes. En sentido dinámico, interesa qué fuerza se opone al acceso. En sentido sistemático, Icc designa un sistema con un modo particular de funcionamiento.',
      'Freud vuelve a la fobia. Al principio el animal concentra el peligro. Después, también una calle donde podría aparecer exige vigilancia. La defensa se extiende a las representaciones vecinas. El esfuerzo destinado a impedir que la excitación avance permite entender la contrainvestidura como un trabajo sostenido.',
      'El capítulo II introduce la distinción entre sistemas y la censura en el pasaje de uno a otro. El IV pregunta por las investiduras que hacen posible mantener esa separación. Al describir la misma escena, una explicación tópica distingue sistemas, una dinámica señala fuerzas en conflicto y una económica sigue la distribución de la excitación.',
      '¿Qué diferencia hay entre retirar una investidura y sostener una contrainvestidura?',
      'Retirar una investidura preconsciente afecta al acceso que tenía una representación. La contrainvestidura compromete energía para mantener la barrera. Esta segunda idea le permite a Freud pensar también la represión primordial, donde todavía no había una investidura preconsciente que retirar.')
  ],
  c07: [
    eje(1, '¿Qué queda afuera si definimos lo sexual por la reproducción?',
      'La conferencia 20 empieza con una dificultad de definición. Que una conducta participe de la reproducción, que produzca placer y que una comunidad la reconozca como sexual son criterios distintos. Freud pone a prueba cada criterio con actividades que sus oyentes ya reconocían y que, sin embargo, quedaban fuera de su definición.',
      'Tomá el ejemplo del beso entre amantes. Puede formar parte de un encuentro que conduzca a la reproducción, pero también puede ser aquello que se busca y donde el encuentro termina. Si para clasificarlo tuviéramos que saber de antemano cómo terminará el encuentro, ¿qué estaríamos definiendo?',
      'El ejemplo abre el camino a las satisfacciones parciales. Una actividad puede adquirir valor propio aunque también funcione como preparación de otra. La pregunta por la infancia se vuelve entonces más precisa. ¿Qué formas de satisfacción pueden encontrarse antes de que se establezca una organización genital adulta?',
      '¿Sería suficiente cambiar la definición y llamar sexual a cualquier placer?',
      'Eso dejaría sin explicar qué distingue el alivio de una necesidad del placer que se independiza de ella. El segundo ensayo estudia esa separación en una actividad concreta, la succión. Volvé a esta pregunta en la clase 08.'),
    eje(13, '¿Qué quiere decir Freud con la imagen de una soldadura?',
      'En el primer ensayo, Freud separa el objeto hacia el cual se dirige la atracción y la meta, la acción que se procura realizar. Cuando ambos aparecen juntos de manera habitual, resulta fácil atribuir esa unión a una programación de origen. La diversidad de combinaciones lo lleva a investigar cómo se establece ese vínculo.',
      'Una soldadura une dos piezas con tanta firmeza que a primera vista parecen una sola. En el teórico del 12 de junio, esta imagen sirve para pensar cómo una forma particular de satisfacción llega a depender de un objeto específico. La firmeza que hoy tiene el enlace deja abierta la pregunta por la historia que lo produjo.',
      'Freud observa también que mirar puede funcionar como preparación de otra actividad o convertirse en la meta buscada. Así distingue una variación de la meta de una variación del objeto. El vocabulario clasificatorio de 1905 pertenece a su contexto histórico. La orientación sexual de una persona no permite inferir una patología.',
      '¿Qué cambia entre mirar como preparación y mirar como fin?',
      'Cambia la función de la actividad en la secuencia de satisfacción. El mismo objeto puede mantenerse. Esto muestra por qué describir el objeto, por sí solo, aporta información insuficiente sobre la meta.')
  ],
  c08: [
    eje(13, 'Si el objeto es variable, ¿por qué puede resultar tan difícil sustituirlo?',
      'El esfuerzo mide el trabajo que la pulsión exige al psiquismo. La fuente es el proceso corporal del que parte la excitación. La meta es la satisfacción. El objeto es aquello en lo cual o por medio de lo cual se alcanza. Son cuatro preguntas sobre una misma actividad y se pueden responder en distinto orden.',
      'En el ejemplo del chupeteo, situá la fuente en el proceso de excitación de la zona oral y el objeto en el pulgar. El teórico propone una variación. Si para repetir la satisfacción llega a importar precisamente ese dedo, la historia del encuentro dejó una marca. El objeto que al principio podía variar adquiere una posición privilegiada.',
      'Freud llama fijación a una ligazón especialmente estrecha entre pulsión y objeto que limita su movilidad. Una cosa es afirmar que la pulsión carece de un objeto predeterminado. Otra muy distinta sería suponer que cualquier sustitución resulta indiferente para una persona. La fijación permite explicar cómo pueden coexistir variabilidad y persistencia.',
      '¿Por qué el pulgar puede ser objeto aunque forme parte del propio cuerpo?',
      'Objeto nombra una función. El pulgar ofrece un medio para alcanzar la satisfacción. La fuente se identifica preguntando dónde se origina el proceso de excitación. La distinción decisiva aquí es la función de cada parte, aunque ambas pertenezcan al mismo cuerpo.'),
    eje(9, '¿Cómo se independiza un placer de la función que lo hizo posible?',
      'El apuntalamiento describe una relación de origen. En la alimentación, el paso de la leche y el contacto estimulan los labios. Cuando se busca repetir el placer oral por separado, esa satisfacción adquirió cierta independencia. El autoerotismo responde a otra pregunta, la de cómo se obtiene satisfacción en el propio cuerpo.',
      'Seguí dos tiempos del ejemplo. Al mamar, el bebé obtiene alimento y placer oral. Después de saciarse puede continuar la succión con el pulgar. La alimentación permite reconstruir el apuntalamiento. El recurso a una parte del cuerpo propio permite describir el autoerotismo. Ninguna de estas observaciones exige atribuir al bebé una intención adulta.',
      'Cuando Freud habla de organización oral, la incorporación ofrece también un modelo de relación con el objeto. En la organización sádico-anal adquiere importancia la oposición entre actividad y pasividad. La idea de primacía permite estudiar qué actividad organiza a otras y cuáles siguen coexistiendo. En la latencia, el asco, la vergüenza y las exigencias morales introducen nuevos límites.',
      '¿Por qué resulta insuficiente ordenar las organizaciones por edad?',
      'Una cronología ubica momentos, pero deja sin explicar cómo se articulan las satisfacciones parciales y qué lugar tiene el objeto. Para comparar dos organizaciones, precisá la actividad que adquiere primacía y la relación con el objeto que permite pensar.')
  ],
  c09: [
    eje(6, '¿Qué problema de los Tres ensayos vuelve a abrir Freud en 1923?',
      'Freud había descrito pulsiones parciales y organizaciones pregenitales. Ahora necesita precisar hasta dónde llega la organización sexual antes de la pubertad. Propone que puede haber una actividad intensa de investigación sobre los genitales en la infancia y, al mismo tiempo, una manera de interpretar las diferencias distinta de la que atribuía a la organización adulta.',
      'En la secuencia que reconstruye, el niño supone primero que todos poseen el mismo órgano. Frente a una observación que contradice esa premisa puede pensar que todavía crecerá. Otra solución consiste en suponer que estuvo allí y fue perdido. Esta segunda explicación cambia el problema porque vuelve imaginable una pérdida propia.',
      'Con la expresión primado del falo, Freud destaca el valor de una única referencia en esa teoría infantil. Hay tres planos que conviene mantener separados. Uno es la diferencia corporal observada. Otro, la explicación que el niño construye. El tercero es el modelo con que Freud interpreta esa explicación en 1923.',
      '¿Qué comparten la hipótesis de crecimiento y la hipótesis de pérdida?',
      'Ambas permiten conservar la premisa de una posesión universal, desplazándola al futuro o al pasado. Solo la segunda introduce la posibilidad de que algo que se tiene pueda perderse. Esa diferencia prepara el problema de la amenaza.'),
    eje(7, '¿Qué queda de un vínculo cuando se abandona una aspiración?',
      'En el modelo que Freud desarrolla para el varón, una amenaza que al principio pudo resultar poco convincente adquiere eficacia cuando la pérdida se vuelve imaginable. Entra en conflicto el interés narcisista por conservar una parte valorada del cuerpo con las aspiraciones amorosas y hostiles del complejo de Edipo.',
      'Freud propone un cambio de relación con la autoridad. Una prohibición que antes dependía de la presencia de un progenitor puede seguir operando en su ausencia. Para explicar esa continuidad, estudia cómo ciertas investiduras de objeto se abandonan y son sustituidas por identificaciones. La autoridad incorporada participa en la formación del núcleo del superyó.',
      'Separá dos desenlaces que el artículo distingue. Bajo la represión, el complejo puede conservar eficacia inconsciente. El sepultamiento en sentido estricto designa una transformación más radical. En las páginas finales, Freud ensaya una descripción asimétrica para la niña y reconoce lagunas en su conocimiento. Leé ese planteo histórico atendiendo a las preguntas que deja abiertas.',
      '¿Alcanza con que el niño obedezca para hablar de identificación?',
      'La obediencia también puede depender de una amenaza presente. Para hablar de identificación hay que explicar qué rasgo de la autoridad pasó a organizar al propio yo y cómo persiste la exigencia cuando cambia la situación.'),
    eje(11, '¿Quién hace la pregunta en el historial de Hans?',
      'El material de la introducción llega en buena medida a través del padre. Eso importa para leerlo. Una observación del niño, la pregunta con que un adulto responde y la conclusión que extrae Freud pertenecen a planos distintos. Para reconstruir una investigación infantil conviene conservar el orden de los intercambios.',
      'El padre dibuja una jirafa. Hans le pide que agregue el órgano que él llama «hace-pipí». El padre le devuelve la tarea. Hans traza una raya, la alarga y explica la modificación. Buscá la figura que acompaña el relato y comparala con el episodio de la locomotora. ¿Qué aporta el dibujo que la pregunta verbal dejaba abierto?',
      'En el dibujo, Hans interviene para que la representación coincida con lo que espera encontrar. Con su hermana ensaya una explicación temporal de la diferencia observada. Esas operaciones permiten estudiar una premisa en funcionamiento. La noción de primado del falo pertenece a una formulación posterior, que usamos para releer el material.',
      '¿Qué parte de la escena perderíamos si dijéramos solamente que Hans dibujó una jirafa?',
      'Perderíamos la iniciativa del padre, el pedido de Hans, la devolución de la tarea y la corrección del trazo. La secuencia muestra qué detalle le importaba al niño y qué intervención permitió hacerlo visible.')
  ],
  c10: [
    eje(10, '¿Por qué una historia clínica puede quedar fragmentada?',
      'En la introducción al historial de Dora, Freud explica un cambio técnico. Durante el trabajo sobre la histeria intentaba esclarecer los síntomas uno tras otro. Ahora deja que el material que trae la paciente oriente el trabajo de cada sesión. El cambio modifica también la forma de escribir el caso.',
      'Compará dos maneras de ordenar el historial. Si el índice se organizara por síntomas, habría que reunir bajo un mismo título fragmentos surgidos en fechas distintas. Si respetara el orden de las sesiones, un mismo problema reaparecería en contextos separados. Freud advierte que cada decisión de escritura tiene un costo.',
      'El teórico del 10 de abril ofrece una clave para leer esta dificultad. En un mismo tema puede seguirse un orden temporal. En torno de lo más difícil de decir, los recuerdos pueden agruparse según la resistencia que ofrecen. Un hilo asociativo puede además atravesar varios temas. Seguir esas conexiones permite investigar la determinación múltiple de un síntoma.',
      '¿Que la paciente elija por dónde empezar significa que todas las conexiones valen lo mismo?',
      'La regla modifica el punto de partida. La explicación todavía tiene que mostrar con qué asociaciones enlaza los fragmentos. Que el material llegue disperso obliga a justificar mejor su articulación.'),
    eje(8, '¿Cómo puede la transferencia sostener y frenar el mismo tratamiento?',
      'El clisé describe una manera de establecer lazos que se ha formado a lo largo de una historia. Al dirigirse al analista, ciertas expectativas encuentran un destinatario nuevo. La pregunta técnica surge cuando una asociación empieza a importar por el efecto que podría producir en esa persona que escucha.',
      'Freud describe momentos en que se interrumpen las ocurrencias y propone investigar qué pensamiento sobre el médico está en juego. El mismo interés por la opinión del analista que animaba a hablar puede llevar a omitir algo por temor a perder su estima. La interrupción adquiere valor por su lugar en la secuencia.',
      'La distinción entre transferencia positiva y negativa clasifica la cualidad tierna u hostil de los sentimientos. Para explicar la resistencia, Freud distingue además los componentes amistosos accesibles a la conciencia y las prolongaciones eróticas reprimidas. La hostilidad y estas últimas pueden ponerse al servicio de la resistencia. El vínculo de confianza puede sostener la tarea.',
      '¿Por qué sería un error llamar favorable a toda transferencia positiva?',
      'Positiva designa una cualidad del afecto. Para saber qué función cumple hay que observar si favorece las asociaciones o impone condiciones que obstaculizan su comunicación.'),
    eje(5, '¿En qué sentido una acción puede ocupar el lugar de un recuerdo?',
      'En 1914, Freud se pregunta bajo qué forma aparece en el tratamiento aquello que la persona no recuerda. A veces vuelve como una manera de actuar que el paciente vive como plenamente actual. La repetición incluye modos de relacionarse, de evitar una tarea o de responder a la autoridad.',
      'En un ejemplo del texto, el paciente adopta ante el médico una posición desafiante e incrédula. Freud relaciona esa conducta con una posición anterior frente a la autoridad de los padres. Conviene separar dos afirmaciones. Se observa un modo de responder hoy. Su vínculo con la historia familiar requiere reconstrucción.',
      'Señalar la resistencia abre una tarea que puede llevar tiempo. Reelaborar supone encontrarla de nuevo en otras circunstancias, reconocer cómo opera y seguir asociando allí donde había una interrupción. El analista participa de esa dificultad porque es también una de las personas a quienes se dirige la acción.',
      '¿Qué habría que investigar antes de interpretar un desacuerdo como repetición?',
      'Primero, el contenido del desacuerdo y la intervención del analista que lo precedió. Después, si esa posición reaparece en otras relaciones y qué material aporta el paciente para conectarlas. Una objeción fundada también es posible.')
  ],
  c13: [
    eje(9, '¿Qué tarea puede tener prioridad sobre la búsqueda de placer?',
      'En el capítulo IV, Freud imagina una vesícula viva cuya superficie reduce la intensidad de los estímulos exteriores. Cuando una excitación atraviesa esa protección y desborda la capacidad del aparato, la tarea urgente pasa a ser ligar lo que irrumpió. Ligar significa sujetar una excitación libremente móvil a conexiones que permitan tramitarla.',
      'Volvé al sueño que repite un accidente. El acontecimiento sorprendió al sujeto sin preparación suficiente. Freud se pregunta si la repetición intenta desarrollar después la angustia que habría permitido anticipar el peligro. Esta conjetura da una función a la repetición aunque la experiencia de soñar siga siendo penosa.',
      'En el capítulo V cambia el alcance del argumento. Desde la insistencia de la repetición, Freud explora la idea de que la pulsión tienda a restablecer un estado anterior. Llevar esa conjetura hasta el retorno a lo inorgánico constituye un paso especulativo adicional. Distinguí el fenómeno clínico, el modelo de ligazón y la hipótesis de la pulsión de muerte.',
      '¿Qué permite explicar la ligazón sin recurrir todavía a la pulsión de muerte?',
      'Permite pensar por qué dominar un exceso de excitación podría tener prioridad sobre obtener placer inmediato. La tesis sobre una tendencia general de lo vivo a retornar a un estado anterior necesita argumentos adicionales.'),
    eje(14, '¿Quién conduce al caballo?',
      'Una resistencia procede del yo y, sin embargo, el paciente puede ignorarla. Por eso saber que un proceso es inconsciente deja sin resolver a qué instancia corresponde. En el primer capítulo, Freud distingue lo latente que puede volverse consciente de lo reprimido y reconoce también procesos inconscientes del propio yo.',
      'Freud compara al yo con un jinete que intenta gobernar una fuerza superior. Introduce dos precisiones. El yo se sirve de fuerzas prestadas y, para seguir montado, a veces conduce al caballo hacia donde el animal ya quería ir. El teórico propone detenerse allí. ¿Cuándo una explicación de lo que hicimos podría haberse construido después del acto?',
      'La segunda tópica permite preguntar por las relaciones de dependencia y conflicto entre instancias. El yo se diferencia del ello a partir de su relación con la percepción y el mundo exterior, pero mantiene continuidad con él. En los capítulos I y II, seguí especialmente esa frontera. La distinción entre consciente, preconsciente e inconsciente sigue siendo necesaria para describir los procesos.',
      '¿Qué problema habría en emparejar yo con conciencia y ello con inconsciente?',
      'Desaparecería el problema que motiva la revisión. Una actividad defensiva del yo puede ser inconsciente. Nombrar la instancia y describir el acceso a la conciencia son operaciones diferentes.')
  ],
  c15: [
    eje(7, '¿Qué detalle convierte una tarea corriente en una pregunta clínica?',
      'Freud compara la precisión de los ceremoniales obsesivos con la de las prácticas religiosas. Le interesan el orden prescrito, la inquietud ante una omisión y la separación respecto de otras actividades. Para avanzar, investiga qué función cumple cada acto y qué relación mantiene con aquello que se teme o se desea.',
      'Una paciente ordena un mantel y llama a la empleada para darle un encargo trivial. Al reconstruir la secuencia aparece un detalle decisivo. Una mancha debe quedar a la vista de la otra persona. El análisis enlaza esa disposición con la noche de bodas y con un intento de corregir algo de aquella escena. El encargo le da a la testigo un motivo para entrar.',
      'En el ceremonial privado, el sentido puede permanecer oculto incluso para quien lo realiza. Un ritual compartido dispone de significaciones reconocidas por la comunidad. Freud explora en ambos la renuncia y la defensa frente a la tentación. Su comparación deja abierta la cuestión de qué explica la historia singular de una práctica.',
      '¿Por qué importa que alguien vea el mantel?',
      'La posición de la testigo permite investigar para quién se organiza la escena. Si solo registráramos una necesidad de orden, quedaría sin explicar el detalle que hace indispensable llamar a otra persona.'),
    eje(15, '¿Por qué dominar mejor la naturaleza no asegura mayor felicidad?',
      'En el capítulo II, Freud distingue la búsqueda de satisfacciones intensas y el intento de evitar sufrimiento. Ubica tres fuentes de padecimiento en la fragilidad corporal, las fuerzas de la naturaleza y las relaciones humanas. Cada recurso para obtener alivio actúa sobre algunas de ellas y tiene límites propios.',
      'En el capítulo III, Freud presenta la objeción de un crítico. El teléfono permite oír a un hijo que vive lejos. El ferrocarril hizo posible que ese hijo se fuera. La misma historia de progreso técnico que ofrece una satisfacción también intervino en la distancia que la vuelve necesaria. Preguntate qué parte del argumento pertenece al crítico y cómo la pondera Freud.',
      'La cultura protege frente a la naturaleza y regula los vínculos. Al sustituir la fuerza de uno por el poder de la comunidad, introduce restricciones que alcanzan también a quienes se benefician de ellas. Desde ahí se entiende que las instituciones destinadas a proteger sean a su vez motivo de malestar.',
      '¿Alcanza con contar inventos para comparar la felicidad de dos épocas?',
      'Los inventos permiten comparar capacidades técnicas. La experiencia de satisfacción depende también de expectativas, pérdidas y relaciones que se transforman con esas capacidades. El ejemplo del teléfono muestra el límite de la comparación.'),
    eje(2, '¿Cómo puede una imagen anticipar una unidad corporal?',
      'Lacan describe un contraste entre la dependencia motriz del niño pequeño y la forma unificada que ofrece el espejo. La imagen reúne el cuerpo en un contorno estable cuando la coordinación de sus movimientos todavía es precaria. Ese desajuste temporal le permite hablar de anticipación.',
      'El texto invita a observar al niño que, sostenido por otra persona o por un apoyo, modifica su postura y se entusiasma al captar la imagen. La ayuda que necesita para sostenerse y la unidad visible en el espejo ocurren a la vez. Si se omite el apoyo, se pierde una de las dos partes del argumento.',
      'Identificación nombra la transformación que Lacan atribuye a la asunción de esa forma. La imagen proporciona una unidad con la que el niño puede identificarse y la ofrece desde afuera. Esa dependencia de una figura exterior introduce la dimensión de alienación en la constitución del yo.',
      '¿Qué agrega la identificación al reconocimiento de un reflejo?',
      'Reconocer el reflejo describe una capacidad perceptiva. La tesis de Lacan va más lejos al proponer que asumir esa forma interviene en la constitución de quien se reconoce. Conviene distinguir el comportamiento descrito de la interpretación teórica.'),
    eje(2, '¿Cómo se relaciona una sensación corporal con un objeto en la fantasía?',
      'En el primer capítulo, Hanna Segal expone la concepción kleiniana de la fantasía inconsciente como expresión mental de las pulsiones. En esta perspectiva, la satisfacción y la frustración se viven desde muy temprano en relación con un objeto. El término fantasía abarca una forma de organizar la experiencia anterior a la posibilidad de contar una historia con palabras.',
      'Segal considera a un bebé que, hambriento y enojado, se aparta cuando le ofrecen el pecho. En su reconstrucción, la experiencia de frustración interviene en cómo se recibe el objeto ahora disponible. La observación es el rechazo. La fantasía de haber dañado al objeto en el enojo es una hipótesis de la autora sobre esa experiencia.',
      'La relación va en dos direcciones. La fantasía interviene en la percepción de lo que ocurre y una experiencia efectiva de satisfacción puede modificarla. Para Segal, evaluar el funcionamiento psíquico exige preguntar cómo se relacionan las fantasías entre sí y con la realidad externa. El ejemplo ilustra su modelo y por sí solo no explica el comportamiento de un bebé en particular.',
      '¿Qué cambia cuando distinguimos un objeto interno de un objeto físico?',
      'El objeto interno permite pensar una relación tal como se vive en la fantasía. El pecho ofrecido puede estar presente mientras se lo experimenta como amenazante. La diferencia entre ambas descripciones es justamente lo que la autora intenta explicar.')
  ]
};
