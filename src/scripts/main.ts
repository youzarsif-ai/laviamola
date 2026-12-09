/* Laviamola — interazioni leggere, senza librerie esterne. */
import { initConsent, track } from './consent';

(window as unknown as { __lvm: boolean }).__lvm = true;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ── Header: stato "scrolled" + pulsante WhatsApp flottante ── */
const header = document.querySelector<HTMLElement>('[data-header]');
const fab = document.querySelector<HTMLElement>('[data-fab]');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);
  fab?.classList.toggle('is-visible', y > 520);
  ticking = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
onScroll();

/* ── Menu mobile ── */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const menuLabel = document.querySelector<HTMLElement>('[data-menu-label]');
function setMenu(open: boolean) {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  if (menuLabel) menuLabel.textContent = open ? 'Chiudi il menu' : 'Apri il menu';
  document.documentElement.style.overflow = open ? 'hidden' : '';
  header?.classList.toggle('is-scrolled', open || window.scrollY > 24);
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    menu.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
  } else {
    menu.classList.remove('is-open');
    window.setTimeout(() => (menu.hidden = true), reduceMotion ? 0 : 400);
  }
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ── Animazioni di ingresso allo scroll ── */
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
  Array.from(group.children).forEach((child, i) => {
    const el = child as HTMLElement;
    if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', group.dataset.stagger || '');
    el.style.setProperty('--i', String(i));
  });
});
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  el.querySelectorAll<HTMLElement>('.line').forEach((line, i) => line.style.setProperty('--l', String(i)));
});

const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-split], [data-draw], [data-sheen]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealTargets.forEach((el) => io.observe(el));
}

/* ── Bagliore delle card che segue il cursore ── */
if (finePointer && !reduceMotion) {
  document.addEventListener(
    'pointermove',
    (e) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.card--glow');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );

  /* Pulsanti "magnetici" */
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}

/* ── Parallasse leggera e avanzamento linea del processo ── */
const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
const progress = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'));
if (!reduceMotion && (parallax.length || progress.length)) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    for (const el of parallax) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const speed = Number(el.dataset.parallax) || 0.15;
      el.style.transform = `translate3d(0, ${(r.top + r.height / 2 - vh / 2) * -speed}px, 0)`;
    }
    for (const el of progress) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      el.style.setProperty('--progress', p.toFixed(3));
      // ogni passo si "accende" quando la linea lo raggiunge
      el.querySelectorAll<HTMLElement>('[data-step]').forEach((step) => {
        step.classList.toggle('is-lit', step.getBoundingClientRect().top + 28 < vh * 0.6);
      });
    }
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
} else {
  progress.forEach((el) => {
    el.style.setProperty('--progress', '1');
    el.querySelectorAll('[data-step]').forEach((step) => step.classList.add('is-lit'));
  });
}

/* ── Slider prima / dopo (accessibile da tastiera tramite input range) ── */
document.querySelectorAll<HTMLElement>('[data-compare]').forEach((box) => {
  const range = box.querySelector<HTMLInputElement>('input[type="range"]');
  if (!range) return;
  const stage = box.querySelector<HTMLElement>('.compare__stage') || box;
  const set = (v: number) => box.style.setProperty('--pos', `${v}%`);
  range.addEventListener('input', () => set(Number(range.value)));
  set(Number(range.value));
  // Trascinamento con mouse, dito o penna: un tocco sposta subito il cursore
  const fromPointer = (e: PointerEvent) => {
    const r = stage.getBoundingClientRect();
    const v = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    range.value = String(Math.round(v));
    set(v);
  };
  let dragging = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    box.classList.remove('is-hinting');
    box.classList.add('is-dragging');
    stage.setPointerCapture(e.pointerId);
    fromPointer(e);
  });
  stage.addEventListener('pointermove', (e) => { if (dragging) fromPointer(e); });
  stage.addEventListener('dragstart', (e) => e.preventDefault());
  const stop = () => { dragging = false; box.classList.remove('is-dragging'); };
  stage.addEventListener('pointerup', stop);
  stage.addEventListener('pointercancel', stop);
  // Piccolo "invito" iniziale a trascinare, una sola volta
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const hint = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        hint.disconnect();
        box.classList.add('is-hinting');
        window.setTimeout(() => box.classList.remove('is-hinting'), 1600);
      },
      { threshold: 0.6 },
    );
    hint.observe(box);
  }
});

/* ── Schede (tablist): click, frecce, Home/Fine ── */
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((list) => {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') || '');
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
    // su mobile la scheda attiva resta visibile nella fila scorrevole
    if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };
  list.addEventListener('click', (e) => {
    const tab = (e.target as HTMLElement).closest<HTMLButtonElement>('[role="tab"]');
    if (tab) select(tab);
  });
  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(tabs[(next + tabs.length) % tabs.length], true);
  });
});

/* ── Filtri galleria ── */
document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((group) => {
  const target = document.getElementById(group.dataset.filterGroup || '');
  if (!target) return;
  group.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-filter]');
    if (!btn) return;
    const value = btn.dataset.filter;
    group.querySelectorAll('button[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    target.querySelectorAll<HTMLElement>('[data-category]').forEach((item) => {
      const show = value === 'all' || item.dataset.category === value;
      item.hidden = !show;
    });
    const live = document.querySelector('[data-filter-status]');
    if (live) {
      const n = target.querySelectorAll('[data-category]:not([hidden])').length;
      live.textContent = `${n} ${n === 1 ? 'elemento mostrato' : 'elementi mostrati'}`;
    }
  });
});

