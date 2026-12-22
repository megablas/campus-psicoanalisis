'use strict';
function archivoRepaso(){
  const partes=[];
  repasoBreve[lesson.id].forEach(([q,opts,key,why],i)=>{
    const answer=state.breves[i];
    partes.push('Eje '+(i+1)+' · '+q,'Mi elección: '+(opts[answer]||'Sin responder'));
    if(answer!=null)partes.push((answer===key?'Correcta':'Para revisar')+' · '+why);
  });
  repasoEscrito[lesson.id].forEach(({pregunta},i)=>partes.push((i+1)+'. '+pregunta,state.escritas[i]||'Sin responder'));
  const anteriores=legado();
  if(anteriores.length)partes.push('Versión anterior',...anteriores.flat());
  return partes;
}
function legado(){
  const filas=[];
  const [enunciado,opciones]=practice[lesson.id];
  if(opciones[state.choice])filas.push([enunciado,opciones[state.choice]]);
  questions.forEach((q,i)=>{if(state.answers[i]?.trim())filas.push([q,state.answers[i]])});
  return filas;
}
function quiz(){
  const breves=repasoBreve[lesson.id], escritas=repasoEscrito[lesson.id];
  const anteriores=legado();
  const nbreves=()=>breves.filter((_,i)=>Number.isInteger(state.breves[i])).length;
  const nescritas=()=>escritas.filter((_,i)=>state.escritas[i]?.trim()).length;
  let actual=breves.findIndex((_,i)=>state.breves[i]==null);
  if(actual<0)actual=0;
  function fuente(i,pagina,archivo=0){
    const doc=pdfs[i][archivo];
    const nombre=pdfs[i].length>1?doc.label:reference(i);
    return `<a class="rFuente" target="_blank" rel="noopener" href="${doc.href}#page=${pagina}">${icon('book')}<span>${nombre} <strong>PDF · pág. ${pagina} ↗</strong></span></a>`;
  }
  content.innerHTML=`
    <div class="rHead rInicio"><div class="tag">Repaso sin nota · Clase ${number}</div><a href="#preguntas">Ir al desarrollo ↓</a></div>
    <div class="rHead"><h2>Lectura rápida</h2><div id="rTabs" role="group" aria-label="Preguntas por eje">
      ${breves.map((_,i)=>`<button aria-label="Eje ${i+1}">0${i+1}</button>`).join('')}
    </div></div>
    <div id="rActual"></div>
    <div class="rHead" id="preguntas"><h2>Preguntas de desarrollo</h2><small id="rCuenta"></small></div>
    <p class="rTip">Escribí con tus palabras y compará tu respuesta con los criterios del texto. El desarrollo queda para tu revisión.</p>
    <div class="rArchivar"><button class="light" id="rDescargar">${icon('download')} Descargar apuntes</button><small>Las respuestas se guardan en este navegador. No se envían a Moodle.</small></div>
    <div id="rLista">${escritas.map((q,i)=>`<details>
      <summary><span class="num">${String(i+1).padStart(2,'0')}</span><span>${q.pregunta}<small></small></span>${icon('chevronDown')}</summary>
      <div class="body">
        ${fuente(q.eje-1,q.pagina,q.archivo)}
        <textarea data-question="${i}" aria-label="Respuesta a la pregunta ${i+1}. ${q.pregunta}" placeholder="Desarrollá tu respuesta y justificá con un pasaje…"></textarea>
        <small class="rEstado" role="status"></small>
        <details class="rCriterio"><summary>¿Qué debería incluir mi respuesta? ${icon('chevronDown')}</summary><p>${q.criterio}</p></details>
        <div class="actions"><a class="light" href="#eje-${q.eje}">Releer eje 0${q.eje}</a>${i+1<escritas.length?`<button class="primary" data-siguiente="${i+1}">Siguiente pregunta ${icon('arrowRight')}</button>`:link('cierre','Ir al cierre')}</div>
      </div></details>`).join('')}</div>
    ${anteriores.length?'<details id="rPrevio"><summary>Respuestas de la versión anterior '+icon('chevronDown')+'</summary></details>':''}
    ${link('cierre','Ir al cierre')}`;
  anteriores.forEach(([q,a])=>{
    const titulo=document.createElement('h4'),p=document.createElement('p');
    titulo.textContent=q;p.textContent=a;
    $('#rPrevio').append(titulo,p);
  });
  side.innerHTML=box('Tu progreso','<span id="rResumen"></span>',`
    <progress id="rProgreso" max="${breves.length+escritas.length}" aria-label="Preguntas respondidas"></progress>
    <p id="rDetalle"></p>
    <button id="rPendiente" class="primary"></button>
    <button id="rExport">${icon('download')} Descargar apuntes</button>`)+
    '<p class="rLocal">Tus respuestas quedan en este navegador y en esta dirección. Descargalas antes de borrar los datos del sitio o cambiar de equipo. La cátedra no las recibe.</p>'+link('guia','Releer la guía','light');
  $('#rDescargar').onclick=$('#rExport').onclick=()=>$('#download').click();
  const filas=[...content.querySelectorAll('#rLista>details')];
  const tabs=[...content.querySelectorAll('#rTabs button')];
  function progreso(){
    const b=nbreves(),e=nescritas(),n=b+e;
    $('#rResumen').textContent=n+' de '+(breves.length+escritas.length)+' respondidas';
    $('#rCuenta').textContent=e+' de '+escritas.length+' con texto';
    $('#rProgreso').value=n;
    const bien=breves.filter((q,i)=>state.breves[i]===q[2]).length;
    $('#rDetalle').textContent='Lectura rápida · '+(b?bien+' de '+b+' correctas':'Sin empezar')+'. Desarrollo · '+e+' de '+escritas.length+' con texto.';
    $('#rPendiente').textContent=b<breves.length?'Ir al eje pendiente':e<escritas.length?'Seguir escribiendo':'Revisar respuestas';
    filas.forEach((d,i)=>d.querySelector('summary small').textContent='Eje 0'+escritas[i].eje+(state.escritas[i]?.trim()?' · Con respuesta':''));
    tabs.forEach((t,i)=>{
      t.setAttribute('aria-pressed',String(i===actual));
      t.classList.toggle('contestada',state.breves[i]!=null);
    });
  }
  function editar(i){
    filas[i].open=true;
    filas[i].querySelector('textarea').focus({preventScroll:true});
    filas[i].scrollIntoView({block:'start'});
  }
  function mostrar(i,enfocar=false){
    actual=i;
    const [titulo,opciones,correcta,motivo]=breves[i];
    $('#rActual').innerHTML=`<div class="tag">Eje 0${i+1} · ${axisTitle(i)}</div>
      <h3 tabindex="-1">${titulo}</h3>
      <div class="choices">${opciones.map((s,j)=>`<button class="choice"><b>${'ABC'[j]}</b>${s}</button>`).join('')}</div>
      <div id="feedback" aria-live="polite"></div>
      ${fuente(i,guiasDeLectura[lesson.id][i].pagina)}
      <div class="rHead"><small class="rEstado" role="status"></small><button class="light" id="rNext">${i+1<breves.length?'Siguiente eje':'Ir al desarrollo'} ${icon('arrowRight')}</button></div>`;
    const botones=[...content.querySelectorAll('.choice')];
    function pintar(){
      const j=state.breves[i];
      botones.forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)));
      $('#feedback').innerHTML=j==null?'':`<div class="${j===correcta?'success':'again'}"><strong>${j===correcta?'Correcto':'Revisá tu elección'}</strong><p>${motivo}</p><button id="retry">Volver a intentar</button></div>`;
      if(j!=null)$('#retry').onclick=()=>{elegir(null);botones[0].focus()};
      progreso();
    }
    function elegir(j){
      state.breves[i]=j;
      guardar($('#rActual .rEstado'));
      pintar();
    }
    botones.forEach((b,j)=>b.onclick=()=>elegir(j));
    $('#rNext').onclick=()=>i+1<breves.length?mostrar(i+1,true):editar(Math.max(0,escritas.findIndex((_,j)=>!state.escritas[j]?.trim())));
    pintar();
    if(enfocar){$('#rActual h3').focus({preventScroll:true});$('#rTabs').scrollIntoView({block:'start'})}
  }
  function guardar(el){
    const ok=save();
    el.textContent=ok?'Guardado en este navegador.':'No se guardó. Descargá tus apuntes antes de salir.';
    el.classList.toggle('fallo',!ok);
  }
  tabs.forEach((t,i)=>t.onclick=()=>mostrar(i));
  $('#rPendiente').onclick=()=>{
    const i=breves.findIndex((_,j)=>state.breves[j]==null);
    if(i>=0)mostrar(i,true);
    else editar(Math.max(0,escritas.findIndex((_,j)=>!state.escritas[j]?.trim())));
  };
  filas.forEach((d,i)=>{
    const el=d.querySelector('textarea');
    el.value=state.escritas[i]||'';
    el.oninput=()=>{state.escritas[i]=el.value;guardar(d.querySelector('.rEstado'));progreso()};
    const next=d.querySelector('[data-siguiente]');
    if(next)next.onclick=()=>editar(i+1);
  });
  mostrar(actual);
}
