'use strict';
const $ = selector => document.querySelector(selector);
const icon = (key, size = 18) => ICONS.svg(key, size);
const sections = {guia:'<span>Guía<span class="extendida"> de lectura</span></span>',bibliografia:'Bibliografía',taller:'Taller',repaso:'Repaso',cierre:'Cierre'};
const titles = ['La interpretación de los sueños','Sobre el sueño','La interpretación de los sueños'];
const chapters = ['Capítulo II · 1900','Ensayo · 1901','Capítulo VII · 1900'];
const prompts = [
  'En el caso de R. publicado por Linari, ¿qué cambia cuando el analista retoma la palabra «abrazos»?',
  '¿Qué cambia entre el sueño que se recuerda y los pensamientos que se reconstruyen al analizarlo?',
  '¿Por qué una imagen puede experimentarse como percepción durante el sueño?'
];
const lessons=CAMPUS_DATA.PROGRAMA.filter(c=>c.tipo==='clase');
const lesson=lessons.find(c=>'/'+c.href===location.pathname) || CAMPUS_DATA.programaPorId('c04');
const next=lessons[lessons.indexOf(lesson)+1];
const unit=CAMPUS_DATA.unidadPorNumero(lesson.unidad);
const number=lesson.id.slice(1);
const actividad=talleres[lesson.id];
const dreams=lesson.id==='c04';
const storeKey='uflo-vista-'+lesson.id;
const dateLabel=c=>c.fecha.dia+' de '+['enero','febrero','marzo','abril','mayo','junio'][c.fecha.mes-1]+' · '+c.modalidad;
$('#back').href='/'+unit.href;
$('#back').innerHTML=icon('arrowLeft')+' Unidad 0'+unit.numero+'<span> · '+unit.titulo+'</span>';
$('#number').textContent='Clase '+number;
$('.date').innerHTML=icon('calendar')+dateLabel(lesson);
document.title='Clase '+number+' · '+lesson.titulo+' | UFLO';
$('h1').textContent=lesson.titulo;
if(dreams)$('h1').innerHTML='Interpretación de los <em>sueños</em>';
$('label[for=memo]').textContent='Clase '+number+' · '+lesson.titulo;
try{localStorage.setItem('uflo-ultima',lesson.id)}catch{}

