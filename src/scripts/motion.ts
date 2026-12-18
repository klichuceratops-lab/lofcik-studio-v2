/**
 * Lofcik Studio — Unified Architectural Motion Engine (v2.3)
 * Zero external deps, 60fps RAF-throttled, prefers-reduced-motion aware.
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

  // Grouped proximity spotlights (neighbor borders glow softly as cursor glides)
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

  // Standalone spotlight cards (outside any group)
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
      targetRy = px * 7; // ±3.5deg
      targetRx = -py * 7;
      targetFx = -px * 12; // subtle opposite parallax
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
  const containers = document.querySelectorAll<HTMLElement>('.seg-tabs, .ba-tabs');
  containers.forEach((group) => {
    const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('.seg-tab, .ba-tab'));
    if (buttons.length < 2) return;

    let indicator = group.querySelector<HTMLSpanElement>(':scope > .seg-indicator');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'seg-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      group.prepend(indicator);
    }
    group.classList.add('has-indicator');

    const move = (instant = false) => {
      const active = group.querySelector<HTMLButtonElement>('.is-active') || buttons[0];
      if (!active || !indicator) return;
      if (instant) {
        const prev = indicator.style.transition;
        indicator.style.transition = 'none';
        indicator.style.width = `${active.offsetWidth}px`;
        indicator.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
        void indicator.offsetWidth;
        indicator.style.transition = prev;
      } else {
        indicator.style.width = `${active.offsetWidth}px`;
        indicator.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
      }
    };

    move(true);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        requestAnimationFrame(() => move(false));
      });
    });

    window.addEventListener('resize', () => move(true));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => move(true)).catch(() => {});
    }
  });
}

function initCheckboxBursts(): void {
  document.addEventListener('change', (e) => {
    const target = e.target as HTMLInputElement | null;
    if (!target || !target.matches('.ui-check-input')) return;
    const wrap = target.closest<HTMLElement>('.ui-check-wrap');
    if (!wrap) return;

    wrap.classList.remove('is-just-checked');
    if (target.checked) {
      void wrap.offsetWidth;
      wrap.classList.add('is-just-checked');
      window.setTimeout(() => wrap.classList.remove('is-just-checked'), 650);
    }
  });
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
            { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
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
          { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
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
  initCheckboxBursts();
  initSmoothAccordions(reducedMotion);
  initScrollReveals();
}

initMotion();
