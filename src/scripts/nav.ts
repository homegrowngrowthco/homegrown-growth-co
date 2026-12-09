// HOMEGROWN GROWTH CO. — nav.ts
// Imported once via BaseLayout. Astro bundles via Vite, hashes, and defers.

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget(opts: {
        url: string;
        parentElement: HTMLElement;
        prefill: Record<string, unknown>;
        utm: Record<string, unknown>;
      }): void;
    };
  }
}

(() => {
  // Services menu. With a mouse, hover opens it; the click that usually follows a hover
  // must not close it again (the bug in the first drafts). Keyboard activation
  // (click event with detail 0) and touch still toggle it.
  const ddBtn = document.querySelector<HTMLButtonElement>('.hdr__dd-btn');
  const mega = document.getElementById('svc-menu');
  const ddItem = document.querySelector<HTMLElement>('.hdr__item--dd');

  if (ddBtn && mega && ddItem) {
    let hoverTimer: number | undefined;
    const setMega = (open: boolean) => {
      ddBtn.setAttribute('aria-expanded', String(open));
      mega.hidden = !open;
    };
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    ddBtn.addEventListener('click', (e) => {
      if (finePointer && e.detail > 0) {
        window.clearTimeout(hoverTimer);
        setMega(true);
        return;
      }
      setMega(ddBtn.getAttribute('aria-expanded') !== 'true');
    });
    if (finePointer) {
      [ddItem, mega].forEach((el) => {
        el.addEventListener('mouseenter', () => {
          window.clearTimeout(hoverTimer);
          setMega(true);
        });
        el.addEventListener('mouseleave', () => {
          hoverTimer = window.setTimeout(() => setMega(false), 160);
        });
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && ddBtn.getAttribute('aria-expanded') === 'true') {
        setMega(false);
        ddBtn.focus();
      }
    });
    document.addEventListener('click', (e) => {
      const t = e.target;
      if (t instanceof Node && !ddItem.contains(t) && !mega.contains(t)) setMega(false);
    });
    mega.addEventListener('focusout', (e) => {
      const next = e.relatedTarget;
      if (next instanceof Node && !mega.contains(next) && next !== ddBtn) setMega(false);
    });
  }

  // Mobile menu (below 900px)
  const burger = document.querySelector<HTMLButtonElement>('.burger');
  const mobile = document.getElementById('mobile-menu');
  if (burger && mobile) {
    const setMobile = (open: boolean) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mobile.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setMobile(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobile.hidden) {
        setMobile(false);
        burger.focus();
      }
    });
    mobile.addEventListener('click', (e) => {
      const t = e.target;
      if (t instanceof Element && t.closest('a')) setMobile(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 899 && !mobile.hidden) setMobile(false);
    });
  }

  // Mobile services group
  const groupBtn = document.querySelector<HTMLButtonElement>('.mobile__group-btn');
  const groupSub = document.getElementById('mobile-svc');
  if (groupBtn && groupSub) {
    groupBtn.addEventListener('click', () => {
      const open = groupBtn.getAttribute('aria-expanded') !== 'true';
      groupBtn.setAttribute('aria-expanded', String(open));
      groupSub.hidden = !open;
    });
  }

  // The current page is marked server-side in Nav.astro; no client-side logic needed.

  // Scroll fade-up animations
  const fadeEls = document.querySelectorAll<HTMLElement>('.fade-up');
  if (fadeEls.length > 0) {
    const show = (el: HTMLElement) => el.classList.add('visible');
    const vh = window.innerHeight;
    fadeEls.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) show(el);
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target instanceof HTMLElement) {
              show(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 },
      );
      fadeEls.forEach((el) => {
        if (!el.classList.contains('visible')) io.observe(el);
      });
    } else {
      fadeEls.forEach(show);
    }

    // Nuclear fallback: nothing stays invisible after 1.5s
    setTimeout(() => fadeEls.forEach(show), 1500);
  }

  // Calendly embed — only present on /roi-call
  const calendlyTarget = document.getElementById('calendly-embed');
  if (calendlyTarget) {
    const initCalendly = () => {
      if (window.Calendly) {
        window.Calendly.initInlineWidget({
          url: 'https://calendly.com/homegrown-growth-co/homegrown-growth-ian',
          parentElement: calendlyTarget,
          prefill: {},
          utm: {},
        });
      }
    };
    if (window.Calendly) initCalendly();
    else window.addEventListener('load', initCalendly);

    // Conversion tracking: fire a GA4 key event + Clarity custom event when a
    // visitor completes a Calendly booking (the highest-value conversion).
    window.addEventListener('message', (e) => {
      if (e.origin !== 'https://calendly.com') return;
      const data = e.data as { event?: string } | null;
      if (data?.event !== 'calendly.event_scheduled') return;
      const w = window as unknown as { gtag?: (...a: unknown[]) => void; clarity?: (...a: unknown[]) => void };
      w.gtag?.('event', 'book_roi_call', { method: 'calendly' });
      w.clarity?.('event', 'book_roi_call');
    });
  }
})();

export {};
