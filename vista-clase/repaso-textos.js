'use strict';
// La página indica la hoja del PDF local, incluida la portada. El eje se numera desde 1.
function desarrollo(eje,pagina,pregunta,criterio,archivo=0){
  return {eje,pagina,pregunta,criterio,archivo};
}
const repasoEscrito={
 c01:[
  desarrollo(1,3,'¿Qué dificultad plantean los episodios atribuidos a varones para la hipótesis uterina de la histeria?','Distinguí el contraejemplo de una explicación causal nueva. Indicá qué supone Tallaferro al comparar relatos de distintas épocas.'),
  desarrollo(1,8,'¿Cómo cambia la investigación de la histeria cuando Tallaferro introduce el trabajo en la Salpêtrière?','Ubicá a Charcot, la comparación clínica y el lugar experimental de la hipnosis.'),
  desarrollo(2,8,'¿Para qué le sirven a Charcot los casos que reúnen todos los rasgos de un tipo clínico?','Explicá cómo el tipo orienta la lectura de las formas incompletas y por qué hace falta comparar series de casos.'),
  desarrollo(2,17,'¿Qué había diferenciado Charcot antes de reproducir una parálisis bajo hipnosis? ¿Qué infiere Freud del experimento?','Separá la comparación con las parálisis orgánicas de la hipótesis sobre la eficacia de las representaciones.'),
  desarrollo(3,2,'¿Qué síntomas de la paciente de Breuer presenta Freud y cómo reconstruye el razonamiento de los médicos de la época?','Nombrá dos manifestaciones y distinguí el cuadro observado de la explicación histórica que propone la conferencia.'),
  desarrollo(3,5,'¿Qué recuerda la paciente antes de volver a beber y qué papel cumple la expresión del afecto?','Relacioná el vaso, la repugnancia y el enojo retenido. Señalá qué diferencia recordar un hecho de revivirlo con su afecto.'),
  desarrollo(3,10,'¿Cómo explica Breuer que ciertos recuerdos queden separados del resto de la vida psíquica?','Describí los estados hipnoides, las dificultades de asociación y la persistencia de los efectos de la experiencia.')
 ],
 c03:[
  desarrollo(1,10,'¿Qué preguntas distintas permiten formular los factores dinámico y económico del síntoma?','Para el aspecto dinámico, identificá fuerzas en conflicto. Para el económico, seguí el destino de la excitación que no encontró descarga.'),
  desarrollo(1,7,'¿Qué diferencia hay entre la razón que da el sujeto para ponerse el sombrero y la indicación que recibió?','Distinguí la eficacia de la orden y su recuerdo consciente. Explicá qué posibilidad abre la experiencia de Bernheim para el trabajo en vigilia.'),
  desarrollo(2,6,'¿De qué depende que una experiencia conserve su intensidad afectiva con el tiempo?','Considerá las condiciones de la reacción y la elaboración posterior del recuerdo. Recuperá un ejemplo de los autores.'),
  desarrollo(2,7,'¿Qué diferencia hay entre abreacción y rectificación asociativa?','Compará la respuesta ante una afrenta con la manera en que el recuerdo de un accidente se enlaza con el de la ayuda recibida.'),
  desarrollo(2,6,'¿Qué significa que una persona padezca de reminiscencias?','Explicá cómo un recuerdo puede seguir actuando en el presente e indicá qué intenta modificar el método catártico.'),
  desarrollo(3,6,'¿Cómo explican Janet, Breuer y Freud la escisión de la conciencia?','Contrastá la debilidad de síntesis, los estados hipnoides y la defensa. Señalá qué lugar ocupa el conflicto para Freud.'),
  desarrollo(3,8,'¿Qué intenta hacer el yo frente a una representación inconciliable y qué problema queda abierto?','Diferenciá el debilitamiento de la representación del destino posterior de su monto de afecto.'),
  desarrollo(3,11,'¿En qué se distinguen la conversión y el enlace falso? Aplicá la segunda idea al ejemplo de la moneda falsa.','Compará la vía corporal con la unión a una representación sustitutiva. Identificá qué se conserva en el reproche y qué contenido cambia.')
 ],
 c04:[
  desarrollo(1,2,'¿Qué conserva y qué modifica Freud de la interpretación simbólica y del descifrado por claves?','Compará la unidad de análisis, quién aporta las conexiones y el lugar de las asociaciones personales.'),
  desarrollo(1,10,'¿Qué relación propone Freud entre el comentario de Otto y las explicaciones del sueño de Irma?','Reconstruí el reproche percibido, elegí dos detalles del sueño y explicá cómo pueden converger en un deseo de quedar exculpado.'),
  desarrollo(2,6,'En el sueño de la mesa compartida, ¿qué pertenece al relato y qué aparece al asociar sobre la espinaca?','Separá el contenido manifiesto del recuerdo del hijo y de los recuerdos infantiles de Freud.'),
  desarrollo(2,20,'¿Cómo distinguirías condensación y desplazamiento al comparar un sueño con los pensamientos reconstruidos?','Indicá dónde convergen varias cadenas y dónde cambia la intensidad. Explicá qué relación tiene ese cambio de acento con la desfiguración.'),
  desarrollo(2,24,'¿Qué dificultades plantea transformar un pensamiento en una escena visible? ¿Qué agrega la elaboración secundaria?','Diferenciá la selección de elementos figurables de los enlaces que dan coherencia al relato del sueño.'),
  desarrollo(3,13,'¿Cómo explica la regresión tópica que un pensamiento se experimente como una percepción?','Describí la dirección del recorrido, la función de las huellas y el papel del extremo perceptivo.'),
  desarrollo(3,29,'¿Qué deja la primera vivencia de satisfacción que permite explicar el surgimiento del deseo?','Diferenciá la necesidad corporal, la huella de la percepción satisfactoria y la tendencia a volver a investirla.'),
  desarrollo(3,50,'¿Qué buscan la identidad de percepción y la identidad de pensamiento?','Relacioná la primera con la satisfacción alucinatoria y la segunda con la inhibición, la demora y el examen de los caminos hacia la satisfacción.')
 ],
 c05:[
  desarrollo(1,3,'¿Qué permite explicar la conversación previa que no explica por sí sola la fatiga en el olvido de Signorelli?','Distinguí la dificultad de recordar de la elección de esos nombres sustitutos. Recuperá el asunto omitido en la conversación.'),
  desarrollo(1,4,'¿Cómo se conectan Signorelli, Botticelli y Boltraffio con Bosnia, Herr y Trafoi?','Separá semejanza sonora, traducción y recuerdo personal. Explicá por qué hace falta reconstruir el nexo de contenido.'),
  desarrollo(1,17,'¿Qué propone hacer Freud con la primera ocurrencia que surge al interrogar un elemento de sueño?','En la conferencia 6 ubicá la premisa sobre el saber del soñante y explicá por qué importa conservar una ocurrencia aparentemente ajena.',1),
  desarrollo(2,12,'¿Por qué la represión requiere un gasto continuo?','Explicá qué presión persiste y qué ocurriría si cesara la fuerza que la contrarresta.'),
  desarrollo(2,9,'¿Qué distingue la represión primordial del esfuerzo de dar caza?','Incluí la fijación inicial, los derivados y la acción conjunta de atracción y repulsión.'),
  desarrollo(2,15,'¿Por qué una represión puede fracasar aunque la representación original permanezca apartada?','Usá la fobia a los animales para diferenciar el destino de la representación, la angustia y la formación sustitutiva.'),
  desarrollo(3,20,'¿Qué ambigüedad encuentra Freud en la palabra inconsciente?','Compará su sentido descriptivo con la dificultad dinámica de acceso y con el uso del término para designar un sistema.'),
  desarrollo(3,26,'¿Qué diferencia hay entre retirar una investidura preconsciente y sostener una contrainvestidura?','Explicá por qué el retiro no basta para pensar la represión primordial. Ilustrá el trabajo defensivo con las precauciones de la fobia.')
 ],
 c07:[
  desarrollo(1,4,'¿Qué objeción plantea Freud a considerar las llamadas perversiones como signos de degeneración?','Situá el vocabulario en su época y explicá qué permite investigar la continuidad con actividades sexuales habituales.'),
  desarrollo(1,1,'¿Por qué resulta insuficiente definir la sexualidad por su función reproductiva?','Usá el ejemplo del beso y explicá qué satisfacción quedaría excluida por esa definición.'),
  desarrollo(1,9,'¿Para qué introduce Freud el término libido y en qué se apoya la comparación con el hambre?','Ubicá la fuerza con que se manifiesta la aspiración sexual. Diferenciá esa dimensión de la elección de un objeto.'),
  desarrollo(2,13,'¿Qué significa la imagen de la soldadura entre pulsión y objeto?','Explicá cómo la regularidad de una unión puede ocultar que sus componentes son separables.'),
  desarrollo(2,15,'¿Cómo puede una actividad preliminar convertirse en una meta sexual?','Tomá el mirar o el tocar. Indicá qué cambia en la finalidad aunque se conserve el objeto.'),
  desarrollo(2,32,'¿Cómo define Freud la pulsión en el primer ensayo y qué permite distinguir las pulsiones parciales?','Relacioná la excitación de una fuente corporal con su representación psíquica. Diferenciá la fuente de la meta.')
 ],
 c08:[
  desarrollo(1,12,'¿Cómo ubicarías esfuerzo, fuente, objeto y meta en una misma actividad?','Definí los cuatro términos y ensayá una variación del objeto que conserve la meta.'),
  desarrollo(1,9,'¿Por qué retirar el brazo puede resolver un estímulo externo y la huida resulta ineficaz ante una pulsión?','Relacioná la procedencia interna, la fuerza constante y la exigencia de trabajo.'),
  desarrollo(2,9,'¿Qué tres caracteres de una manifestación sexual infantil permite observar el chupeteo?','Diferenciá el apuntalamiento en una función vital, el autoerotismo y la zona erógena.'),
  desarrollo(2,23,'¿Qué organiza las satisfacciones parciales en las organizaciones oral y sádico-anal?','Contrastá la incorporación con la oposición entre actividad y pasividad. Evitá limitar la comparación a las edades.')
 ],
 c09:[
  desarrollo(1,5,'¿Qué agrega Freud en 1923 a la descripción de la sexualidad infantil de los Tres ensayos?','Distinguí la importancia de los genitales en la infancia del tipo de organización que Freud atribuye a la adultez.'),
  desarrollo(1,6,'¿Qué interpretaciones sucesivas de la diferencia corporal reconstruye Freud?','Compará la expectativa de crecimiento con la hipótesis de pérdida. Ubicá la premisa que ambas conservan.'),
  desarrollo(2,7,'¿Qué conflicto plantea Freud para el niño en el sepultamiento del Edipo y qué queda de las investiduras abandonadas?','Explicá la tensión entre interés narcisista e investiduras de objeto. Relacioná la identificación con la formación del superyó.'),
  desarrollo(2,9,'¿Cómo distingue el texto de 1924 una castración temida de una pérdida supuesta como ya ocurrida?','Compará los dos recorridos que propone Freud e indicá qué aspectos reconoce como insuficientemente conocidos.'),
  desarrollo(3,11,'En el dibujo de la jirafa, ¿qué hace el padre y qué modifica Hans?','Reconstruí la secuencia y separá la corrección del trazo de la interpretación de la teoría infantil.')
 ],
 c10:[
  desarrollo(3,5,'¿Qué diferencia encuentra Freud entre recordar y actuar una posición frente a la autoridad?','Reconstruí el ejemplo del desafío al médico. Diferenciá lo observable en sesión de la historia que se intenta reconstruir.'),
  desarrollo(3,9,'¿Cómo puede la transferencia transformar la repetición en una ocasión para recordar?','Ubicá el campo en que se despliega la repetición y explicá por qué señalar la resistencia no agota el trabajo de reelaboración.'),
  desarrollo(2,4,'¿Cómo relaciona Freud el clisé de la vida amorosa con las disposiciones y los influjos infantiles?','Indicá qué se repite en vínculos nuevos y por qué el médico puede entrar en una de esas series.'),
  desarrollo(2,9,'¿Por qué la distinción entre transferencia positiva y negativa no basta para explicar la resistencia?','Distinguí hostilidad, sentimientos tiernos conscientes y prolongaciones eróticas reprimidas. Ubicá qué sostiene el trabajo.'),
  desarrollo(1,10,'¿Por qué el cambio técnico descrito en la introducción de Dora modifica la escritura del historial?','Contrastá ordenar el trabajo síntoma por síntoma con seguir el material de cada sesión. Explicá por qué los resultados quedan fragmentados.')
 ],
 c13:[
  desarrollo(1,9,'¿Qué tarea atribuye Freud a los sueños que devuelven al sujeto a la situación traumática?','Relacioná la sorpresa, la falta de preparación y el intento posterior de desarrollar angustia.'),
  desarrollo(1,7,'¿Qué explica el modelo de la protección antiestímulo cuando Freud define el trauma?','Distinguí el volumen de excitación que irrumpe de la capacidad del aparato para ligarlo.'),
  desarrollo(1,13,'¿Por qué ligar la excitación puede tener prioridad sobre el principio de placer?','Diferenciá la tarea previa de ligazón de la regulación posterior por el placer. Evitá dar por abolido el principio.'),
  desarrollo(2,6,'¿Qué dificultad plantea para la teoría del conflicto una resistencia inconsciente del yo?','Explicá por qué lo reprimido no abarca todo lo inconsciente y diferenciá instancia de cualidad psíquica.')
 ],
 c15:[
  desarrollo(2,4,'¿Por qué resulta difícil sostener la felicidad que exige el programa del principio de placer?','Compará la satisfacción intensa y el alivio del sufrimiento. Distinguí las tres fuentes de padecimiento.'),
  desarrollo(1,6,'¿Qué aproxima el ceremonial obsesivo a las prácticas religiosas y qué los distingue?','Compará la angustia ante la omisión, la precisión de las reglas y el carácter privado o compartido de los actos.'),
  desarrollo(3,2,'¿Qué relación establece Lacan entre la dependencia motriz y la unidad de la imagen especular?','Diferenciá el reconocimiento del reflejo de la identificación y explicá qué función cumple la anticipación.'),
  desarrollo(4,2,'¿Qué relación propone Segal entre la fantasía inconsciente y la realidad externa?','En las páginas impresas 20 y 21, distinguí la conducta observada de la fantasía que Segal plantea. Explicá la influencia en ambos sentidos.')
 ]
};
