'use strict';
const cases = [
  {
    id:'mano', name:'Dar una mano', topic:'Cuerpo y palabra', lesson:'03',
    author:'V. Buchanan · 2007', source:'El cuerpo extraño. Entre la neurología y el psicoanálisis',
    url:'https://www.aacademica.org/veronica.buchanan/26.pdf',
    prompt:'¿Qué detalle te hizo pensar en una conexión entre el relato y el síntoma? Anotá también qué falta saber.',
    scenes:[
      ['Primera entrevista','Una mano en el relato',
       'En una interconsulta, A. cuenta que tiene dificultades para mover y sentir el brazo, la mano y la pierna del lado izquierdo. El equipo de Neurología había señalado que los hallazgos vasculares no explicaban todo el cuadro.',
       '«Yo le daba una mano en todo lo que podía».',
       'Así describe la paciente su trabajo. Cuando habla de una hermana que quiere ayudarla, vuelve a usar la misma expresión. Esta vez, A. preferiría que su hermana no lo hiciera.',
       '¿Qué cambia entre ofrecer ayuda y recibirla?',
       'Separá tres elementos antes de interpretar. ¿Cómo describe A. su cuerpo? ¿Qué palabras repite? ¿Qué relación entre ambos estás proponiendo vos?'],
      ['Segunda entrevista','¿A quién se lo contamos?',
       'A. pide conversar en privado. Entrega la tarjeta de su empleadora, que también es psicóloga, y propone que la llamen. Cree que puede ayudar al equipo.',
       '', 'La profesional explica la confidencialidad de las entrevistas y explora qué querría comunicarle. Al final, A. pide que no la llamen y anticipa que quiere contar algo más.',
       '¿Cómo cambia el pedido de A. después de esa intervención?',
       'Volvé a la primera entrevista. ¿Quién ofrece ayuda ahora? ¿En qué momento A. empieza a decidir qué compartir con cada persona?'],
      ['Despedida','Lo que quedó sin decir',
       'Cuando el equipo vuelve a la sala, la empleadora está presente. A. les hace señas a las profesionales y se despide discretamente. Lo que iba a contar queda pendiente.',
       '', 'Buchanan propone una lectura en términos de conversión. En Estudios sobre la histeria, Freud sigue las asociaciones de Elisabeth von R. para explorar distintas escenas vinculadas al dolor. Acá tenemos una expresión recurrente y un relato interrumpido.',
       '¿Qué parte de tu primera hipótesis conservarías? ¿Cuál dejarías abierta?',
       'La repetición de una expresión permite formular preguntas. Por sí sola no establece el mecanismo del síntoma. Tampoco corresponde completar lo que A. no llegó a contar.']
    ]
  },
  {
    id:'piernas', name:'El dolor de piernas', topic:'Identificación y repetición', lesson:'10',
    author:'B. Almira y equipo · 2011 · Caso P, pp. 35–36', source:'Versiones de la resistencia en instituciones públicas',
    url:'https://www.aacademica.org/veronica.buchanan/23.pdf',
    prompt:'Distinguí una asociación de P. de una interpretación del equipo. ¿Qué dato te haría revisar tu lectura?',
    scenes:[
      ['Consulta','Una sensación difícil de nombrar',
       'P. llega al servicio de adultos de San Isidro después de una crisis de pánico. Necesita compañía para desplazarse y le cuesta explicar cómo se siente.',
       '«Como estar desdoblado, dividido».','Más adelante, cuando los episodios de pánico ya cedieron, habla de un dolor en las piernas.',
       '¿Qué le preguntarías a P. sobre ese dolor sin sugerirle una causa?',
       'Probá formular una pregunta con una palabra de P. Revisá si tu pregunta ya contiene la respuesta que esperás escuchar.'],
      ['Asociación','El recuerdo del padre',
       'P. relaciona el dolor con la sensación de estar detenido, paralizado. En ese momento introduce un recuerdo de la muerte de su padre.',
       '«Igual que papá cuando murió».','Al describir sus propios esfuerzos, P. recurre a la imagen de empujar una piedra cuesta arriba y soltarla justo antes de alcanzar la cima.',
       '¿Qué vínculo establece P. y dónde empieza tu interpretación?',
       'La comparación con el padre surge de P. La hipótesis de una identificación es una elaboración clínica del equipo. Buscá qué detalles permiten discutirla.'],
      ['Transferencia','Una pausa en el tratamiento',
       'P. considera interrumpir el tratamiento y lo relaciona con lo que siente por su analista. Los autores vuelven a la imagen de la piedra para leer ese momento como una repetición.',
       '', 'En Recordar, repetir y reelaborar (1914), Freud estudia cómo algo de la historia del paciente puede actualizarse en el vínculo analítico.',
       '¿Qué ganamos al leer la interrupción como repetición? ¿Qué otra explicación explorarías?',
       'El servicio atiende en un marco institucional. Antes de concluir, revisá qué cuenta P. sobre la gratuidad y sus tratamientos anteriores.']
    ]
  },
  {
    id:'suenos', name:'Dos sueños', topic:'Relato y asociaciones', lesson:'04',
    author:'G. Linari · 2018 · Apartado 2', source:'Sueño de juventud: enamorado del inconsciente',
    url:'https://www.aacademica.org/000-122/462.pdf#page=3',
    prompt:'Separá lo soñado, lo recordado en sesión y las conexiones que proponés al leer ambos relatos.',
    scenes:[
      ['Primer sueño','Un sueño que se repetía',
       'R. recuerda que años atrás soñaba con su propia muerte. En el sueño permanecía quieto. Al despertar, gritaba de miedo.',
       '', 'Dice que el sueño dejó de repetirse cuando empezó una relación de pareja. Al hablar de esa persona, que después falleció, recuerda especialmente sus abrazos.',
       '¿Qué pertenece al sueño y qué surge al contarlo?',
       'El relato de la quietud pertenece al sueño. Los abrazos aparecen en el recuerdo de la relación. Conservá esa diferencia para leer la intervención.'],
      ['Intervención','Una pregunta breve',
       'El analista retoma dos palabras del relato de R.',
       '«¿Sus abrazos?»','R. cuenta que solía soltarse porque los abrazos le resultaban incómodos. Ante otra pregunta, recuerda escenas familiares de su infancia en las que debía quedarse quieto y en silencio.',
       '¿Qué recorrido hizo R. desde el sueño hasta este recuerdo?',
       'Volvé a la quietud del primer sueño. La semejanza permite abrir una línea de indagación. ¿Qué más necesitarías escuchar para sostenerla?'],
      ['Segundo sueño','La vuelta a casa',
       'Semanas después, R. relata que su expareja lo lleva a la casa paterna. En el sueño hay calma. Al despertar siente un vacío.',
       '', 'En el capítulo II de La interpretación de los sueños, Freud propone trabajar con las asociaciones que despiertan los elementos del relato. En esta viñeta podemos seguir cómo una pregunta abre una cadena de recuerdos.',
       '¿Por qué detalle del segundo sueño empezarías? ¿Qué evitarías dar por supuesto?',
       'La casa, la compañía y el contraste entre la calma y el vacío ofrecen puntos de partida. El texto no conserva las asociaciones de R. a cada uno de ellos.']
    ]
  }
];
const $ = s => document.querySelector(s);
const icon = k => ICONS.svg(k,18);
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#global').classList.toggle('show'));
const drafts = new Map();
const steps = new Map();
const notes = $('#notes');
let current;
notes.oninput=()=>{
  drafts.set(current.id,notes.value);
  $('#export').disabled=!notes.value.trim();
};
$('#export').onclick=()=>{
  const link=document.createElement('a');
  link.download='UFLO-'+current.id+'.txt';
  link.href=URL.createObjectURL(new Blob([current.name,'\n',current.author,'\n',current.url,'\n\n',notes.value],{type:'text/plain;charset=utf-8'}));
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
function render(){
  const [id,step]=location.hash.slice(1).split('/');
  current=cases.find(c=>c.id===id)||cases[0];
  const index=cases.indexOf(current);
  const pos=['1','2','3'].includes(step)?Number(step)-1:0;
  steps.set(current.id,pos+1);
  const [label,title,body,quote,extra,question,guide]=current.scenes[pos];
  $('#cases').innerHTML=cases.map((c,i)=>`<a href="#${c.id}/${steps.get(c.id)||1}" ${c===current?'aria-current="page"':''}><b>0${i+1}</b><span>${c.name}<small>${c.topic}</small></span></a>`).join('');
  const next=cases[index+1];
  const forward=pos<2?['#'+current.id+'/'+(pos+2),'Siguiente escena']:next?['#'+next.id+'/1','Siguiente caso']:['/units/clase-04.html','Ir a clase 04'];
  $('#scene').innerHTML=`
    <div class="stage"><span class="track" aria-hidden="true">${current.scenes.map((_,i)=>'<i class="'+(i<=pos?'filled':'')+'"></i>').join('')}</span><span class="tag">${pos+1} de 3 · ${label}</span></div>
    <h2>${title}</h2>
    ${current.id==='suenos'&&pos===0?'<small>Incluye duelo y referencias a violencia familiar. <a href="#mano/1">Elegir otro caso →</a></small>':''}
    <p>${body}</p>${quote?'<blockquote>'+quote+'</blockquote>':''}<p>${extra}</p>
    <p class="question">${question}</p>
    <button id="write">Anotar mi hipótesis ↓</button>
    <details><summary>Ver orientación de lectura ${icon('chevronDown')}</summary><p>${guide}</p></details>
    <div class="actions">${pos?'<a href="#'+current.id+'/'+pos+'">'+icon('arrowLeft')+'Anterior</a>':''}<a class="primary" href="${forward[0]}">${forward[1]}${icon('arrowRight')}</a></div>`;
  $('#prompt').textContent=current.prompt;
  $('#write').onclick=()=>{notes.focus();notes.scrollIntoView({block:'center'})};
  notes.value=drafts.get(current.id)||'';
  $('#export').disabled=!notes.value.trim();
  $('#source').innerHTML=`<span class="tag">Fuente · Relato resumido</span><span>${current.author}</span><a href="${current.url}" target="_blank" rel="noopener">${current.source} ↗</a><a href="/units/clase-${current.lesson}.html">Repasar clase ${current.lesson} ${icon('arrowRight')}</a>`;
}
window.addEventListener('hashchange',()=>{
  render();
  $('#scene').focus({preventScroll:true});
  $('#cases').scrollIntoView({block:'start'});
});
render();
