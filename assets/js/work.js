(() => {
  const hub = document.querySelector('#hub');
  if (!hub) return;
  hub.hubCleanup?.();

  const categories = {
    web: 'Web Development',
    software: 'Software Engineering',
    automation: 'Automation Engineering',
    ai: 'AI Engineering'
  };

  // Data proyek. Tambahkan proyek baru dengan menyalin satu blok.
  //   image : isi dengan path gambar setelah filenya ada. Selama kosong, tampil inisial.
  //   url   : alamat website yang bisa dikunjungi (kosongkan jika belum ada).
  //   repo  : alamat repository (dipakai bila url kosong).
  const projects = [
    {
      name: 'Realtime Collaborative Website',
      category: 'web',
      type: 'Web development',
      summary: 'A personal web project exploring realtime collaboration and shared interactions.',
      description: 'Exploring how multiple people can interact within a shared web experience. Specific implementation details and evidence will be added when available.',
      tech: ['Web application'],
      image: '', // sediakan: assets/img/realtime-collab-project.jpg
      url: '',
      repo: ''
    },
    {
      name: 'Roblox Avatar Catalog Shop',
      category: 'software',
      type: 'Interactive software',
      summary: 'A personal Roblox project focused on avatar browsing, item previews, and outfit customization.',
      description: 'Project areas include catalog browsing and search, avatar try-on and preview, favorites, session history, and outfit interfaces. These describe the project scope, not a guarantee that every feature is complete.',
      tech: ['Roblox Studio', 'Luau'],
      image: '', // sediakan: assets/img/roblox-avatar-catalog-project.jpg
      url: '',
      repo: ''
    },
    {
      name: 'Nekobuxx Cashback Shop — Discord Bot',
      category: 'software',
      type: 'Bot development',
      summary: 'A personal Discord bot project related to a Roblox cashback shop workflow.',
      description: 'Exploring application logic and shop-related bot workflows.',
      tech: ['TypeScript', 'Node.js'],
      image: '', // sediakan: assets/img/nekobuxx-project.jpg
      url: '',
      repo: ''
    },
    {
      name: 'Discord Bot — Go',
      category: 'software',
      type: 'Bot development',
      summary: 'A personal Discord bot project used to explore bot development with Go.',
      description: 'Exploring bot behavior and application logic in Go.',
      tech: ['Go'],
      image: '', // sediakan: assets/img/discord-bot-go-project.jpg
      url: '',
      repo: ''
    }
  ];

  const section = hub.closest('#work');
  const core = hub.querySelector('.hub-core');
  const clusters = [...hub.querySelectorAll('.cluster')];
  const modal = section.querySelector('.pmodal');
  const body = modal.querySelector('.pm-body');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const on = (target, type, handler) => target.addEventListener(type, handler, { signal: events.signal });

  const escapeHTML = value => String(value).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const initials = name => name.split(/[^A-Za-z0-9]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

  /* ---------- Penjelasan saat hover / tap ---------- */
  let active = null;
  let hideTimer = 0;

  function hideNote() {
    clearTimeout(hideTimer);
    if (!active) return;
    const grid = active.parentElement;
    active.classList.remove('active');
    active.querySelector('.pmore').setAttribute('aria-expanded', 'false');
    grid.classList.remove('focused');
    grid.style.minHeight = '';
    grid.querySelector('.pnote')?.remove();
    active.querySelector('.pnote')?.remove();
    active = null;
  }

  function showNote(card) {
    clearTimeout(hideTimer);
    if (active === card) return;
    hideNote();
    active = card;

    const project = projects[card.dataset.index];
    const grid = card.parentElement;
    const note = document.createElement('aside');
    note.className = 'pnote';
    note.id = 'pnote';
    note.innerHTML = `
      <small>${escapeHTML(project.type)}</small>
      <p>${escapeHTML(project.summary)}</p>
      <p class="sub">${escapeHTML(project.description)}</p>
      <div class="tags">${project.tech.map(t => `<span>${escapeHTML(t)}</span>`).join('')}</div>`;

    card.classList.add('active');
    grid.classList.add('focused');
    card.querySelector('.pmore').setAttribute('aria-expanded', 'true');
    placeNote(card, note);
  }

  // Kartu di kiri: penjelasan di kanan, dan sebaliknya. Ruang sempit: di dalam kartu.
  function placeNote(card, note) {
    const grid = card.parentElement;
    const gap = 16;
    const right = grid.clientWidth - card.offsetLeft - card.offsetWidth - gap;
    const left = card.offsetLeft - gap;
    const room = Math.max(left, right);

    if (room < 230) {
      note.classList.add('inline');
      card.append(note);
      note.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
      return;
    }

    const width = Math.min(420, room);
    const toRight = right >= left - 1;
    note.classList.add(toRight ? 'from-left' : 'from-right');
    note.style.width = `${width}px`;
    note.style.left = `${toRight ? card.offsetLeft + card.offsetWidth + gap : card.offsetLeft - gap - width}px`;
    note.style.top = `${card.offsetTop}px`;
    grid.append(note);
    grid.style.minHeight = `${card.offsetTop + note.offsetHeight}px`;
  }

  /* ---------- Modal ---------- */
  let closeTimer = 0;
  let opener = null;

  function cardHTML(project, order) {
    const link = project.url || project.repo;
    const label = project.url ? 'Visit Website ↗' : 'View Repository ↗';
    return `
      <article class="pcard" data-index="${projects.indexOf(project)}" style="--i:${order}">
        <div class="pshot">
          <span aria-hidden="true">${initials(project.name)}</span>
          ${project.image ? `<img src="${escapeHTML(project.image)}" alt="Screenshot of ${escapeHTML(project.name)}">` : ''}
          <button class="pmore" type="button" aria-expanded="false" aria-label="About ${escapeHTML(project.name)}">Details</button>
        </div>
        <h4>${escapeHTML(project.name)}</h4>
        ${link
          ? `<a class="plink" href="${escapeHTML(link)}" target="_blank" rel="noopener">${label}</a>`
          : '<span class="pstatus">Live link not available yet</span>'}
      </article>`;
  }

  function openModal(key, button) {
    clearTimeout(closeTimer);
    hideNote();
    opener = button;

    const list = projects.filter(p => p.category === key);
    modal.querySelector('#pmTitle').textContent = categories[key];
    modal.querySelector('.pm-count').textContent = `${list.length} project${list.length === 1 ? '' : 's'}`;
    body.innerHTML = list.length
      ? `<div class="pgrid">${list.map(cardHTML).join('')}</div>`
      : `<div class="pempty">
           ${button.querySelector('svg').outerHTML}
           <h4>Nothing published here yet</h4>
           <p>${categories[key]} projects will appear here once they are ready to share.</p>
         </div>`;

    // Gambar yang gagal dimuat dibuang, sehingga inisial tetap tampil.
    body.querySelectorAll('.pshot img').forEach(img => { img.onerror = () => img.remove(); });

    modal.classList.remove('closing');
    modal.showModal();
    body.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal.open || modal.classList.contains('closing')) return;
    modal.classList.add('closing');
    closeTimer = setTimeout(() => modal.close(), reduced.matches ? 0 : 230);
  }

  clusters.forEach(cluster => {
    const button = cluster.querySelector('.cat');
    on(button, 'click', () => openModal(cluster.dataset.key, button));
  });

  on(modal.querySelector('.pm-close'), 'click', closeModal);
  on(modal, 'click', e => { if (e.target === modal) closeModal(); });
  on(modal, 'cancel', e => { e.preventDefault(); closeModal(); });
  on(modal, 'close', () => {
    hideNote();
    modal.classList.remove('closing');
    document.body.style.overflow = '';
    opener?.focus({ preventScroll: true });
  });

  on(body, 'pointerover', e => {
    const card = e.target.closest('.pcard');
    if (card && e.pointerType === 'mouse') showNote(card);
  });
  on(body, 'pointerout', e => {
    const card = e.target.closest('.pcard');
    if (card && e.pointerType === 'mouse' && !card.contains(e.relatedTarget)) {
      hideTimer = setTimeout(hideNote, 90);
    }
  });

  // Sentuh atau keyboard: ketuk kartu / tombol Details. Link tetap berfungsi biasa.
  let pointer = '';
  on(body, 'pointerdown', e => { pointer = e.pointerType; });
  on(body, 'click', e => {
    const card = e.target.closest('.pcard');
    if (e.target.closest('a')) return;
    if (!card) return hideNote();
    const viaMouse = pointer === 'mouse' && e.detail > 0;
    if (active === card && !viaMouse) hideNote();
    else showNote(card);
  });
  // Navigasi keyboard: fokus ke kartu langsung menampilkan penjelasan.
  on(body, 'focusin', e => {
    const card = e.target.closest('.pcard');
    if (card && e.target.matches(':focus-visible')) showNote(card);
  });
  on(body, 'focusout', e => {
    if (active && e.target.closest('.pcard') === active && !active.contains(e.relatedTarget) && pointer !== 'touch') hideNote();
  });
  on(body, 'keydown', () => { pointer = ''; });

  on(window, 'resize', hideNote);

  /* ---------- Gerak mengikuti kursor ---------- */
  let frame = 0;
  let point = null;

  function follow() {
    frame = 0;
    const box = hub.getBoundingClientRect();
    const x = point ? (point.x - box.left) / box.width - .5 : 0;
    const y = point ? (point.y - box.top) / box.height - .5 : 0;
    hub.style.setProperty('--mx', x.toFixed(3));
    hub.style.setProperty('--my', y.toFixed(3));
  }

  function track(value) {
    point = value;
    if (!frame) frame = requestAnimationFrame(follow);
  }

  on(hub, 'pointermove', e => {
    if (e.pointerType === 'mouse' && !reduced.matches) track({ x: e.clientX, y: e.clientY });
  });
  on(hub, 'pointerleave', () => track(null));

  /* ---------- Observer ---------- */
  // Ikon muncul saat bagian ini terlihat; animasi berhenti saat di luar layar.
  const visible = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) hub.classList.add('in');
    hub.classList.toggle('paused', !entry.isIntersecting);
  }, { threshold: .15 });
  visible.observe(hub);

  hub.hubCleanup = () => {
    events.abort();
    cancelAnimationFrame(frame);
    visible.disconnect();
    clearTimeout(hideTimer);
    clearTimeout(closeTimer);
  };

})();
