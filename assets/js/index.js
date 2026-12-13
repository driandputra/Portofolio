/* The standalone pages remain the source of truth: only their main content is embedded. */
(async () => {
  const slots = [...document.querySelectorAll('[data-page]')];
  const routes = {'index.html': '#home', 'work.html': '#work', 'tools.html': '#tools', 'story.html': '#story', 'certificates.html': '#certificates', 'contact.html': '#contact'};
  const loadScript = src => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load ' + src));
    document.body.append(script);
  });
  await Promise.all(slots.map(async slot => {
    try {
      const response = await fetch(slot.dataset.page);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const page = new DOMParser().parseFromString(await response.text(), 'text/html');
      const main = page.querySelector('main');
      if (!main || !main.querySelector('#' + slot.dataset.section)) throw new Error('Missing section');
      main.querySelectorAll('script').forEach(script => script.remove());
      main.querySelectorAll('a[href]').forEach(link => {
        const route = routes[link.getAttribute('href')];
        if (route) link.setAttribute('href', route);
      });
      slot.replaceChildren(...main.childNodes);
      await loadScript('assets/js/' + slot.dataset.section + '.js');
    } catch (error) {
      slot.replaceChildren();
      slot.id = slot.dataset.section;
      const message = document.createElement('p');
      message.className = 'section-status';
      message.textContent = location.protocol === 'file:'
        ? 'To view all sections together, open this project with Live Server. '
        : 'This section could not be loaded. Refresh the page or ';
      const link = document.createElement('a');
      link.href = slot.dataset.page;
      link.textContent = 'open the separate page ↗';
      message.append(link);
      slot.append(message);
    } finally {
      slot.setAttribute('aria-busy', 'false');
    }
  }));
  await loadScript('assets/js/common.js');
  const links = [...document.querySelectorAll('.nav a')];
  const sections = ['home', 'work', 'tools', 'story', 'certificates', 'contact'].map(id => document.getElementById(id));
  let scheduled = false;
  function updateNavigation() {
    scheduled = false;
    const offset = document.querySelector('header').getBoundingClientRect().height + 40;
    let current = sections[0];
    sections.forEach(section => {
      if (section && section.getBoundingClientRect().top <= offset) current = section;
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = sections.at(-1);
    links.forEach(link => {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleNavigation() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateNavigation); }
  }
  addEventListener('scroll', scheduleNavigation, {passive: true});
  addEventListener('resize', scheduleNavigation);
  // Restore deep links after all sections have acquired their final height.
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({behavior: 'instant'});
  }
  updateNavigation();
})();
