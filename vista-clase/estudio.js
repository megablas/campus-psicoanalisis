'use strict';
const $=s=>document.querySelector(s);
const {CONCEPTOS:terms,MAPA_NODOS:nodes,MAPA_ARISTAS:edges,UNIDADES:units,PROGRAMA}=CAMPUS_DATA;
const lessons=PROGRAMA.filter(c=>c.tipo==='clase');
const icon=k=>ICONS.svg(k,18);
const app=$('#app');
const page=location.pathname.split('/').pop().split('.')[0];
const pages={mapa:'Mapa conceptual',glosario:'Glosario',simulador:'Simulador de examen'};
document.title=pages[page]+' · Psicoanálisis UFLO';
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#global').classList.toggle('show'));
$('h1').textContent=pages[page];
$('#sections').innerHTML=Object.entries(pages).map(([id,name])=>'<a href="/units/'+id+'.html" '+(id===page?'aria-current="page"':'')+'>'+(id==='simulador'?'Simulador':name)+'</a>').join('');
const findTerm=n=>terms.find(t=>t.termino===(n.id==='edipo'?'Complejo de Edipo':n.label));
const classLink=t=>'<a class="light" href="/'+t.href+'">Clase '+t.href.slice(-7,-5)+icon('arrowRight')+'</a>';
const unitSelect='<select id="unit" aria-label="Unidad"><option value="0">Todas las unidades</option>'+units.map(u=>'<option value="'+u.numero+'">Unidad 0'+u.numero+' · '+u.titulo+'</option>').join('')+'</select>';
const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function glossary(){
  const sorted=[...terms].sort((a,b)=>a.termino.localeCompare(b.termino,'es'));
  app.innerHTML='<div class="filters"><label class="search">'+icon('search')+'<input type="search" placeholder="Buscar en términos y definiciones" aria-label="Buscar conceptos"></label>'+unitSelect+'</div><div class="letters"></div><div class="definitions"></div>';
  let letter='';
  const input=$('input');
  input.value=new URLSearchParams(location.search).get('q')||'';
  function render(){
    const query=normalize(input.value);
    const list=sorted.filter(t=>(!+$('#unit').value||t.unidad===+$('#unit').value)&&normalize(t.termino+' '+t.def).includes(query));
    const letters=[...new Set(list.map(t=>t.termino[0]))];
    if(!letters.includes(letter))letter='';
    $('.letters').innerHTML=['',...letters].map(l=>'<button aria-pressed="'+(l===letter)+'">'+(l||'Todos')+'</button>').join('');
    $('.letters').querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{letter=i?letters[i-1]:'';render()});
    const results=list.filter(t=>t.termino.startsWith(letter));
    $('.date').textContent=results.length+' de '+terms.length+' conceptos';
    $('.definitions').innerHTML=results.map(t=>{
      const n=nodes.find(n=>findTerm(n)===t);
      return '<section><div><div class="tag">Unidad 0'+t.unidad+'</div><h2>'+t.termino+'</h2></div><p>'+t.def+'</p><div>'+classLink(t)+(n?'<a href="mapa.html#'+n.id+'">Ver en el mapa</a>':'')+'</div></section>';
    }).join('')||'<p>Sin coincidencias. Probá con otra palabra o elegí todas las unidades.</p>';
  }
  input.oninput=$('#unit').onchange=()=>{letter='';render()};
  render();
}
function map(){
  $('.date').textContent=nodes.length+' conceptos · '+edges.length+' relaciones';
  app.innerHTML='<div class="mapLayout"><div><div class="row mapTop"><h2>Recorrido conceptual</h2><button class="light" id="switch">Ver lista</button></div><div id="graph"></div></div><aside id="detail"></aside></div>';
  const graph=$('#graph');
  let manualView=null,selected;
  const compact=()=>getComputedStyle(graph).getPropertyValue('--compact').trim()==='1';
  const stacked=()=>getComputedStyle(graph).getPropertyValue('--stacked').trim()==='1';
  const listView=()=>manualView ?? compact();
  function goToDetail(){
    if(stacked()){
      $('#detail').focus({preventScroll:true});
      back.scrollIntoView({block:'start'});
    }
  }
  $('#detail').tabIndex=-1;
  const lookup=id=>nodes.find(n=>n.id===id);
  function draw(){
    if(graph.classList.contains('list'))return;
    const bounds=graph.getBoundingClientRect();
    const w=bounds.width,h=bounds.height;
    const svg=graph.querySelector('svg');
    const center=id=>{
      const rect=$('#node-'+id).getBoundingClientRect();
      return [rect.left-bounds.left+rect.width/2,rect.top-bounds.top+rect.height/2];
    };
    svg.setAttribute('viewBox','0 0 '+w+' '+h);
    svg.innerHTML=edges.map(([from,to])=>{
      const [x,y]=center(from),[a,b]=center(to);
      const route=from==='represion'&&to==='topica1'?'L '+a+' '+b:y===b?'L '+a+' '+b:'C '+x+' '+(y+b)/2+' '+a+' '+(y+b)/2+' '+a+' '+b;
      return '<path class="'+([from,to].includes(selected.id)?'hot':'')+'" d="M '+x+' '+y+' '+route+'"/>';
    }).join('');
  }
  function show(){
    selected=lookup(location.hash.slice(1))||lookup('represion');
    const t=findTerm(selected);
    const list=listView();
    $('#switch').textContent=list?'Ver mapa':'Ver lista';
    graph.className=list?'list':'network';
    graph.innerHTML='<svg aria-hidden="true"></svg>'+nodes.map((n,i)=>'<a id="node-'+n.id+'" href="#'+n.id+'" class="node u'+n.unidad+'" '+(selected===n?'aria-current="true"':'')+'><small>'+(list?'Unidad 0'+n.unidad:'0'+n.unidad)+'</small>'+n.label+'</a>').join('');
    const connections=edges.filter(pair=>pair.includes(selected.id)).map(([from,to])=>{
      const out=from===selected.id;
      const n=lookup(out?to:from);
      return '<a class="related" href="#'+n.id+'">'+icon(out?'arrowRight':'arrowLeft')+n.label+'</a>';
    }).join('');
    $('#detail').innerHTML='<div class="box"><div class="tag">Unidad 0'+selected.unidad+'</div><h2>'+t.termino+'</h2><p>'+t.def+'</p>'+classLink(t).replace('class="light"','class="primary"')+'</div><div class="tag">Conexiones</div>'+connections+'<a class="glink" href="glosario.html?q='+encodeURIComponent(t.termino)+'">Consultar glosario '+icon('book')+'</a>';
    draw();
  }
  $('#switch').onclick=()=>{manualView=!listView();show()};
  window.addEventListener('hashchange',()=>{show();goToDetail()});
  graph.onclick=e=>{
    if(e.target.closest('a[aria-current]'))goToDetail();
  };
  const back=document.createElement('button');
  back.className='light mapBack';
  back.textContent='↑ Volver al recorrido';
  back.onclick=()=>graph.querySelector('[aria-current]').focus();
  $('#detail').before(back);
  new ResizeObserver(()=>{
    if(graph.classList.contains('list')!==listView())show();
    else draw();
  }).observe(graph);
  show();
}
function shuffle(items){
 const arr=[...items];
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 return arr;
}
function exam(){
  let pool=[],answers=[],pos=0,unit=0;
  function start(){
    $('.date').textContent='Práctica de autoevaluación';
    app.innerHTML='<div class="layout"><article><h2>Prepará tu examen</h2><p>Elegí qué unidades querés practicar. Podés revisar tus respuestas antes de entregar. Al final vas a ver la explicación de cada pregunta y su clase de referencia.</p><label for="unit">Temario</label>'+unitSelect+'<div id="coverage"></div><button class="primary" id="begin">Empezar práctica '+icon('arrowRight')+'</button></article><aside><div class="box"><div class="tag">Modalidad</div><h3>Una pregunta por clase</h3><p>Sin límite de tiempo. El resultado es orientativo y no se envía a Moodle.</p></div><a class="glink" href="/vista-clase/laboratorio.html">Laboratorio clínico '+icon('arrowRight')+'</a><a class="glink" href="casos.html">Simulador de casos clínicos '+icon('arrowRight')+'</a></aside></div>';
    $('#unit').value=unit;
    function update(){
      unit=+$('#unit').value;
      pool=lessons.filter(c=>!unit||c.unidad===unit);
      $('#coverage').innerHTML=units.filter(u=>!unit||u.numero===unit).map(u=>'<div class="row"><span class="tag">0'+u.numero+'</span><strong>'+u.titulo+'</strong><small>'+u.clases.length+' preguntas</small></div>').join('');
    }
    $('#unit').onchange=update;update();
    $('#begin').onclick=()=>{pool=shuffle(pool);answers=[];pos=0;question()};
  }
  function question(){
    const c=pool[pos], [title,options]=practice[c.id];
    $('.date').textContent=answers.filter(Number.isInteger).length+' de '+pool.length+' respondidas';
    app.innerHTML='<div class="layout"><article><div class="tag">Unidad 0'+c.unidad+' · Pregunta '+(pos+1)+' de '+pool.length+'</div><h2>'+title+'</h2><div class="choices">'+options.map((s,i)=>'<button class="choice" aria-pressed="'+(answers[pos]===i)+'"><b>'+('ABC'[i])+'</b>'+s+'</button>').join('')+'</div><div class="actions"><button id="prev" class="light" '+(!pos?'disabled':'')+'>Anterior</button><button class="primary" id="next">'+(pos===pool.length-1?'Revisar examen':'Siguiente')+icon('arrowRight')+'</button></div></article><aside><div class="box"><div class="tag">Preguntas</div><div class="numbers">'+pool.map((_,i)=>'<button class="'+(answers[i]!=null?'answered':'')+'" aria-pressed="'+(i===pos)+'">'+(i+1)+'</button>').join('')+'</div><button class="light" id="review">Revisar respuestas</button></div></aside></div>';
    document.querySelectorAll('.choice').forEach((b,i)=>b.onclick=()=>{answers[pos]=i;question();$('.choice[aria-pressed=true]').focus({preventScroll:true})});
    document.querySelectorAll('.numbers button').forEach((b,i)=>b.onclick=()=>{pos=i;question();window.scrollTo(0,0)});
    $('#prev').onclick=()=>{pos--;question()};
    $('#next').onclick=()=>{if(pos+1===pool.length)review();else{pos++;question()}window.scrollTo(0,0)};
    $('#review').onclick=()=>review();
  }
  function review(final=false){
    const pending=pool.length-answers.filter(Number.isInteger).length;
    const score=pool.filter((c,i)=>answers[i]===practice[c.id][2]).length;
    $('.date').textContent=final?'Resultado de práctica':'Revisión';
    app.innerHTML='<div class="layout"><article><h2>'+(final?score+' de '+pool.length+' correctas':'Revisá tus respuestas')+'</h2>'+pool.map((c,i)=>{
      const [q,opts,key,,reason]=practice[c.id];
      return '<section class="review"><div class="tag">Pregunta '+(i+1)+(final?(answers[i]===key?' · Correcta':' · Incorrecta'):'')+'</div><h3>'+q+'</h3><p>'+(opts[answers[i]]||'Sin responder')+'</p>'+(final?'<p><strong>Respuesta correcta</strong> · '+opts[key]+'</p><p>'+reason+'</p><a target="_blank" rel="noopener" href="/'+c.href+'">Repasar clase '+c.id.slice(1)+icon('arrowRight')+'</a>':'<button data-i="'+i+'">Cambiar respuesta '+icon('arrowLeft')+'</button>')+'</section>';
    }).join('')+'</article><aside class="box"><h3>'+(final?'Práctica terminada':pending?'Por responder · '+pending:'Todo listo para corregir')+'</h3><button class="primary" id="submit">'+(final?'Nueva práctica':pending?'Continuar':'Entregar y corregir')+'</button></aside></div>';
    app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{pos=+b.dataset.i;question();window.scrollTo(0,0)});
    $('#submit').onclick=()=>{if(final)start();else if(pending){pos=pool.findIndex((_,i)=>answers[i]==null);question()}else review(true);window.scrollTo(0,0)};
    window.scrollTo(0,0);
  }
  start();
}
({mapa:map,glosario:glossary,simulador:exam})[page]();
