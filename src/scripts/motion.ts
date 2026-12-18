/**
 * Lofcik Studio — Unified Architectural Motion & UX Engine (v2.4)
 * Strict WAI-ARIA tablist support, proximity spotlight, hero tilt, hover/touch prefetch,
 * pointerdown fast response, rapid-action pacing, FAQ accordions & scroll reveals.
 */

declare global {
  interface Window {
    lofcikSyncRange?: (input: HTMLInputElement | null) => void;
    lofcikMotionInit?: boolean;
  }
}

export function syncRangeFill(input: HTMLInputElement | null): void {
  if (!input) return;
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const val = Number(input.value || 0);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  input.style.setProperty('--range-pct', `${Math.max(0, Math.min(100, pct))}%`);
}

function initRangeSliders(): void {
  window.lofcikSyncRange = syncRangeFill;
  document.querySelectorAll<HTMLInputElement>('input[type="range"].styled-range').forEach((input) => {
    syncRangeFill(input);
    input.addEventListener('input', () => syncRangeFill(input));
    input.addEventListener('change', () => syncRangeFill(input));
  });
}

function initSpotlights(reducedMotion: boolean, canHover: boolean): void {
  if (reducedMotion || !canHover) return;

  document.querySelectorAll<HTMLElement>('[data-spotlight-group]').forEach((group) => {
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const getItems = () => Array.from(group.querySelectorAll<HTMLElement>('[data-spotlight]'));

    const update = () => {
      rafId = 0;
      getItems().forEach((el) => {
        const rect = el.getBoundingClientRect();
        const x = lastX - rect.left;
        const y = lastY - rect.top;
        el.style.setProperty('--mx', `${x.toFixed(1)}px`);
        el.style.setProperty('--my', `${y.toFixed(1)}px`);

        const inside = lastX >= rect.left && lastX <= rect.right && lastY >= rect.top && lastY <= rect.bottom;
        const nearX = Math.max(0, Math.max(rect.left - lastX, lastX - rect.right));
        const nearY = Math.max(0, Math.max(rect.top - lastY, lastY - rect.bottom));
        const dist = Math.hypot(nearX, nearY);

        el.style.setProperty('--spot-o', inside ? '1' : '0');
        el.style.setProperty('--spot-border-o', dist < 180 ? '1' : '0');
      });
    };

    group.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(update);
    });

    group.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      getItems().forEach((el) => {
        el.style.setProperty('--spot-o', '0');
        el.style.setProperty('--spot-border-o', '0');
      });
    });
  });

  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((el) => {
    if (el.closest('[data-spotlight-group]')) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(lastX - rect.left).toFixed(1)}px`);
      el.style.setProperty('--my', `${(lastY - rect.top).toFixed(1)}px`);
      el.style.setProperty('--spot-o', '1');
      el.style.setProperty('--spot-border-o', '1');
    };

    el.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(update);
    });

    el.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      el.style.setProperty('--spot-o', '0');
      el.style.setProperty('--spot-border-o', '0');
    });
  });
}

function initTilt(reducedMotion: boolean, canHover: boolean): void {
  if (reducedMotion || !canHover) return;

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const floatEl = card.querySelector<HTMLElement>('[data-tilt-float]');
    let rafId = 0;
    let targetRx = 0;
    let targetRy = 0;
    let targetFx = 0;
    let targetFy = 0;

    card.style.transformStyle = 'preserve-3d';
    card.style.willChange = 'transform';

    const apply = () => {
      rafId = 0;
      card.style.transform = `perspective(1100px) rotateX(${targetRx.toFixed(2)}deg) rotateY(${targetRy.toFixed(2)}deg)`;
      if (floatEl) {
        floatEl.style.transform = `translate3d(${targetFx.toFixed(1)}px, ${targetFy.toFixed(1)}px, 24px)`;
      }
    };

    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      card.style.transition = 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)';
      if (floatEl) floatEl.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
    });

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      targetRy = px * 7;
      targetRx = -py * 7;
      targetFx = -px * 12;
      targetFy = -py * 10;
      if (!rafId) rafId = requestAnimationFrame(apply);
    });

    card.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      card.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
      card.style.transform = '';
      if (floatEl) {
        floatEl.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
        floatEl.style.transform = '';
      }
    });
  });
}

function initSlidingTabs(): void {
  const shells = document.querySelectorAll<HTMLElement>('.seg-tabs-shell, .ba-tabs-shell');

  shells.forEach((shell) => {
    const tablist = shell.querySelector<HTMLElement>('[role="tablist"]');
    if (!tablist) return;

    const buttons = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    if (buttons.length < 2) return;

    // Place indicator inside shell as a SIBLING of role="tablist" for strict WAI-ARIA compliance
    let indicator = shell.querySelector<HTMLSpanElement>(':scope > .seg-indicator');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'seg-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      shell.prepend(indicator);
    }
    shell.classList.add('has-indicator');

    const syncRovingTabindex = (activeBtn: HTMLButtonElement) => {
      buttons.forEach((b) => {
        b.setAttribute('tabindex', b === activeBtn ? '0' : '-1');
      });
    };

    const move = (instant = false) => {
      const active =
        buttons.find((b) => b.classList.contains('is-active') || b.getAttribute('aria-selected') === 'true') ||
        buttons[0];
      if (!active || !indicator) return;

      syncRovingTabindex(active);

      const shellRect = shell.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      const left = activeRect.left - shellRect.left;
      const width = activeRect.width;

      if (instant) {
        const prev = indicator.style.transition;
        indicator.style.transition = 'none';
        indicator.style.width = `${width}px`;
        indicator.style.transform = `translate3d(${left}px, 0, 0)`;
        void indicator.offsetWidth;
        indicator.style.transition = prev;
      } else {
        indicator.style.width = `${width}px`;
        indicator.style.transform = `translate3d(${left}px, 0, 0)`;
      }
    };

    move(true);

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        requestAnimationFrame(() => move(false));
      });

      btn.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % buttons.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + buttons.length) % buttons.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = buttons.length - 1;

        if (nextIdx >= 0) {
          e.preventDefault();
          const target = buttons[nextIdx];
          target.focus();
          target.click();
        }
      });
    });

    tablist.addEventListener('scroll', () => move(true), { passive: true });
    window.addEventListener('resize', () => move(true));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => move(true)).catch(() => {});
    }
  });
}

function initFastPress(): void {
  const selector = '.seg-tab, .ba-tab, .bs-preset, .city-pill';
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>(selector);
      if (!target || target.disabled) return;
      target.dataset.pdownHandled = String(Date.now());
      target.click();
    },
    { capture: true }
  );

  document.addEventListener(
    'click',
    (e) => {
      if (e.detail === 0) return; // Allow keyboard Enter/Space clicks
      const target = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>(selector);
      if (!target || !target.dataset.pdownHandled) return;
      const elapsed = Date.now() - Number(target.dataset.pdownHandled);
      delete target.dataset.pdownHandled;
      if (elapsed < 600) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    { capture: true }
  );
}

function initCheckboxBursts(): void {
  let lastTickTime = 0;

  document.addEventListener('change', (e) => {
    const target = e.target as HTMLInputElement | null;
    if (!target || !target.matches('.ui-check-input')) return;
    const wrap = target.closest<HTMLElement>('.ui-check-wrap');
    if (!wrap) return;

    const now = Date.now();
    const isRapid = now - lastTickTime < 450;
    lastTickTime = now;

    wrap.classList.toggle('is-rapid', isRapid);
    wrap.classList.remove('is-just-checked');
    if (target.checked && !isRapid) {
      void wrap.offsetWidth;
      wrap.classList.add('is-just-checked');
      window.setTimeout(() => wrap.classList.remove('is-just-checked'), 650);
    }
  });
}

function initPrefetch(): void {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') return;

  const prefetched = new Set<string>();
  const hoverTimers = new WeakMap<HTMLAnchorElement, number>();

  const prefetchUrl = (anchor: HTMLAnchorElement) => {
    const rawHref = anchor.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;
    let url: URL;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;

    const clean = url.pathname + url.search;
    if (prefetched.has(clean)) return;
    prefetched.add(clean);

    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url.toString();
    document.head.appendChild(link);
  };

  document.addEventListener(
    'pointerenter',
    (e) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>('a[href]');
      if (!anchor || hoverTimers.has(anchor)) return;
      const timer = window.setTimeout(() => {
        hoverTimers.delete(anchor);
        prefetchUrl(anchor);
      }, 65);
      hoverTimers.set(anchor, timer);
    },
    { capture: true, passive: true }
  );

  document.addEventListener(
    'pointerleave',
    (e) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>('a[href]');
      if (!anchor) return;
      const timer = hoverTimers.get(anchor);
      if (timer) {
        window.clearTimeout(timer);
        hoverTimers.delete(anchor);
      }
    },
    { capture: true, passive: true }
  );

  document.addEventListener(
    'touchstart',
    (e) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>('a[href]');
      if (anchor) prefetchUrl(anchor);
    },
    { capture: true, passive: true }
  );
}

function initSmoothAccordions(reducedMotion: boolean): void {
  if (reducedMotion) return;

  document.querySelectorAll<HTMLDetailsElement>('details.faq-item, details.dist-faq-item').forEach((details) => {
    const summary = details.querySelector<HTMLElement>('summary');
    if (!summary) return;

    let anim: Animation | null = null;
    let isClosing = false;
    let isExpanding = false;

    const finish = (open: boolean) => {
      details.open = open;
      anim = null;
      isClosing = false;
      isExpanding = false;
      details.style.height = '';
      details.style.overflow = '';
    };

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      details.style.overflow = 'hidden';

      if (isClosing || !details.open) {
        isExpanding = true;
        isClosing = false;
        const startHeight = `${details.offsetHeight}px`;
        details.open = true;
        requestAnimationFrame(() => {
          const endHeight = `${details.scrollHeight}px`;
          if (anim) anim.cancel();
          anim = details.animate(
            { height: [startHeight, endHeight] },
            { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          anim.onfinish = () => finish(true);
          anim.oncancel = () => {
            isExpanding = false;
          };
        });
      } else if (isExpanding || details.open) {
        isClosing = true;
        isExpanding = false;
        const startHeight = `${details.offsetHeight}px`;
        const endHeight = `${summary.offsetHeight}px`;
        if (anim) anim.cancel();
        anim = details.animate(
          { height: [startHeight, endHeight] },
          { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        anim.onfinish = () => finish(false);
        anim.oncancel = () => {
          isClosing = false;
        };
      }
    });
  });
}

function initScrollReveals(): void {
  const reveals = document.querySelectorAll<HTMLElement>('.reveal, .reveal-stagger');
  if (reveals.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('has-reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -28px 0px' }
  );

  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });
}

export function initMotion(): void {
  if (window.lofcikMotionInit) return;
  window.lofcikMotionInit = true;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  initRangeSliders();
  initSpotlights(reducedMotion, canHover);
  initTilt(reducedMotion, canHover);
  initSlidingTabs();
  initFastPress();
  initCheckboxBursts();
  initPrefetch();
  initSmoothAccordions(reducedMotion);
  initScrollReveals();
}

initMotion();
