'use strict';
function presentar(portada,numero,pasos){
  const enlaces=eje=>eje?[eje].flat().map(n=>`<button class="irEje" data-eje="${n}">Leer eje 0${n} ↓</button>`).join(''):'';
  portada.dataset.unidad=numero;
  portada.innerHTML=`
    <div class="pasos" role="group" aria-label="Elegí un paso de la presentación">
      ${pasos.map(([label],i)=>`<button type="button" aria-controls="explicacion"><span>0${i+1}</span>${label}</button>`).join('')}
    </div>
    <div class="texto" id="explicacion" aria-live="polite" aria-atomic="true">
      ${pasos.map(([,pregunta,respuesta,eje])=>`<div class="paso" aria-hidden="true"><h2>${pregunta}</h2><p>${respuesta}</p>${enlaces(eje)}</div>`).join('')}
    </div>`;
  const botones=portada.querySelectorAll('.pasos button');
  function cambiar(i){
    portada.querySelectorAll('.paso').forEach((p,j)=>p.setAttribute('aria-hidden',String(j!==i)));
    botones.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  botones.forEach((b,i)=>{
    b.onclick=()=>cambiar(i);
    b.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const j=(i+(e.key==='ArrowRight'?1:-1)+botones.length)%botones.length;
      botones[j].focus();cambiar(j);
    };
  });
  cambiar(0);
}
