'use strict';
const $=s=>document.querySelector(s);
const {UNIDADES,PROGRAMA,clasesDeUnidad}=CAMPUS_DATA;
const icon=k=>ICONS.svg(k,19);
const arrow=icon('arrowRight');
const lessons=PROGRAMA.filter(c=>c.tipo==='clase');
const dialog=$('dialog');
const num=n=>String(n).padStart(2,'0');
const titles=['Inicios y referentes','El inconsciente','Pulsión y sexualidad','Clínica, metapsicología y cultura'];
let done={};
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#global').classList.toggle('show'));
function refresh(){
  try{done=JSON.parse(localStorage.getItem('psico-campus-progress'))||{}}catch{done={}}
  let current=lessons.find(c=>c.id==='c04');
  try{current=lessons.find(c=>c.id===localStorage.getItem('uflo-ultima'))||current}catch{}
  $('.hero .tag').textContent='Unidad 0'+current.unidad+'   /   Clase '+current.id.slice(1);
  const heading=$('.hero h1');
  const words=current.titulo.split(' ');
  const last=document.createElement('em');
  last.textContent=words.pop();
  heading.replaceChildren(words.join(' ')+' ',last);
  $('#resume').href='/'+current.href;
  $('.hero .actions a:last-child').href='/'+current.href+'#bibliografia';
  $('.hero').classList.toggle('other',current.id!=='c04');
  const count=lessons.filter(c=>done[c.id]).length;
  $('#count').textContent=count+' de '+lessons.length+' clases';
  $('#meter').innerHTML=lessons.map((_,i)=>'<b class="'+(i<count?'filled':'')+'"></b>').join('');
  $('#resume').innerHTML=(done[current.id]?'Releer clase':'Continuar clase')+arrow;
  $('#shelf').innerHTML=UNIDADES.map((u,i)=>{
    const read=u.clases.filter(id=>done[id]).length;
    const badge=read===u.clases.length?'Completada':read?'En curso':u.numero===current.unidad?'Destacada':'';
    return '<a href="/'+u.href+'#programa"><div class="art"></div><div><div class="tag">Unidad '+num(u.numero)+(badge?'<span> • '+badge+'</span>':'')+'</div><h3>'+titles[i]+'</h3><small>'+u.clases.length+' clases</small></div></a>';
  }).join('');
  $('#dates').innerHTML=PROGRAMA.slice(PROGRAMA.indexOf(current),PROGRAMA.indexOf(current)+3).map(eventRow).join('');
  show();
}
function eventRow(c){
  const date=num(c.fecha.dia)+' '+['ene','feb','mar','abr','may','jun'][c.fecha.mes-1];
  const body='<span class="tag">'+date+'</span><strong>'+c.titulo+'</strong>';
  return c.href?'<a class="entry" href="/'+c.href+'">'+body+(done[c.id]?icon('check'):arrow)+'</a>':'<div class="entry">'+body+'</div>';
}
function show(){
  const unit=UNIDADES.find(u=>location.hash==='#unidad-'+u.numero);
  if(location.hash==='#talleres'){
    $('#title').textContent='Talleres de lectura';
    $('#list').innerHTML='<p>Elegí una pregunta, escribí tu interpretación y comparala con una lectura posible.</p>'+lessons.map(c=>{
      let draft=false;
      try{draft=!!JSON.parse(localStorage.getItem('uflo-vista-'+c.id))?.taller?.trim()}catch{}
      return `<a class="entry" href="/${c.href}#taller"><span class="tag">Clase ${c.id.slice(1)}</span><strong>${talleres[c.id].titulo}${draft?'<small class="tag">Con apuntes</small>':''}</strong>${arrow}</a>`;
    }).join('');
  }else{
  if(!unit && location.hash!=='#cronograma'){dialog.close();return}
  $('#title').textContent=unit?titles[unit.numero-1]:'Cronograma 2026';
  $('#list').innerHTML=unit?'<p>'+unit.desc+'</p>'+clasesDeUnidad(unit.numero).map(eventRow).join('')+'<a class="light" href="/'+unit.href+'">Ver unidad completa '+arrow+'</a>':PROGRAMA.map(eventRow).join('');
  }
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}

$('#links').innerHTML=[['microscope','Laboratorio clínico','laboratorio'],['map','Mapa conceptual','mapa'],['book','Glosario','glosario'],['quiz','Simulador de examen','simulador'],['message','Simulador de casos','casos']].map(([k,s,u])=>'<a class="entry" href="/'+(u==='laboratorio'?'vista-clase':'units')+'/'+u+'.html">'+icon(k)+'<strong>'+s+'</strong>'+arrow+'</a>').join('');
$('#links').insertAdjacentHTML('afterbegin','<a class="entry" href="#talleres" aria-haspopup="dialog">'+icon('notes')+'<strong>Talleres de lectura</strong>'+arrow+'</a>');
$('#all').onclick=()=>location.hash='cronograma';
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{if(!dialog.open)history.replaceState(null,'',location.pathname)};
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()};
window.addEventListener('hashchange',show);
window.addEventListener('pageshow',refresh);
window.addEventListener('storage',refresh);
refresh();






