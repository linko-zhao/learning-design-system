(() => {
  const toc = document.querySelector('.lds-toc');
  if (!toc) return;

  const summary = toc.querySelector('summary');
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const entries = links.map(link => ({ link, target: document.getElementById(link.hash.slice(1)) })).filter(({ target }) => target);
  for (const { target } of entries) target.tabIndex = -1;
  const desktop = matchMedia('(min-width: /* @token:breakpoint.wideNavigation */)');
  const header = document.querySelector('.lds-page-header');
  let pendingFrameId = 0;
  let currentId;

  function setCurrent(id) {
    if (id === currentId) return;
    currentId = id;
    for (const { link, target } of entries) {
      if (target.id === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function updateCurrent() {
    pendingFrameId = 0;
    const threshold = entries[0] ? parseFloat(getComputedStyle(entries[0].target).scrollMarginBlockStart) : 0;
    let current = entries[0]?.target;
    const page = document.documentElement;
    if (page.scrollHeight > innerHeight + 2 && innerHeight + scrollY >= page.scrollHeight - 2) {
      current = entries.at(-1)?.target;
    } else {
      for (const { target } of entries) {
        if (target.getBoundingClientRect().top <= threshold + 1) current = target;
        else break;
      }
    }
    if (current) setCurrent(current.id);
  }

  function scheduleUpdate() {
    if (!pendingFrameId) pendingFrameId = requestAnimationFrame(updateCurrent);
  }

  function updateHeaderHeight() {
    if (header) document.documentElement.style.setProperty('--lds-header-height', `${header.getBoundingClientRect().height}px`);
    scheduleUpdate();
  }

  toc.open = desktop.matches;
  desktop.addEventListener('change', event => {
    const hadFocus = toc.contains(document.activeElement);
    toc.open = event.matches;
    if (!event.matches && hadFocus) summary.focus();
    scheduleUpdate();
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
      if (!desktop.matches) toc.open = false;
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    });
  }
  window.addEventListener('hashchange', () => {
    const entry = entries.find(({ target }) => target.id === location.hash.slice(1));
    if (entry) setCurrent(entry.target.id);
    scheduleUpdate();
  });
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  if (header) new ResizeObserver(updateHeaderHeight).observe(header);
  updateHeaderHeight();
  updateCurrent();
})();
