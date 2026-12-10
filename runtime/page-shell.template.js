(() => {
  const shell = document.querySelector('.lds-page-shell:has(> .lds-toc)');
  if (!shell) return;
  const toc = shell.querySelector(':scope > .lds-toc');
  const content = shell.querySelector(':scope > .lds-page-content');
  const wide = ['lds-wide', 'lds-workbench'].map(name => content.getElementsByClassName(name));
  const sticky = matchMedia('(min-width: /* @token:breakpoint.wideNavigation */) and (height > /* @token:breakpoint.shortViewport */)');
  let adjacentWidth = 0;

  const summary = toc.querySelector('summary');
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const entries = links.map(link => ({ link, target: document.getElementById(link.hash.slice(1)) })).filter(({ target }) => target);
  for (const { target } of entries) target.tabIndex = -1;
  const desktop = matchMedia('(min-width: /* @token:breakpoint.wideNavigation */)');
  const header = document.querySelector('.lds-page-header');
  const viewport = document.documentElement;
  const hashTarget = () => entries.find(({ target }) => target.id === location.hash.slice(1))?.target;
  const offset = target => parseFloat(getComputedStyle(target).scrollMarginBlockStart);
  let anchored;
  let pinnedScroll;
  let realign = false;
  let pendingFrameId = 0;
  let currentId;

  function track(target) {
    anchored = target;
    pinnedScroll = undefined;
    viewport.toggleAttribute('data-lds-anchored', Boolean(target));
  }

  function setCurrent(id) {
    if (id === currentId) return;
    currentId = id;
    for (const { link, target } of entries) {
      if (target.id === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function avoidWide() {
    if (!sticky.matches) return;
    const { top, bottom } = toc.getBoundingClientRect();
    let width = 0;
    for (const blocks of wide) {
      for (const block of blocks) {
        const rect = block.getBoundingClientRect();
        if (rect.bottom >= top - 8 && rect.top <= bottom + 8) width = Math.max(width, rect.width);
      }
    }
    if (width !== adjacentWidth) {
      adjacentWidth = width;
      toc.style.setProperty('--lds-adjacent-width', `${width}px`);
    }
  }

  function updateCurrent() {
    pendingFrameId = 0;
    if (anchored) {
      const max = Math.max(0, viewport.scrollHeight - innerHeight);
      const expected = pinnedScroll ?? scrollY + anchored.getBoundingClientRect().top - offset(anchored);
      // While pinned, CSS suppresses automatic scroll anchoring. A changed scroll position
      // therefore takes precedence over a resize, except when the viewport clamps it.
      if ((pinnedScroll !== undefined || !realign) && Math.abs(scrollY - Math.min(max, Math.max(0, expected))) > 2) {
        track(undefined);
      } else {
        if (realign) anchored.scrollIntoView({ block: 'start', behavior: 'instant' });
        pinnedScroll = scrollY;
      }
    }
    realign = false;
    const threshold = entries[0] ? offset(entries[0].target) : 0;
    let current = entries[0]?.target;
    if (anchored) {
      current = anchored;
    } else if (viewport.scrollHeight > innerHeight + 2 && innerHeight + scrollY >= viewport.scrollHeight - 2) {
      current = entries.at(-1)?.target;
    } else {
      for (const { target } of entries) {
        if (target.getBoundingClientRect().top <= threshold + 1) current = target;
        else break;
      }
    }
    if (current) setCurrent(current.id);
    avoidWide();
  }

  function scheduleUpdate() {
    if (!pendingFrameId) pendingFrameId = requestAnimationFrame(updateCurrent);
  }

  function scheduleReflow() {
    realign = true;
    scheduleUpdate();
  }

  function updateHeaderHeight() {
    viewport.style.setProperty('--lds-header-height', `${header.getBoundingClientRect().height}px`);
    scheduleReflow();
  }

  toc.open = desktop.matches;
  desktop.addEventListener('change', event => {
    const hadFocus = toc.contains(document.activeElement);
    toc.open = event.matches;
    if (!event.matches && hadFocus) {
      track(undefined);
      summary.focus();
    }
    scheduleReflow();
  });
  toc.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !toc.open) return;
    event.preventDefault();
    toc.open = false;
    summary.focus();
  });
  for (const { link, target } of entries) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      setCurrent(target.id);
      track(target);
      if (!desktop.matches) toc.open = false;
      scheduleReflow();
      requestAnimationFrame(() => {
        // Native fragment navigation may already have focused the target; never reclaim focus after Tab.
        if (document.activeElement === link || document.activeElement === document.body) {
          target.focus({ preventScroll: true });
        }
      });
    });
  }
  window.addEventListener('hashchange', () => {
    if (hashTarget() !== anchored) {
      track(hashTarget());
      realign = false; // The browser owns fragment scrolling and saved history positions.
    }
    scheduleUpdate();
  });
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleReflow);
  shell.setAttribute('data-lds-wide-avoidance', '');
  const observer = new ResizeObserver(scheduleUpdate);
  observer.observe(toc);
  observer.observe(content);
  new MutationObserver(scheduleUpdate).observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    track(hashTarget());
    realign = Boolean(anchored);
  }
  if (header) {
    updateHeaderHeight();
    new ResizeObserver(updateHeaderHeight).observe(header);
  }
  scheduleUpdate();
})();
