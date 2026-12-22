// Actividades de elaboración para UFLO. Procedencia docente en NOVEDADES_DESDE_FORMACION.md.
const talleres = {
  c01: {
    titulo: '¿Dónde termina un brazo?',
    escena: 'Freud compara dos maneras de delimitar una parálisis. Una sigue la distribución de los nervios. La otra abarca lo que una persona llama «el brazo» en la vida cotidiana, como si se pudiera dibujar su contorno con una manga.',
    pregunta: '¿Qué tendría que explicar una teoría de la histeria si el límite del síntoma coincide con la idea cotidiana de una parte del cuerpo?',
    pista: 'Probá dibujar los dos límites. ¿Qué conocimiento necesitás para trazar cada uno?',
    lectura: 'Freud se pregunta qué ocurre con la representación del brazo y con sus conexiones con otras ideas. La comparación cambia el problema que investiga. Sigue en pie la pregunta por qué esa parte del cuerpo quedó afectada en esa persona.',
    limite: 'Es una discusión histórica. El dibujo del síntoma por sí solo no permite establecer un diagnóstico ni inferir simulación.',
    texto: 'Estudio comparativo de las parálisis motrices orgánicas e histéricas (1893)', ref: 'AE I, p. 206', puente:'03', vinculo:'¿Qué agrega la defensa?'
  },
  c03: {
    titulo: 'De la resistencia a la defensa',
    escena: 'En 1895, Freud observa una dificultad en su propio método. Cuando intenta reconstruir ciertos recuerdos, el trabajo asociativo tropieza. A partir de ese obstáculo actual formula una conjetura sobre la formación del síntoma.',
    pregunta: 'Completá las dos frases. «En la entrevista Freud observa…» y «Para explicar lo ocurrido antes, supone…».',
    pista: '¿En qué momento ubicarías la resistencia? ¿En cuál situarías la defensa?',
    lectura: 'En la entrevista encuentra una resistencia a que cierto material se vuelva accesible. Freud supone que la fuerza que ahora obstaculiza el recuerdo pudo intervenir antes en la defensa frente a una representación incompatible. Reconstruye ese primer momento a partir del segundo.',
    limite: 'La hipótesis de una fuerza común requiere argumentación. Un olvido aislado deja abiertas muchas explicaciones.',
    texto: 'Sobre la psicoterapia de la histeria (1895)', ref:'AE II, pp. 275–276', puente:'10', vinculo:'Cuando el obstáculo aparece en el vínculo'
  },
  c04: {
    titulo: '¿Cuántos caminos llegan a una palabra?',
    escena: 'Freud sueña que escribió una monografía sobre una planta. Entre sus asociaciones aparecen un libro sobre el ciclamen que vio en una vidriera, las flores preferidas de su mujer y el apellido de un colega, Gärtner, que en alemán significa jardinero.',
    pregunta: 'Dibujá dos recorridos que lleguen a «botánica». ¿Por qué sería insuficiente quedarse solo con el libro de la vidriera?',
    pista: 'Distinguí una conexión por el tema de otra por el significado de un apellido.',
    lectura: 'El libro ofrece un punto de partida reciente. Las flores enlazan ese detalle con un vínculo afectivo. El apellido abre otra serie por una vía verbal. Varias cadenas de pensamientos confluyen en un elemento del relato. Esa convergencia permite estudiar la condensación.',
    limite: 'La cantidad de palabras del sueño no mide la condensación. Para mostrarla hay que reconstruir conexiones.',
    texto:'La interpretación de los sueños, capítulo VI, apartado A', ref:'AE IV, pp. 186–189 y 287–290', puente:'05', vinculo:'Los nombres que vienen en lugar de Signorelli'
  },
  c05: {
    titulo:'Lo que se recuerda al olvidar',
    escena:'En un viaje en coche, Freud quiere nombrar al pintor de los frescos de Orvieto. El nombre buscado, Signorelli, se le escapa. Se le imponen Botticelli y Boltraffio, aunque sabe que ambos son incorrectos.',
    pregunta:'¿Qué parte del nombre buscado sobrevive en un sustituto? ¿Qué comparten los dos nombres que aparecen?',
    pista:'Separá los finales de las palabras. Después mirá cómo empiezan los sustitutos.',
    lectura:'Botticelli conserva la terminación «elli». Ambos sustitutos empiezan con «Bo», que Freud vincula con Bosnia, un tema de la conversación anterior. La semejanza sonora da una pista para reconstruir el recorrido. Freud también investiga qué tema decidió dejar de lado al conversar.',
    limite:'Una coincidencia entre sílabas no basta para explicar el olvido. Queda por reconstruir el nexo entre los temas de la conversación y lo que Freud evitó contar.',
    texto:'Psicopatología de la vida cotidiana, capítulo I', ref:'AE VI, pp. 9–14', puente:'04', vinculo:'Dos vías de asociación en un sueño'
  },
  c07: {
    titulo:'Después de alimentarse, ¿qué se repite?',
    escena:'En Tres ensayos, Freud toma el chupeteo como modelo. Al alimentarse, el bebé obtiene leche y experimenta placer en la zona de los labios. La actividad de succión puede continuar con el propio pulgar aun cuando ya terminó de alimentarse.',
    pregunta:'Compará los dos momentos. ¿Qué actividad se conserva? ¿Qué satisfacción puede buscarse ahora por separado?',
    pista:'Separá lo que ocurre con el hambre de lo que ocurre en los labios.',
    lectura:'El placer de la zona oral aparece inicialmente apoyado en la alimentación. El chupeteo muestra cómo puede buscarse de manera independiente. Al servirse de una parte del propio cuerpo, el ejemplo también permite introducir el autoerotismo.',
    limite:'Apuntalamiento y autoerotismo responden a preguntas distintas. Una se refiere al origen de la satisfacción y la otra al modo de obtenerla.',
    texto:'Tres ensayos de teoría sexual, segundo ensayo', ref:'Apartado 2 · El chupeteo', puente:'08', vinculo:'Volver al pulgar con los cuatro términos de la pulsión'
  },
  c08: {
    titulo:'¿El pulgar es la meta?',
    escena:'Volvé al chupeteo. Freud distingue cuatro aspectos de la pulsión. Para ponerlos a prueba, pensá qué podría cambiar si la succión pasara del pulgar a otra parte de la mano.',
    pregunta:'Ubicá el esfuerzo, la fuente, el objeto y la meta. ¿Cuál de los cuatro términos cambia con más claridad?',
    pista:'Probá con cuatro preguntas. ¿Qué exige trabajo? ¿Dónde se origina la excitación? ¿De qué se sirve la actividad? ¿Qué satisfacción procura?',
    lectura:'El esfuerzo es la exigencia de trabajo. La fuente es el proceso de excitación en la zona oral. El pulgar funciona como objeto. La meta es alcanzar la satisfacción mediante la succión. Al variar la parte de la mano cambia el objeto, aunque la modalidad de satisfacción puede mantenerse.',
    limite:'Que el objeto sea variable deja abierta otra pregunta clínica. ¿Cómo llega un objeto particular a quedar fijado a esa satisfacción?',
    texto:'Pulsiones y destinos de pulsión (1915)', ref:'AE XIV, pp. 117–118', puente:'07', vinculo:'El placer oral y la alimentación'
  },
  c09: {
    titulo:'¿Qué hace Hans con lo que ve?',
    escena:'En el historial que Freud publica en 1909, Hans pregunta si distintos seres tienen lo que él llama su «hace-pipí». Al observar a su hermana pequeña, explica la diferencia suponiendo que el órgano crecerá más adelante.',
    pregunta:'Separá la observación de Hans de la explicación que propone. ¿Qué idea consigue conservar al decir que crecerá?',
    pista:'¿Qué tendría que abandonar Hans si aceptara que la diferencia va a persistir?',
    lectura:'La expectativa de crecimiento permite sostener la idea de que todos poseen el mismo atributo. Freud vuelve sobre la lógica de esta premisa en su elaboración de la organización genital infantil. La diferencia observada adquiere sentido dentro de una teoría que el niño ya sostenía.',
    limite:'Distinguí las palabras del niño, el relato del padre y la elaboración posterior de Freud. Una teoría infantil reconstruida en este historial no autoriza a generalizarla a todas las infancias.',
    texto:'Análisis de la fobia de un niño de cinco años (1909)', ref:'Apartado I · Introducción. Comparar con La organización genital infantil (1923).', puente:'07', vinculo:'Cómo se construye una teoría sobre la sexualidad infantil'
  },
  c10: {
    titulo:'Un deseo que cambia de destinatario',
    escena:'En un ejemplo de 1895, una paciente se inquieta ante la idea de que el médico la bese. El trabajo posterior permite recuperar un deseo de ser besada que había surgido tiempo atrás en relación con otra persona.',
    pregunta:'¿Qué se conserva y qué cambia cuando el deseo aparece en la relación con el médico?',
    pista:'Ordená la escena en dos tiempos. ¿Qué recuerda la paciente al principio y qué se reconstruye después?',
    lectura:'Primero aparece el deseo ligado a la persona presente, sin el recuerdo de la situación anterior. Freud llama falso enlace a esa conexión. El malestar que interrumpía el trabajo ofrece una vía para reconstruir la historia del deseo.',
    limite:'El ejemplo pertenece a Estudios sobre la histeria. Conviene distinguirlo del historial de Dora y de la formulación posterior de la repetición en transferencia.',
    texto:'Sobre la psicoterapia de la histeria (1895)', ref:'AE II, pp. 305–307', puente:'03', vinculo:'El obstáculo como punto de partida'
  },
  c13: {
    titulo:'Si lo divertido es que vuelva, ¿por qué tirarlo?',
    escena:'Freud observa que un niño arroja un carretel hasta perderlo de vista y tira del hilo para recuperarlo. La reaparición le produce una alegría visible. Sin embargo, el niño repite con mucha frecuencia el primer movimiento por separado.',
    pregunta:'Si explicáramos todo el juego por el placer del reencuentro, ¿qué observación quedaría sin explicar?',
    pista:'Compará el juego completo con las veces en que el niño se limita a hacer desaparecer objetos.',
    lectura:'El primer acto también se repite solo. Freud explora si el niño consigue una satisfacción al tomar un papel activo frente a una separación que había vivido pasivamente. Esa posibilidad obliga a examinar con cuidado qué placer podría estar en juego.',
    limite:'El carretel plantea un problema para la teoría. Por sí solo no demuestra la existencia de una pulsión de muerte.',
    texto:'Más allá del principio de placer (1920)', ref:'AE XVIII, pp. 14–16', puente:'15', vinculo:'Otra paradoja de la renuncia'
  },
  c15: {
    titulo:'¿Por qué la renuncia puede aumentar la culpa?',
    escena:'En El malestar en la cultura, Freud distingue el temor a perder el amor de una autoridad exterior y el temor al superyó. Imaginá que una persona renuncia a una acción hostil, pero conserva el deseo de realizarla.',
    pregunta:'¿Qué resuelve la renuncia ante una autoridad que solo conoce los actos? ¿Qué dificultad persiste ante el superyó?',
    pista:'Compará lo que la persona puede ocultar a otra con lo que ocurre con su propia intención.',
    lectura:'La renuncia puede evitar una sanción externa. Ante el superyó también cuenta el deseo. Freud agrega otra vuelta al problema cuando plantea que la agresividad inhibida puede dirigirse hacia el yo y alimentar la severidad del superyó.',
    limite:'En Psicología de las masas (AE XVIII, pp. 89–93), Freud describe cómo puede desbandarse un ejército al perder al jefe. Compará las escenas. ¿Qué vínculo entre los soldados se debilita cuando cae la autoridad común? ¿Qué exigencia puede persistir en una persona aun sin vigilancia externa?',
    texto:'El malestar en la cultura (1930)', ref:'Capítulo VII · Autoridad, renuncia y culpa', puente:'13', vinculo:'El yo ante las exigencias del superyó'
  }
};
