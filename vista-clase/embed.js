(() => {
  if (window.parent === window) return;
  const root = document.documentElement;
  const moodle = 'https://campus.uflo.edu.ar';
  root.classList.add('embedded');
  // La caja del body puede reducirse incluso si el marco sigue siendo alto.
  function reportHeight() {
    const height = Math.ceil(document.body.getBoundingClientRect().height);
    parent.postMessage({type:'campusHeight',source:'campus-psicoanalisis',height,auto:true},moodle);
  }
  new ResizeObserver(reportHeight).observe(document.body,{box:'border-box'});
  window.addEventListener('pageshow',reportHeight);
  window.addEventListener('message',event=>{
    if(event.source!==parent || event.origin!==moodle) return;
    const data=event.data;
    if(data?.type==='campusMeasure') reportHeight();
    if(data?.type!=='campusViewport') return;
    if(Number.isFinite(data.width) && data.width>0){
      root.style.setProperty('--frame-width',data.width+'px');
      root.classList.toggle('fitted',data.fitted===true);
    }
    for(const key of ['top','height','bottom']){
      if(Number.isFinite(data[key])) root.style.setProperty('--frame-'+key,Math.max(0,data[key])+'px');
    }
  });
  // Navegar desde el pie de una clase debe volver al encabezado.
  window.addEventListener('hashchange',()=>{
    if(document.body.matches('.lesson,.unit') && !/^#(eje-|preguntas)/.test(location.hash))
      parent.postMessage({type:'campusTop'},moodle);
  });
})();