/* ── Mappa caricata solo su richiesta (privacy + performance) ── */
document.querySelectorAll<HTMLButtonElement>('[data-map-load]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const wrap = btn.closest<HTMLElement>('[data-map]');
    if (!wrap) return;
    const iframe = document.createElement('iframe');
    iframe.src = btn.dataset.mapLoad || '';
    iframe.title = 'Mappa: Laviamola, Viale Alcide De Gasperi 73, Crema';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    wrap.querySelector('[data-map-placeholder]')?.remove();
    wrap.appendChild(iframe);
    track('map_load', {});
  });
});

/* ── Carosello recensioni: scroll-snap nativo + frecce, trascinamento, autoplay discreto ── */
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
  const list = root.querySelector<HTMLElement>('[data-track-list]');
  if (!list) return;
  const slides = Array.from(list.querySelectorAll<HTMLElement>('[data-slide]'));
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-next]');
  const count = root.querySelector<HTMLElement>('[data-count]');
  const progress = root.querySelector<HTMLElement>('[data-rv-progress]');
  const auto = root.querySelector<HTMLButtonElement>('[data-autoplay]');
  const total = slides.length;
  let current = -1;

  const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : list.clientWidth);
  const maxScroll = () => list.scrollWidth - list.clientWidth;
  const atEnd = () => list.scrollLeft >= maxScroll() - 4;

  const goTo = (i: number) => {
    const idx = (i + total) % total;
    list.scrollTo({ left: slides[idx].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const update = () => {
    const raw = Math.round(list.scrollLeft / step());
    // A fine corsa l'ultima card visibile è quella "attiva"
    const idx = atEnd() ? total - 1 : Math.min(total - 1, Math.max(0, raw));
    if (idx !== current) {
      current = idx;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === idx));
      if (count) {
        count.textContent = String(idx + 1).padStart(2, '0');
        count.classList.remove('is-tick');
        void count.offsetWidth;
        count.classList.add('is-tick');
      }
    }
    const max = maxScroll();
    const visible = list.clientWidth / list.scrollWidth;
    progress?.style.setProperty('--p', String(max > 0 ? visible + (1 - visible) * (list.scrollLeft / max) : 1));
    if (prev) prev.disabled = list.scrollLeft <= 4;
    if (next) next.disabled = max <= 4;
  };

  let raf = 0;
  list.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  }, { passive: true });
  window.addEventListener('resize', update);

  prev?.addEventListener('click', () => { stop(); goTo(current - 1); });
  next?.addEventListener('click', () => { stop(); atEnd() ? goTo(0) : goTo(current + 1); });
  list.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stop(); atEnd() ? goTo(0) : goTo(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); goTo(current - 1); }
  });

  // Trascinamento col mouse (al tocco basta lo scroll nativo)
  if (finePointer) {
    let startX = 0, startLeft = 0, moved = false, down = false;
    list.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = list.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) { moved = true; list.classList.add('is-grabbing'); stop(); }
      if (moved) list.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      list.classList.remove('is-grabbing');
      // Riaggancia alla card più vicina nella direzione del gesto
      const pos = list.scrollLeft / step();
      const delta = list.scrollLeft - startLeft;
      const target = Math.abs(delta) < step() * 0.12 ? Math.round(startLeft / step()) : delta > 0 ? Math.ceil(pos) : Math.floor(pos);
      goTo(Math.max(0, Math.min(total - 1, target)));
    });
    list.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    list.addEventListener('dragstart', (e) => e.preventDefault());
  }

  // Autoplay: lento, si ferma con hover/focus/fuori schermo/scheda nascosta; spento con riduzione movimento
  let timer = 0, playing = false, inView = false, hovered = false, focused = false;
  const tick = () => { atEnd() ? goTo(0) : goTo(current + 1); };
  const sync = () => {
    clearInterval(timer);
    if (playing && inView && !hovered && !focused && !document.hidden) timer = window.setInterval(tick, 6500);
  };
  function stop() {
    if (!playing) return;
    playing = false;
    auto?.setAttribute('aria-pressed', 'false');
    auto?.setAttribute('aria-label', 'Avvia scorrimento automatico');
    sync();
  }
  if (auto && !reduceMotion && total > 1) {
    auto.hidden = false;
    playing = true;
    auto.setAttribute('aria-pressed', 'true');
    auto.setAttribute('aria-label', 'Metti in pausa lo scorrimento automatico');
    auto.addEventListener('click', () => {
      playing = !playing;
      auto.setAttribute('aria-pressed', String(playing));
      auto.setAttribute('aria-label', playing ? 'Metti in pausa lo scorrimento automatico' : 'Avvia scorrimento automatico');
      sync();
    });
    root.addEventListener('pointerenter', () => { hovered = true; sync(); });
    root.addEventListener('pointerleave', () => { hovered = false; sync(); });
    list.addEventListener('focusin', () => { focused = true; sync(); });
    list.addEventListener('focusout', () => { focused = false; sync(); });
    document.addEventListener('visibilitychange', sync);
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.35 }).observe(list);
  }

  root.setAttribute('data-ready', '');
  update();
});

/* ── Tracciamento KPI (attivo solo con consenso analytics) ── */
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (!el) return;
  track(el.dataset.track!, { link_location: el.dataset.trackLabel || 'page', page_path: location.pathname });
});

initConsent();
