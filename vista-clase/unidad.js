'use strict';
const $=s=>document.querySelector(s);
const icon=k=>ICONS.svg(k,19);
const unit=CAMPUS_DATA.UNIDADES.find(u=>'/'+u.href===location.pathname);
const lessons=CAMPUS_DATA.clasesDeUnidad(unit.numero);
const tabs={programa:'Presentación',clases:'Clases',lecturas:'Bibliografía'};
const content=$('#content');
const routes=$('#routes');
const intro=presentaciones[unit.numero];
const portada=$('#apertura');
function cuadro(){
  if(!intro.cuadro)return '';
  const {titulo,columnas,filas}=intro.cuadro;
  return `<table class="comparacion"><caption>${titulo}</caption>
    <thead><tr>${columnas.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${filas.map(([nombre,...datos])=>`<tr><th scope="row">${nombre}</th>${datos.map(d=>`<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
const material=async href=>{
  const r=await fetch('/contenido/'+href.split('/').pop());
  if(!r.ok)throw Error(href);
  return new DOMParser().parseFromString(await r.text(),'text/html');
};
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#global').classList.toggle('show'));
$('#number').textContent='Unidad 0'+unit.numero;
document.title=unit.titulo+' · Psicoanálisis UFLO';
const card=(c,done)=>'<a class="course" href="/'+c.href+'"><div><div class="tag">Clase '+c.id.slice(1)+(done[c.id]?' · Leída':'')+'</div><h3>'+c.titulo+'</h3><small>'+c.fecha.dia+' de '+['enero','febrero','marzo','abril','mayo','junio'][c.fecha.mes-1]+' · '+c.modalidad+'</small></div>'+icon(done[c.id]?'check':'arrowRight')+'</a>';
let source,docs;
function render(){
  const hash=location.hash.slice(1);
  const active=Object.hasOwn(tabs,hash)?hash:'programa';
  portada.hidden=active!=='programa';
  if(!portada.hidden&&!portada.childElementCount)presentar(portada,unit.numero,intro.pasos);
  let done={};
  try{done=JSON.parse(localStorage.getItem('psico-campus-progress'))||{}}catch{}
  const completed=lessons.filter(c=>done[c.id]).length;
  const next=lessons.find(c=>!done[c.id])||lessons[0];
  const action='<a class="primary" href="/'+next.href+'">'+(completed===lessons.length?'Releer':'Ir a la')+' clase '+next.id.slice(1)+icon('arrowRight')+'</a>';
  $('.date').textContent=completed+' de '+lessons.length+' clases leídas';
  $('#sections').innerHTML=Object.entries(tabs).map(([id,name])=>'<a href="#'+id+'" '+(id===active?'aria-current="page"':'')+'>'+name+'</a>').join('');
  const quote='<div class="box"><div class="tag">Unidad 0'+unit.numero+'</div><h3>'+unit.cita+'</h3><p>'+unit.citaAutor+'</p>'+action+'</div>';
  const list=lessons.map(c=>card(c,done)).join('');
  routes.innerHTML=active==='clases'?quote:'<div class="box"><div class="tag">Recorrido · '+completed+'/'+lessons.length+' leídas</div>'+list+action+'</div>';
  if(unit.numero===3)routes.innerHTML+='<a class="light" href="/units/quiz-u3.html">El mapa de la pulsión '+icon('quiz')+'</a>';
  const following=CAMPUS_DATA.unidadPorNumero(unit.numero+1);
  routes.innerHTML+='<a class="nextUnit" href="'+(following?'/'+following.href:'/#cronograma')+'">'+(following?'Unidad 0'+following.numero+' · '+following.titulo:'Ver cronograma')+icon('arrowRight')+'</a>';
  if(active==='clases'){
    content.innerHTML='<h2>Clases de la unidad</h2>'+lessons.map(c=>'<section>'+card(c,done)+'<p>'+c.desc+'</p><div class="actions"><a class="light" href="/'+c.href+'#bibliografia">Bibliografía</a><a class="light" href="/'+c.href+'#repaso">Repaso</a></div></section>').join('');
  }else if(active==='lecturas'){
    content.innerHTML='<h2>Textos por clase</h2>'+docs.map((doc,i)=>{
      const c=lessons[i];
      const rows=Array.from(doc.querySelectorAll('.study-axis'),axis=>{
        const buttons=Array.from(axis.querySelectorAll('.reading-actions a'),a=>{
          const url=new URL(a.getAttribute('href'),location.href);
          const file=new URL(url.searchParams.get('file'),url).pathname;
          return '<a class="light" target="_blank" rel="noopener" href="'+file+'">'+icon('book')+a.textContent.trim()+'</a>';
        }).join('');
        return '<section class="book"><div><h3>'+axis.querySelector('h3').textContent+'</h3><p>'+axis.querySelector('.study-axis__text p').textContent+'</p><div class="actions">'+buttons+'</div></div></section>';
      }).join('');
      return '<a class="tag" href="/'+c.href+'">Clase '+c.id.slice(1)+' · '+c.titulo+icon('arrowRight')+'</a>'+rows;
    }).join('');
    const extra=source.querySelector('#download-btn');
    if(extra)content.innerHTML+='<a class="primary" target="_blank" rel="noopener" href="'+extra.href+'">Biblioteca de la unidad '+icon('download')+'</a>';
  }else{
    const sections=Array.from(source.querySelectorAll('main > .section'));
    const modules=sections.slice(0,sections.findIndex(s=>s.id==='clases'));
    content.innerHTML=`<div class="tag">Guía de la unidad</div><h2>${intro.hilo}</h2>
      <p>${intro.desarrollo[0]}</p>${cuadro()}<p>${intro.desarrollo[1]}</p>
      <div class="ejercicio"><div class="tag">${icon('notes')} Para pensar</div><p>${intro.clave}</p>
      <a href="/units/clase-${intro.taller}.html#taller">Abrir taller de la clase ${intro.taller} ${icon('arrowRight')}</a></div>
      <h2 class="ampliar">Para profundizar</h2>`;
    let index=0;
    for(const section of modules){
      const part=section.cloneNode(true);
      part.querySelectorAll('[style]').forEach(n=>n.removeAttribute('style'));
      part.querySelectorAll('a').forEach(a=>a.className='light');
      const h=part.querySelector('h2');
      if(!h){
        const extra=document.createElement('details');
        extra.innerHTML='<summary>Conceptos de la unidad'+icon('chevronDown')+'</summary><div class="body">'+part.innerHTML+'</div>';
        content.append(extra);continue;
      }
      const title=h.textContent;
      h.remove();part.querySelector('.section-head .badge')?.remove();
      const d=document.createElement('details');
      d.innerHTML='<summary><span class="num">0'+(++index)+'</span>'+title+icon('chevronDown')+'</summary><div class="body">'+part.innerHTML+'</div>';
      content.append(d);
    }
    const destino=following?'/'+following.href+'#programa':'/units/unit1.html#programa';
    content.insertAdjacentHTML('beforeend','<div class="cierreUnidad"><div class="tag">'+(following?'Hacia la unidad 0'+following.numero:'Para el final')+'</div><p>'+intro.puente+'</p><a class="light" href="'+destino+'">'+(following?'Conocer la unidad 0'+following.numero:'Volver a la unidad 01')+icon('arrowRight')+'</a></div>');
  }
}
Promise.all([material(unit.href),...lessons.map(c=>material(c.href))]).then(([u,...classes])=>{
  source=u;docs=classes;
  $('h1').innerHTML=intro.titulo;
  render();
  for(const event of ['pageshow','storage','hashchange'])window.addEventListener(event,render);
}).catch(err=>{console.error(err);content.textContent='No se pudo cargar la unidad. Recargá la página.'});

