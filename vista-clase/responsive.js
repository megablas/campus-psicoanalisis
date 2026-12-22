// Mantener los campos de escritura a la vista cuando aparece el teclado virtual.
(() => {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  function fitKeyboard() {
    const field = document.activeElement;
    const editing = field.matches('textarea,input[type=search],input[type=text]');
    root.classList.toggle('editing', editing);
    if (!viewport || viewport.scale !== 1) return;
    root.style.setProperty('--visible-height', viewport.height + 'px');
    root.style.setProperty('--visible-top', viewport.offsetTop + 'px');
    if (editing && !field.closest('dialog')) {
      const rect = field.getBoundingClientRect();
      if (rect.bottom > viewport.offsetTop + viewport.height || rect.top < viewport.offsetTop)
        field.scrollIntoView({block:'center'});
    }
  }
  viewport?.addEventListener('resize', fitKeyboard);
  document.addEventListener('focusin', fitKeyboard);
  document.addEventListener('focusout', () => requestAnimationFrame(fitKeyboard));
  fitKeyboard();

  const dialog = document.querySelector('#readingSettings');
  if (!dialog) return;
  const key = 'uflo-lectura-v1';
  const fields = [...dialog.querySelectorAll('select,input')];
  let prefs;
  try { prefs = JSON.parse(localStorage.getItem(key)); } catch {}
  if (!prefs && document.body.classList.contains('lesson'))
    prefs = {textSize:state.large?'large':'normal',focus:!!state.focus};
  for (const field of fields) {
    const value = prefs?.[field.id];
    if (field.type === 'checkbox') field.checked = !!value;
    else if ([...field.options].some(o => o.value === value)) field.value = value;
  }
  function apply() {
    const values = Object.fromEntries(fields.map(f => [f.id,f.type==='checkbox'?f.checked:f.value]));
    document.body.classList.toggle('focus', values.focus);
    document.body.dataset.size = values.textSize;
    root.style.setProperty('--leading',values.leading);
    root.style.setProperty('--measure',values.measure==='full'?'100%':values.measure);
    return values;
  }
  apply();
  const trigger = document.querySelector('#reader');
  trigger.onclick = () => dialog.showModal();
  dialog.onchange = () => {
    const block = [...document.querySelectorAll('main h1,main h2,.paso:not([aria-hidden=true]) p,article summary,article p')]
      .find(el => el.getBoundingClientRect().bottom > 0);
    const top = block?.getBoundingClientRect().top;
    const values = apply();
    if (block && scrollY > 0) scrollBy(0,block.getBoundingClientRect().top-top);
    try { localStorage.setItem(key,JSON.stringify(values)); }
    catch { dialog.querySelector('p').textContent='Los cambios solo durarán esta visita.'; }
  };
})();