const read = key => {try {return JSON.parse(localStorage.getItem(key)) || {}} catch {return {}}};
const state = {axis:0,answers:{},breves:{},escritas:{},...read(storeKey)};
let timer;
function notify(msg){
  $('#notice').textContent=msg;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#notice').textContent='',2500);
}
function save(){
  try {localStorage.setItem(storeKey, JSON.stringify(state));return true}
  catch {notify('No se pudo guardar en este navegador.');return false}
}
function progress(){
  const done=!!read('psico-campus-progress')[lesson.id];
  $('#done').setAttribute('aria-pressed',String(done));
  $('#done').innerHTML=icon('check',16)+(done?'Leída · Desmarcar':'Marcar como leída');
  const finish=$('#finish');
  if(finish){
    finish.innerHTML=icon('check',16)+(done?'Clase completada':'Completar clase');
    finish.disabled=done;
  }
}
$('#done').onclick=()=>{
  const data=read('psico-campus-progress');
  data[lesson.id]=!data[lesson.id];
  try {localStorage.setItem('psico-campus-progress',JSON.stringify(data))}
  catch {return notify('No se pudo guardar el progreso.')}
  progress();
  notify(data[lesson.id]?'Clase marcada como leída':'Clase pendiente de lectura');
};
window.addEventListener('storage',progress);
progress();
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#global').classList.toggle('show'));
$('#notebook').onclick=()=>{$('#memo').value=state.memo||'';$('#notes').showModal();$('#memo').focus()};
$('#close').onclick=()=>$('#notes').close();
$('#memo').oninput=e=>{
  state.memo=e.target.value;
  $('#saved').textContent=save()?'Guardado en este navegador.':'No se pudo guardar. Descargá una copia.';
};
$('#download').onclick=()=>{
  const a=document.createElement('a');
  const taller=state.taller?.trim()?['Taller · '+actividad.titulo,actividad.pregunta,state.taller,actividad.texto+' · '+actividad.ref]:[];
  const text=[lesson.titulo,state.memo||'',...taller,'Repaso',...archivoRepaso()].join('\n\n');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download='apuntes-clase-'+number+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
let source,axes,questions,pdfs;
const content=$('#content');
const side=$('#context');
const link=(id,label,style='primary')=>'<a class="'+style+'" href="#'+id+'">'+label+icon('arrowRight')+'</a>';
const summary=(i,title)=>'<summary><span class="num">0'+(i+1)+'</span>'+title+icon('chevronDown',20)+'</summary>';
function pdf(i,style='primary'){
  return pdfs[i].map(({href,label})=>'<a class="'+style+'" target="_blank" rel="noopener" href="'+href+'">'+icon('book')+(pdfs[i].length===1?'Abrir PDF':label)+'</a>').join(' ');
}
const axisTitle=i=>axes[i].querySelector('h3').textContent;
function reference(i){
  const axis=axes[i];
  const text=axis.querySelector('.study-axis__text p').textContent.trim();
  if(/^Textos? (a leer|de referencia):/i.test(text))return text.replace(/^[^:]*:\s*/,'');
  return axis.querySelector('.study-note.is-warning p')?.textContent.trim()||axisTitle(i);
}
function box(tag,heading,body){
  return '<div class="box"><div class="tag">'+tag+'</div><h3>'+heading+'</h3>'+body+'</div>';
}
function context(i){
  const page=guiasDeLectura[lesson.id][i].pagina;
  $('#passage').href=pdfs[i][0].href+'#page='+page;
  $('#passage').title='Eje '+(i+1)+' · pág. '+page;
  side.innerHTML=box(icon('book')+' Lectura del eje 0'+(i+1),dreams?'Freud, S. · '+titles[i]:axisTitle(i),'<p>'+(dreams?chapters[i]:reference(i))+'</p>'+pdf(i))+link('repaso','Practicar ahora','light');
  const lab={c01:'mano',c03:'mano',c04:'suenos',c10:'piernas'}[lesson.id];
  if(lab)side.insertAdjacentHTML('beforeend','<a class="light" href="/vista-clase/laboratorio.html#'+lab+'/1">'+icon('microscope')+' Laboratorio clínico</a>');
}
function abrirEje(i){
  const d=$('[data-axis="'+i+'"]');
  d.open=true;
  d.querySelector('summary').focus({preventScroll:true});
  d.scrollIntoView({block:'start'});
}
function ateneoEje(i){
  const url=new URL('https://campus.uflo.edu.ar/mod/forum/view.php?id=1074864');
  url.searchParams.set('eje','C'+number+'E'+String(i+1).padStart(2,'0'));
  const ver=url.href;
  url.searchParams.set('nuevo','1');
  return `<section class="ateneo-eje" aria-label="Ateneo del eje ${i+1}">
    <div class="tag">${icon('message')} Ateneo · Eje ${i+1}</div>
    <div class="acciones-ateneo">
      <a href="${ver}" target="_blank" rel="noopener">Ver consultas del eje</a>
      <a href="${url.href}" target="_blank" rel="noopener">Abrir debate ${icon('arrowRight',16)}</a>
    </div>
    <small>Se abre en Moodle. Tu lectura queda en esta pestaña.</small>
  </section>`;
}
function desarrolloEje(i){
  const g=guiasDeLectura[lesson.id][i];
  const pasaje=pdfs[i][0].href+'#page='+g.pagina;
  const original=axes[i].querySelector('.study-note:not(.is-warning)');
  const orientacion=orientaciones[lesson.id]?.[i];
  const foco=orientacion||original?.innerHTML||'';
  const extra=dreams?'<p><strong>Para pensar</strong> · '+prompts[i]+'</p>':'';
  const archivo=pdfs[i].length>1?pdfs[i][0].label:'PDF';
  return `<div class="eje-fuente">${reference(i)}</div>
    <h4 class="eje-titulo">${g.titulo}</h4>
    <p>${g.desarrollo}</p>
    <div class="eje-ejemplo"><div class="tag">Ejemplo de lectura</div>
      <p>${g.ejemplo}</p>
      <a href="${pasaje}" target="_blank" rel="noopener">${icon('book',17)}Ver pasaje · ${archivo}, pág. ${g.pagina} ↗</a>
    </div>
    <p>${g.lectura}</p>
    <section class="eje-pregunta">
      <div class="tag">Comprobá tu lectura</div><p>${g.pregunta}</p>
      <details><summary><span class="mostrar">Ver una respuesta posible</span><span class="ocultar">Ocultar respuesta</span>${icon('chevronDown')}</summary><p>${g.respuesta}</p></details>
    </section>
    ${foco||extra?`<details class="eje-claves"><summary>Claves para volver al texto${icon('chevronDown')}</summary><div>${foco}${extra}</div></details>`:''}
    <div class="reading-actions">${pdf(i,'light')}<button class="enlace-eje" data-enlace="eje-${i+1}">Copiar enlace al eje</button></div>
    ${ateneoEje(i)}`;
}
function guide(){
  const portada=$('#apertura');
  if(!portada.childElementCount){
    presentar(portada,unit.numero,entradasDeClase[lesson.id]);
    portada.querySelectorAll('[data-eje]').forEach(b=>{
      const i=Number(b.dataset.eje)-1;
      b.setAttribute('aria-label','Leer eje '+(i+1)+' · '+axisTitle(i));
      b.onclick=()=>abrirEje(i);
    });
  }
  const intro=source.querySelector('.class-lead').outerHTML+source.querySelector('.class-section__head p').outerHTML;
  content.innerHTML='<h2>'+(dreams?'¿Cómo se interpreta un sueño?':'Guía de lectura')+'</h2>'+
    axes.map((axis,i)=>{
      const title=axisTitle(i);
      return '<details name="ejes" data-axis="'+i+'" '+(i===state.axis?'open':'')+'>'+summary(i,title)+
        '<div class="body">'+desarrolloEje(i)+
        (i<axes.length-1?'<button class="primary" data-next="'+(i+1)+'">Siguiente eje '+icon('arrowRight')+'</button>':link('bibliografia','Ver bibliografía'))+
        '</div></details>';
    }).join('')+'<details class="intro"><summary>Encuadre de la cátedra'+icon('chevronDown')+'</summary><div class="body">'+intro+'</div></details>';
  context(state.axis);
  content.querySelectorAll('[data-axis]').forEach(d=>d.ontoggle=()=>{
    if(!d.open)return;
    state.axis=Number(d.dataset.axis);save();context(state.axis);
    if(d.getBoundingClientRect().top<0)d.scrollIntoView();
  });
  content.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>abrirEje(b.dataset.next));
  content.querySelectorAll('[data-enlace]').forEach(b=>b.onclick=async()=>{
    const url=new URL('#'+b.dataset.enlace,location.href).href;
    try{
      await navigator.clipboard.writeText(url);
      notify('Enlace al eje copiado');
    }catch{
      window.prompt('Copiá el enlace al eje',url);
    }
  });
}
function books(){
  if(!dreams){
    content.innerHTML='<h2>Lecturas de la clase</h2>'+axes.map((axis,i)=>
      '<section class="book"><div><div class="tag">Eje 0'+(i+1)+'</div><h3>'+axisTitle(i)+'</h3><p>'+reference(i)+'</p></div><div class="pdfs">'+pdf(i)+'</div></section>').join('')+link('repaso','Practicar ahora');
    side.innerHTML=box('Unidad 0'+unit.numero,unit.titulo,link('guia','Volver a la guía'));
    return;
  }
  content.innerHTML='<h2>Lecturas de Freud</h2>'+axes.map((axis,i)=>
    '<section class="book"><div><div class="tag">'+chapters[i]+'</div><h3>'+titles[i]+'</h3><p>'+
    ['Seguí el método de interpretación en el sueño de la inyección de Irma.','Trabajá los capítulos II a VII, IX y XII.','Revisá las páginas 504–505 y los apartados B, C, E y F indicados en la guía.'][i]+
    '</p></div>'+pdf(i)+'</section>').join('')+link('repaso','Practicar ahora');
  side.innerHTML=box('Pregunta guía','¿Qué diferencia hay entre el trabajo del sueño y el trabajo de interpretación?',link('guia','Volver a la guía'));
}
function workshop(){
  const a=actividad;
  content.innerHTML=`
    <div class="tag">Taller de lectura · Sin nota</div>
    <h2>${a.titulo}</h2>
    <p>${a.escena}</p>
    <label class="consigna" for="borrador">${a.pregunta}</label>
    <details class="hint"><summary>${icon('bulb')}Ver pista</summary><p>${a.pista}</p></details>
    <textarea id="borrador" aria-describedby="guardado" placeholder="Escribí tu primera lectura…"></textarea>
    <div class="draft"><small id="guardado">Tu respuesta se guarda en este navegador.</small><button id="copyNotes">Descargar apuntes ↓</button></div>
    <details class="contraste"><summary>Comparar con una lectura posible ${icon('chevronDown')}</summary>
      <p>${a.lectura}</p><p>${a.limite}</p>
      <div class="actions"><button id="revisar" class="light">Revisar mi respuesta</button>${link('repaso','Ir al repaso')}</div>
    </details>`;
  side.innerHTML=box(icon('book')+' Para volver al texto',a.texto,'<p>'+a.ref+'</p>'+link('bibliografia','Ver bibliografía','primary'))+
    `<a class="puente" href="/units/clase-${a.puente}.html#taller"><span><span class="tag">Clase ${a.puente}</span>${a.vinculo}</span>${icon('arrowRight')}</a>`;
  const input=$('#borrador');
  input.value=state.taller||'';
  input.oninput=()=>{
    state.taller=input.value;
    $('#guardado').textContent=save()?'Guardado en este navegador.':'No se pudo guardar. Descargá los apuntes.';
  };
  $('#copyNotes').onclick=()=>$('#download').click();
  $('#revisar').onclick=()=>{input.focus();input.scrollIntoView({block:'center'})};
}
function end(){
  const cierre=cierres[lesson.id];
  const dest=next?'/'+next.href:'/#cronograma';
  const label=next?'Clase '+next.id.slice(1):'Cronograma';
  const errores=cierre.errores.map(([eje,frase,detalle,clave],i)=>`
    <details class="errorLectura">
      ${summary(i,'«'+frase+'»')}
      <div class="body">
        <p>${detalle}</p>
        <p class="rectificar"><strong>Para reformularlo</strong> ${clave}</p>
        <a href="#eje-${eje}">Releer eje 0${eje} · ${axisTitle(eje-1)} ${icon('arrowRight')}</a>
      </div>
    </details>`).join('');
  content.innerHTML=`
    <div class="tag">Síntesis final · Clase ${number}</div>
    <h2 class="cierreTitulo">${cierre.titulo}</h2>
    ${cierre.sintesis.map(p=>'<p>'+p+'</p>').join('')}
    <section class="errores">
      <h2>Errores frecuentes</h2>
      <p>Elegí una frase e intentá corregirla antes de abrir la explicación.</p>
      ${errores}
    </section>
    <section class="cierrePuente">
      <div class="tag">${next?'Hacia la clase '+next.id.slice(1):'Integración para el final'}</div>
      <p>${cierre.enlace}</p>
      ${next?'':'<a href="/#talleres">Volver a los talleres de lectura '+icon('arrowRight')+'</a>'}
    </section>
    <div class="actions"><button class="primary" id="finish"></button><a class="light" href="${dest}">${label} ${icon('arrowRight')}</a></div>`;
  $('#finish').onclick=()=>$('#done').click();
  progress();
  side.innerHTML=box(next?'Siguiente clase':'Fin del programa',next?next.titulo:'Recuperatorio y cierre','<p>'+(next?dateLabel(next):'Consultá las fechas de la cursada.')+'</p><a class="primary" href="'+dest+'">'+label+icon('arrowRight')+'</a>')+link('repaso','Volver al repaso','light');
}
function render(){
  const hash=location.hash.slice(1);
  const id=hash==='preguntas'?'repaso':Object.hasOwn(sections,hash)?hash:'guia';
  $('#passage').hidden=id!=='guia';
  $('#apertura').hidden=id!=='guia';
  $('#sections').innerHTML=Object.entries(sections).map(([key,name])=>'<a href="#'+key+'" '+(key===id?'aria-current="page"':'')+'>'+name+'</a>').join('');
  ({guia:guide,bibliografia:books,taller:workshop,repaso:quiz,cierre:end})[id]();
  const ejeDirecto=/^eje-([1-9]\d*)$/.exec(hash);
  if(ejeDirecto&&Number(ejeDirecto[1])<=axes.length)abrirEje(Number(ejeDirecto[1])-1);
  else if(hash==='preguntas')$('#preguntas').scrollIntoView();
  else window.scrollTo(0,0);
}
async function init(){
  const response=await fetch('/contenido/'+lesson.href.split('/').pop());
  if(!response.ok)throw Error('Clase no disponible');
  source=new DOMParser().parseFromString(await response.text(),'text/html');
  axes=Array.from(source.querySelectorAll('.study-axis'));
  questions=Array.from(source.querySelectorAll('.question-list li'),el=>el.textContent.trim());
  pdfs=axes.map(axis=>Array.from(axis.querySelectorAll('.reading-actions a'),a=>{
    const reader=new URL(a.getAttribute('href'),location.origin+'/units/');
    return {href:new URL(reader.searchParams.get('file'),reader).pathname,label:a.textContent.trim()};
  }));
  window.addEventListener('hashchange',render);render();
}
init().catch(err=>{console.error(err);content.textContent='No se pudo abrir la clase. Recargá la página para volver a intentar.'});










