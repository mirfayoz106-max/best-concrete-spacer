document.addEventListener('DOMContentLoaded', () => {
  const transition = document.createElement('div');
  transition.className = 'page-transition page-loaded';
  transition.setAttribute('aria-hidden', 'true');
  document.body.appendChild(transition);

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank' || link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;
    const raw = link.getAttribute('href') || '';
    if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
    let destination;
    try { destination = new URL(raw, window.location.href); } catch { return; }
    if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname && destination.search === window.location.search && destination.hash) return;
    if (!/\.html?$/i.test(destination.pathname) && destination.pathname !== '/') return;
    event.preventDefault();
    transition.classList.remove('page-loaded');
    window.setTimeout(() => window.location.assign(destination.href), 180);
  });
});
