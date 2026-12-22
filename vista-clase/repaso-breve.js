'use strict';
// Una consigna por eje. Cada una remite al pasaje seleccionado en ejes.js.
const repasoBreve={
 c01:[
 ['¿Qué hipótesis histórica encuentra una dificultad ante la descripción de episodios similares en varones?',['La eficacia de la sugestión','El origen exclusivamente uterino','La existencia de manifestaciones incompletas'],1,'La atribución al útero exige explicar cómo podría darse el mismo cuadro sin ese órgano. Primero hay que justificar que los cuadros sean comparables.'],
 ['¿Para qué compara Charcot los tipos clínicos con las formas incompletas?',['Para reconocer rasgos distribuidos entre presentaciones distintas','Para ordenar los cuadros por fecha de inicio','Para determinar qué paciente acepta la hipnosis'],0,'El tipo reúne rasgos que luego pueden reconocerse por separado en casos menos definidos.'],
 ['¿Qué destaca Freud al imaginar a alguien que sigue llorando ante un monumento?',['La fidelidad del relato histórico','La capacidad de recordar una fecha','La persistencia actual del afecto ligado al pasado'],2,'El monumento conserva una memoria. La reacción del transeúnte permite pensar la vigencia afectiva de lo ocurrido.']
 ],
 c03:[
 ['En el ejemplo del sombrero, ¿qué muestra la explicación que da el sujeto al despertar?',['Que recuerda la orden con precisión','Que puede justificar el acto sin recordar la orden','Que el acto depende de un recuerdo voluntario'],1,'La orden conserva eficacia. La razón ofrecida en vigilia deja fuera la indicación dada bajo hipnosis.'],
 ['¿Qué ilustra enlazar el recuerdo de un accidente con el del rescate?',['La rectificación asociativa','La conversión somática','La formación de un estado hipnoide'],0,'El peligro queda situado junto a la experiencia posterior de seguridad. Así cambia su valor afectivo.'],
 ['En la acusación de fabricar moneda falsa, ¿qué intenta explicar Freud mediante el enlace falso?',['La pérdida del recuerdo de la noticia','La descarga de la culpa por la vía motriz','La unión de un reproche intenso con otra representación'],2,'El reproche conserva su fuerza y aparece ligado a un contenido sustituto.']
 ],
 c04:[
 ['¿Qué hace relevante el comentario de Otto para el análisis de Irma?',['La exactitud del diagnóstico de Otto','El reproche que Freud cree escuchar','La fecha de la consulta de Irma'],1,'Las explicaciones del sueño convergen en descargar de responsabilidad a Freud. La conversación permite reconstruir ese interés.'],
 ['¿Qué conexión surge al asociar sobre la espinaca?',['El hijo que la rechazaba y sus ojos llamativos','El viaje de Otto y la inyección','El pintor de los frescos de Orvieto'],0,'El recuerdo del hijo enlaza la comida con otro detalle del relato, los ojos.'],
 ['¿Por qué separar percepción y memoria en el esquema del aparato?',['Para identificar dos regiones cerebrales','Para distinguir el sueño infantil del adulto','Para conciliar receptividad y conservación de huellas'],2,'El modelo distingue recibir impresiones nuevas de conservar modificaciones duraderas.']
 ],
 c05:[
 ['¿Qué vínculo encuentra Freud entre Signor y Herr?',['Una traducción que reconecta con la conversación','Una semejanza visual entre los pintores','Una terminación presente en los dos sustitutos'],0,'La traducción conduce al tratamiento que aparecía en la conversación anterior.'],
 ['¿Qué muestra la persistencia de angustia en la fobia a los animales?',['Que la representación inicial sigue accesible','Que el destino del afecto requiere un examen propio','Que el sustituto ha perdido su eficacia'],1,'Apartar una representación puede coexistir con la persistencia del displacer.'],
 ['¿Qué función cumplen las precauciones que se extienden al entorno del animal?',['Producir una descarga motriz','Recuperar directamente el recuerdo','Proteger frente a nuevas ocasiones de angustia'],2,'La defensa se extiende a representaciones vecinas y exige un gasto sostenido.']
 ],
 c07:[
 ['¿Por qué Freud menciona el beso al discutir una definición de sexualidad?',['Porque puede buscarse sin finalidad reproductiva','Porque permite distinguir la pubertad de la infancia','Porque define la fuente de toda pulsión'],0,'Una definición centrada en la reproducción dejaría fuera una actividad reconocida como sexual.'],
 ['¿Qué permite pensar la soldadura entre pulsión y objeto?',['Que la fuente determina el objeto de antemano','Que una unión firme puede haberse constituido en la historia','Que objeto y meta designan la misma función'],1,'La regularidad de una unión puede ocultar que sus términos son separables.']
 ],
 c08:[
 ['¿Qué término designa aquello por medio de lo cual la pulsión alcanza su meta?',['Fuente','Esfuerzo','Objeto'],2,'La fuente es el proceso corporal. El esfuerzo mide la exigencia de trabajo. El objeto ofrece un medio de satisfacción.'],
 ['¿Qué indica el apuntalamiento en el ejemplo de la succión?',['El apoyo inicial del placer oral en la alimentación','La elección exclusiva del pulgar','La inhibición de la actividad oral durante la latencia'],0,'El placer de la zona oral aparece ligado a la alimentación y luego puede procurarse por separado.']
 ],
 c09:[
 ['¿Qué consecuencia tiene interpretar una diferencia como pérdida?',['Se abandona de inmediato la premisa inicial','La pérdida se vuelve imaginable para el propio niño','Se confirma que solo se trata de una diferencia de edad'],1,'La explicación por pérdida introduce una amenaza posible para quien supone poseer ese atributo.'],
 ['¿Qué proceso vincula Freud con la formación del núcleo del superyó?',['La sustitución de investiduras por identificaciones','La descarga de excitación por conversión','La aparición de una imagen especular'],0,'Freud vincula la identificación con la incorporación de la autoridad de los progenitores.'],
 ['En la escena de la jirafa, ¿quién modifica el dibujo después del pedido inicial?',['El padre completa la figura sin intervención del niño','Freud corrige el dibujo en consulta','Hans añade y prolonga el trazo'],2,'El padre le devuelve la tarea y Hans modifica el dibujo. Distinguir los turnos permite seguir su razonamiento.']
 ],
 c10:[
 ['¿Por qué el material de un síntoma aparece distribuido entre sesiones en Dora?',['Porque el trabajo sigue lo que aporta la paciente cada día','Porque se analiza un síntoma completo en cada sesión','Porque Freud ordena las sesiones según la edad de Dora'],0,'Las asociaciones de una sesión pueden conducir a varios problemas y un síntoma puede reaparecer en contextos diferentes.'],
 ['Ante una interrupción de las ocurrencias, ¿qué relación propone investigar Freud?',['El tiempo transcurrido desde la última consulta','El orden cronológico del historial','Los pensamientos dirigidos a la persona del médico'],2,'Una idea que concierne al médico puede quedar retenida y convertir el vínculo en un obstáculo.'],
 ['¿Qué ilustra el desafío del paciente a la autoridad del médico?',['Un recuerdo narrado en orden cronológico','Una posición que vuelve a ponerse en acto','Una resistencia ya reelaborada'],1,'El paciente puede reproducir en el vínculo actual una posición anterior sin reconocerla como repetición.']
 ],
 c13:[
 ['¿Qué función explora Freud para la repetición onírica del accidente?',['Desarrollar después la preparación angustiada que faltó','Restablecer la percepción del entorno presente','Evitar que se forme una huella duradera'],0,'Freud propone que el sueño intenta tramitar la irrupción que encontró al sujeto sin preparación.'],
 ['¿Qué límite de la autonomía del yo señala la imagen del jinete?',['Su independencia de la percepción','Su dominio consciente sobre toda la actividad psíquica','La posibilidad de conducir al caballo hacia donde este ya quería ir'],2,'El yo puede presentar como decisión propia una dirección que le impone la fuerza del ello.']
 ],
 c15:[
 ['¿Por qué importa la ubicación de la mancha en el mantel?',['Permite ocultarla antes de que llegue la empleada','Hace que la empleada tenga que verla','Prueba que se trata de una rutina de limpieza'],1,'La disposición de la escena requiere una testigo. Ese detalle orienta la reconstrucción de la acción.'],
 ['¿Qué cuestiona el ejemplo del teléfono y el ferrocarril?',['Que todo progreso técnico asegure un aumento equivalente de felicidad','Que la distancia influya en los vínculos','Que los instrumentos permitan nuevas formas de comunicación'],0,'La técnica ayuda a superar una distancia que el desarrollo técnico también contribuyó a producir.'],
 ['¿Qué contraste resulta decisivo en la escena del espejo?',['La visión y la audición','La memoria y el olvido','La dependencia motriz y la unidad de la imagen'],2,'La imagen ofrece una forma unificada que anticipa un dominio del cuerpo todavía precario.'],
 ['En el ejemplo de Segal, ¿qué corresponde a la observación?',['La fantasía de haber dañado al objeto','El bebé se aparta del pecho ofrecido','La representación de un objeto amenazante'],1,'El rechazo es observable. La explicación mediante la fantasía es una hipótesis de Segal.']
 ]
};
