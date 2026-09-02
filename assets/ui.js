/* ==========================================================================
   CAMPUS PSICOANÁLISIS · Cromado reutilizable
   ui.js — Nav, tema, búsqueda Ctrl+K, progreso, modal, toast, embed-sync
   ==========================================================================
   Depende de: assets/data.js (debe cargarse ANTES que ui.js)
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. TEMA (claro / oscuro / auto)
     ======================================================================== */
  const Theme = {
    KEY: 'psico-campus-theme',

    init() {
      const saved = localStorage.getItem(this.KEY);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const theme = saved || (prefersDark ? 'dark' : 'light');
      this.apply(theme);

      // Si no hay elección manual, seguir al sistema
      if (!saved) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
          this.apply(e.matches ? 'dark' : 'light');
        });
      }
    },

    apply(theme) {
      document.documentElement.setAttribute('data-theme', theme);
    },

    toggle() {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      this.apply(next);
      localStorage.setItem(this.KEY, next);
      return next;
    },

    current() {
      return document.documentElement.getAttribute('data-theme') || 'light';
    }
  };

  /* ========================================================================
     2. EMBED-SYNC (auto-resize del iframe para Moodle)
     Reemplaza las ~15 copias duplicadas del script viejo.
     ======================================================================== */
  const Embed = {
    SOURCE: 'campus-psicoanalisis',
    lastHeight: 0,
    pendingFrame: null,

    getDocHeight() {
      const b = document.body, h = document.documentElement;
      return Math.max(
        b ? b.scrollHeight : 0,
        b ? b.offsetHeight : 0,
        h ? h.clientHeight : 0,
        h ? h.scrollHeight : 0,
        h ? h.offsetHeight : 0
      );
    },

    post(payload) {
      if (window.parent && window.parent !== window) {
        let targetOrigin = '*';
        try {
          if (document.referrer) targetOrigin = new URL(document.referrer).origin;
        } catch {
          // Mantener compatibilidad cuando Moodle no envía un referrer válido.
        }
        window.parent.postMessage(payload, targetOrigin);
      }
    },

    send(reason = 'update', force = false) {
      if (this.pendingFrame) cancelAnimationFrame(this.pendingFrame);
      this.pendingFrame = requestAnimationFrame(() => {
        const height = this.getDocHeight();
        const changed = Math.abs(height - this.lastHeight) > 4;
        if (!force && !changed) return;
        this.lastHeight = height;
        this.post({ type: 'campusHeight', source: this.SOURCE, height, reason });
        this.post({ height });
      });
    },

    init() {
      // Prevenir restauración de scroll del navegador
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

      const start = () => {
        this.send('init', true);
        if ('ResizeObserver' in window) {
          new ResizeObserver(() => this.send('resize')).observe(document.body);
        }
        if ('MutationObserver' in window) {
          new MutationObserver(() => this.send('mutation')).observe(document.body, {
            childList: true,
            subtree: true
          });
        }
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
      } else { start(); }
      window.addEventListener('load', () => this.send('load', true));
      window.addEventListener('resize', () => this.send('window-resize', true));
      window.addEventListener('pageshow', () => this.send('pageshow', true));
    }
  };

  /* ========================================================================
     3. PROGRESO (marcar clases como leídas, localStorage)
     ======================================================================== */
  const Progress = {
    KEY: 'psico-campus-progress',

    getAll() {
      try { return JSON.parse(localStorage.getItem(this.KEY) || '{}'); }
      catch { return {}; }
    },

    isDone(id) { return !!this.getAll()[id]; },

    toggle(id) {
      const all = this.getAll();
      all[id] = !all[id];
      localStorage.setItem(this.KEY, JSON.stringify(all));
      return all[id];
    },

    markDone(id, done = true) {
      const all = this.getAll();
      all[id] = done;
      localStorage.setItem(this.KEY, JSON.stringify(all));
    },

    /** Calcula % de un conjunto de ids */
    percent(ids) {
      if (!ids || !ids.length) return 0;
      const all = this.getAll();
      const done = ids.filter(id => all[id]).length;
      return Math.round((done / ids.length) * 100);
    }
  };

  /* ========================================================================
     4. MODAL (sistema propio, reemplaza alert/confirm)
     ======================================================================== */
  const Modal = {
    open({ title, body, actions = [] }) {
      this.close(false);
      this._returnFocus = document.activeElement;

      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';
      const dialog = document.createElement('div');
      dialog.className = 'modal';
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.tabIndex = -1;

      if (title) {
        const heading = document.createElement('h3');
        heading.className = 'modal__title';
        heading.id = `modal-title-${Date.now()}`;
        heading.textContent = title;
        dialog.setAttribute('aria-labelledby', heading.id);
        dialog.appendChild(heading);
      } else {
        dialog.setAttribute('aria-label', 'Ventana de diálogo');
      }

      const bodyEl = document.createElement('div');
      bodyEl.className = 'modal__body';
      bodyEl.innerHTML = body || '';
      dialog.appendChild(bodyEl);

      const actionsEl = document.createElement('div');
      actionsEl.className = 'modal__actions';
      actions.forEach(action => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn ${action.variant || 'btn--secondary'}`;
        btn.textContent = action.label;
        btn.addEventListener('click', () => {
          this.close();
          action.onClick?.();
        });
        actionsEl.appendChild(btn);
      });
      dialog.appendChild(actionsEl);
      backdrop.appendChild(dialog);

      backdrop.addEventListener('click', event => {
        if (event.target === backdrop) this.close();
      });
      backdrop.addEventListener('keydown', event => this._trapFocus(event, dialog));
      document.body.appendChild(backdrop);
      requestAnimationFrame(() => backdrop.classList.add('is-open'));
      this._el = backdrop;

      const firstTarget = actionsEl.querySelector('button') || dialog;
      setTimeout(() => firstTarget.focus(), 0);
    },

    _trapFocus(event, container) {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.close();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) {
        event.preventDefault();
        container.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },

    confirm({ title, body, confirmLabel = 'Confirmar', cancelLabel = 'Cancelar', onConfirm, variant = 'btn--primary' }) {
      this.open({
        title, body,
        actions: [
          { label: cancelLabel, variant: 'btn--ghost', onClick: () => {} },
          { label: confirmLabel, variant, onClick: onConfirm }
        ]
      });
    },

    close(restoreFocus = true) {
      if (!this._el) return;
      this._el.remove();
      this._el = null;
      if (restoreFocus && this._returnFocus instanceof HTMLElement) {
        this._returnFocus.focus();
      }
    }
  };

  // ESC cierra modal
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') Modal.close(); });

  /* ========================================================================
     5. TOAST (notificación efímera)
     ======================================================================== */
  const Toast = {
    show(message, ms = 2600) {
      let el = document.querySelector('.toast');
      if (!el) {
        el = document.createElement('div');
        el.className = 'toast';
        el.setAttribute('role', 'status');
        el.setAttribute('aria-live', 'polite');
        el.setAttribute('aria-atomic', 'true');
        document.body.appendChild(el);
      }
      el.textContent = message;
      requestAnimationFrame(() => el.classList.add('is-show'));
      clearTimeout(this._t);
      this._t = setTimeout(() => el.classList.remove('is-show'), ms);
    }
  };

  /* ========================================================================
     6. BÚSQUEDA GLOBAL (Ctrl/Cmd+K)
     Usa CONCEPTOS + PROGRAMA de data.js
     ======================================================================== */
  const Search = {
    _activeIndex: -1,

    open() {
      if (typeof CAMPUS_DATA === 'undefined') return;
      this.build();
      this._returnFocus = document.activeElement;
      this._el.classList.add('is-open');
      this._el.setAttribute('aria-hidden', 'false');
      this._input.setAttribute('aria-expanded', 'true');
      this._input.value = '';
      this.render('');
      setTimeout(() => this._input.focus(), 50);
    },

    close() {
      if (!this._el?.classList.contains('is-open')) return;
      this._el.classList.remove('is-open');
      this._el.setAttribute('aria-hidden', 'true');
      this._input.setAttribute('aria-expanded', 'false');
      if (this._returnFocus instanceof HTMLElement) this._returnFocus.focus();
    },

    build() {
      if (this._el) return;
      const el = document.createElement('div');
      el.className = 'search-palette';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `
        <div class="search-palette__panel" role="dialog" aria-modal="true" aria-labelledby="search-title">
          <h2 class="sr-only" id="search-title">Buscar en el campus</h2>
          <label class="sr-only" for="global-search-input">Buscar conceptos, clases, unidades y herramientas</label>
          <input type="search" id="global-search-input" class="search-palette__input"
                 placeholder="Buscar conceptos, clases, unidades y herramientas..." autocomplete="off"
                 role="combobox" aria-autocomplete="list" aria-controls="search-results" aria-expanded="false">
          <div class="search-palette__results" id="search-results" role="listbox" aria-live="polite"></div>
        </div>`;
      el.addEventListener('click', event => {
        if (event.target === el) this.close();
      });
      this._el = el;
      this._input = el.querySelector('.search-palette__input');
      this._results = el.querySelector('.search-palette__results');
      this._input.addEventListener('input', () => this.render(this._input.value));
      this._input.addEventListener('keydown', event => this._handleKeydown(event));
      this._results.addEventListener('click', event => {
        if (event.target.closest('a')) this.close();
      });
      document.body.appendChild(el);
    },

    _resolvePath(href) {
      if (!href || href === '#') return href || '#';
      if (location.pathname.includes('/units/')) return href.replace(/^units\//, '');
      return href;
    },

    collect() {
      const data = CAMPUS_DATA;
      const items = [];
      (data.CONCEPTOS || []).forEach(concept => items.push({
        title: concept.termino,
        meta: `Glosario · Unidad ${concept.unidad}`,
        icon: 'book',
        href: concept.href || 'units/glosario.html'
      }));
      (data.PROGRAMA || []).forEach(entry => {
        if (entry.tipo === 'clase' || entry.tipo === 'examen') {
          items.push({
            title: entry.titulo,
            meta: entry.unidad ? `Clase · Unidad ${entry.unidad}` : 'Evaluación',
            icon: 'calendar',
            href: entry.href || 'index.html#cronograma'
          });
        }
      });
      (data.UNIDADES || []).forEach(unit => items.push({
        title: `Unidad ${unit.numero}: ${unit.titulo}`,
        meta: 'Unidad',
        icon: 'stack',
        href: unit.href
      }));
      [
        ['Lector de PDFs', 'Herramienta de lectura', 'pdf', 'units/lector-pdf.html'],
        ['Mapa conceptual', 'Herramienta de estudio', 'map', 'units/mapa.html'],
        ['Glosario', 'Herramienta de consulta', 'book', 'units/glosario.html'],
        ['Quiz de pulsión y sexualidad', 'Autoevaluación · Unidad 3', 'quiz', 'units/quiz-u3.html'],
        ['Laboratorio de respuestas', 'Escritura y práctica para parciales', 'notes', 'units/laboratorio-respuestas.html'],
        ['Tutor de estudio', 'Herramienta formativa', 'sparkles', 'units/tutor-ia.html'],
        ['Simulador de casos', 'Herramienta formativa', 'microscope', 'units/simulador.html'],
      ].forEach(([title, meta, icon, href]) => items.push({ title, meta, icon, href }));

      return items.map(item => ({ ...item, href: this._resolvePath(item.href) }));
    },

    render(query) {
      const q = query.trim().toLocaleLowerCase('es');
      let items = this.collect();
      if (q) {
        items = items.filter(item =>
          item.title.toLocaleLowerCase('es').includes(q) || item.meta.toLocaleLowerCase('es').includes(q)
        );
      }
      items = items.slice(0, 10);
      this._activeIndex = -1;
      this._input.removeAttribute('aria-activedescendant');

      if (!items.length) {
        this._results.innerHTML = `<div class="search-palette__empty">Sin resultados para "${this._escape(query)}"</div>`;
        return;
      }
      this._results.innerHTML = items.map((item, index) => `
        <a class="search-palette__result" id="search-result-${index}" role="option" aria-selected="false"
           href="${this._escape(item.href)}">
          <span class="search-palette__result-icon">${ICONS.svg(item.icon, 18)}</span>
          <span>
            <span class="search-palette__result-title">${this._escape(item.title)}</span>
            <span class="search-palette__result-meta">${this._escape(item.meta)}</span>
          </span>
        </a>`).join('');
    },

    _handleKeydown(event) {
      const results = [...this._results.querySelectorAll('.search-palette__result')];
      if (event.key === 'Escape') {
        event.preventDefault();
        this.close();
        return;
      }
      if (!results.length) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this._setActive((this._activeIndex + 1) % results.length, results);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this._setActive((this._activeIndex - 1 + results.length) % results.length, results);
      } else if (event.key === 'Enter' && this._activeIndex >= 0) {
        event.preventDefault();
        results[this._activeIndex].click();
      }
    },

    _setActive(index, results) {
      results.forEach((result, resultIndex) => {
        const active = resultIndex === index;
        result.classList.toggle('is-active', active);
        result.setAttribute('aria-selected', String(active));
      });
      this._activeIndex = index;
      const activeResult = results[index];
      this._input.setAttribute('aria-activedescendant', activeResult.id);
      activeResult.scrollIntoView({ block: 'nearest' });
    },

    _escape(value) {
      return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[character]));
    }
  };

  // Atajos de teclado
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      Search.open();
    }
    if (event.key === 'Escape') Search.close();
  });

  /* ========================================================================
     7. UTILIDADES DE FECHA (para el hero dinámico y el cronograma)
     ======================================================================== */
  const Dates = {
    MONTHS_ES: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    MONTHS_LONG: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    DAYS_ES: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],

    /** Convierte "2026-03-16" o {año,mes,dia} a Date */
    toDate(entry) {
      if (entry instanceof Date) return entry;
      if (typeof entry === 'string') return new Date(entry + 'T00:00:00');
      if (entry && entry.año) return new Date(entry.año, (entry.mes || 1) - 1, entry.dia || 1);
      return new Date();
    },

    /** Diferencia en días (positivo = futuro, negativo = pasado) */
    daysUntil(dateEntry) {
      const target = this.toDate(dateEntry);
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      target.setHours(0, 0, 0, 0);
      return Math.round((target - now) / 86400000);
    },

    /** ¿Es hoy? */
    isToday(dateEntry) { return this.daysUntil(dateEntry) === 0; },

    formatLong(dateEntry) {
      const d = this.toDate(dateEntry);
      return `${this.DAYS_ES[d.getDay()]} ${d.getDate()} de ${this.MONTHS_LONG[d.getMonth()]}`;
    },

    /** Dada una lista de entradas con fecha, devuelve {pasadas, actual, proxima} */
    statusOf(entries) {
      const sorted = entries
        .map(e => ({ ...e, _days: this.daysUntil(e.fecha) }))
        .sort((a, b) => a._days - b._days);
      const proxima = sorted.find(e => e._days >= 0);
      const actual = sorted.find(e => e._days === 0);
      const pasadas = sorted.filter(e => e._days < 0);
      return { proxima, actual, pasadas, all: sorted };
    }
  };

  /* ========================================================================
     8. RENDER DE NAV (inyecta el header en cualquier página)
     Marcado: <div data-ui="nav" data-active="inicio"></div>
     ======================================================================== */
  const Nav = {
    render() {
      const mount = document.querySelector('[data-ui="nav"]');
      if (!mount) return;
      const active = mount.dataset.active || '';
      const depth = mount.dataset.depth || ''; // '../' si está en units/

      const links = [
        { key: 'inicio', label: 'Inicio', href: `${depth}index.html` },
        { key: 'unidades', label: 'Unidades', href: `${depth}index.html#unidades` },
        { key: 'herramientas', label: 'Herramientas', href: `${depth}index.html#herramientas` },
        { key: 'cronograma', label: 'Cronograma', href: `${depth}index.html#cronograma` },
        { key: 'final', label: 'Final', href: `${depth}index.html#final` },
      ];
      const renderLinks = (mobile = false) => links.map(l => `
        <a class="${mobile ? 'nav__mobile-link' : 'nav__link'} ${active === l.key ? 'is-active' : ''}"
           href="${l.href}"${active === l.key ? ' aria-current="page"' : ''}>${l.label}</a>
      `).join('');

      mount.innerHTML = `
        <nav class="nav" aria-label="Navegación principal">
          <div class="nav__inner">
            <a class="nav__brand" href="${depth}index.html">
              <span class="nav__brand-dot"></span>
              Psicoanálisis
            </a>
            <div class="nav__links">
              ${renderLinks()}
            </div>
            <div class="nav__actions">
              <button class="icon-btn" type="button" title="Buscar (Ctrl+K)" aria-label="Buscar" id="nav-search">
                ${ICONS.svg('search', 20)}
              </button>
              <button class="icon-btn" type="button" title="Cambiar tema" aria-label="Cambiar tema" id="theme-toggle">
                ${ICONS.svg(Theme.current() === 'dark' ? 'sun' : 'moon', 20)}
              </button>
              <button class="icon-btn nav__menu-toggle" type="button" aria-label="Abrir menú"
                      aria-expanded="false" aria-controls="nav-mobile" id="nav-menu-toggle">
                ${ICONS.svg('list', 20)}
              </button>
            </div>
          </div>
          <div class="nav__mobile" id="nav-mobile" hidden>
            ${renderLinks(true)}
          </div>
        </nav>`;

      const searchButton = document.getElementById('nav-search');
      const themeButton = document.getElementById('theme-toggle');
      const menuButton = document.getElementById('nav-menu-toggle');
      const mobileMenu = document.getElementById('nav-mobile');

      searchButton?.addEventListener('click', () => Search.open());
      themeButton?.addEventListener('click', () => {
        Theme.toggle();
        this.refreshThemeIcon();
      });

      const setMenuOpen = (open) => {
        if (!menuButton || !mobileMenu) return;
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        menuButton.innerHTML = ICONS.svg(open ? 'x' : 'list', 20);
        mobileMenu.hidden = !open;
      };

      menuButton?.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
      });
      mobileMenu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenuOpen(false);
      });
    },

    refreshThemeIcon() {
      const btn = document.getElementById('theme-toggle');
      if (btn) btn.innerHTML = ICONS.svg(Theme.current() === 'dark' ? 'sun' : 'moon', 20);
    }
  };

  /* ========================================================================
     9. API PÚBLICA
     ======================================================================== */
  window.CampusUI = {
    Theme, Embed, Progress, Modal, Toast, Search, Dates, Nav,
    /** Resuelve un href root-relative de data.js según la profundidad de la página.
        data.js guarda rutas desde la raíz (ej. "units/clase-01.html"); si estamos
        dentro de /units/, hay que quitar el prefijo "units/" para que sea hermano. */
    path(href) {
      if (!href) return '#';
      if (location.pathname.includes('/units/')) return href.replace(/^units\//, '');
      return href;
    },
    toggleTheme() { Theme.toggle(); Nav.refreshThemeIcon(); },
    search() { Search.open(); },
    confirm(opts) { Modal.confirm(opts); },
    toast(msg, ms) { Toast.show(msg, ms); },
    init() {
      Theme.init();
      Embed.init();
      Nav.render();
    }
  };

  // Auto-init al cargar
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => CampusUI.init());
  } else {
    CampusUI.init();
  }
})();
