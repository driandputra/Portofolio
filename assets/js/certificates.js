(()=>{const els=[...document.querySelectorAll('#certificates .cert')],e=document.getElementById('certempty');if(e&&els.length)e.remove();
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window)||!els.length)return;
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);setTimeout(()=>{x.target.classList.remove('reveal','in');x.target.style.transitionDelay=''},900)}}),{threshold:.1});
els.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4*.06)+'s';io.observe(el)});
})();
// Popup detail + zoom. Semua berjalan di atas halaman, tanpa reload atau pindah posisi scroll.
(() => {
  const cards = [...document.querySelectorAll('#certificates .ccard')];
  if (!cards.length) return;

  const make = (className, label, html) => {
    const d = document.createElement('dialog');
    d.className = className;
    d.setAttribute('aria-label', label);
    d.innerHTML = html;
    document.body.append(d);
    return d;
  };

  const detail = make('certdlg', 'Certificate details',
    '<button class="close" type="button" aria-label="Close">×</button>' +
    '<button class="cshot" type="button" aria-label="Enlarge certificate"><img alt=""><span>Enlarge ⤢</span></button>' +
    '<div class="certinfo"></div>');

  const viewer = make('certzoom', 'Enlarged certificate',
    '<div class="zstage"><img alt="" draggable="false"></div>' +
    '<div class="zbar"><button type="button" data-z="out" aria-label="Zoom out">−</button>' +
    '<button type="button" data-z="reset" aria-label="Reset zoom">100%</button>' +
    '<button type="button" data-z="in" aria-label="Zoom in">+</button>' +
    '<button type="button" data-z="close">Close</button></div>');

  const big = detail.querySelector('.cshot img');
  const stage = viewer.querySelector('.zstage');
  const zoomed = stage.querySelector('img');
  const percent = viewer.querySelector('[data-z="reset"]');

  let scale = 1, x = 0, y = 0;

  function draw() {
    // Jangan sampai gambar tergeser keluar layar.
    const limitX = Math.max(0, (zoomed.offsetWidth * scale - stage.clientWidth) / 2);
    const limitY = Math.max(0, (zoomed.offsetHeight * scale - stage.clientHeight) / 2);
    x = Math.min(limitX, Math.max(-limitX, x));
    y = Math.min(limitY, Math.max(-limitY, y));
    zoomed.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
    percent.textContent = Math.round(scale * 100) + '%';
  }

  // Zoom menuju titik (px, py); tanpa titik berarti tengah layar.
  function zoom(next, px = innerWidth / 2, py = innerHeight / 2) {
    next = Math.min(5, Math.max(1, next));
    const box = stage.getBoundingClientRect();
    const cx = px - box.left - box.width / 2;
    const cy = py - box.top - box.height / 2;
    x = cx - (cx - x) * next / scale;
    y = cy - (cy - y) * next / scale;
    scale = next;
    draw();
  }

  const reset = () => { scale = 1; x = 0; y = 0; draw(); };

  cards.forEach(card => {
    card.onclick = () => {
      const image = card.querySelector('img');
      big.src = zoomed.src = image.src;
      big.alt = zoomed.alt = image.alt;
      detail.querySelector('.certinfo').innerHTML =
        card.parentElement.querySelector('.cbody').innerHTML;
      detail.showModal();
      detail.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    };
  });

  detail.querySelector('.close').onclick = () => detail.close();
  detail.addEventListener('click', e => { if (e.target === detail) detail.close(); });
  detail.addEventListener('close', () => { document.body.style.overflow = ''; });
  detail.querySelector('.cshot').onclick = () => { viewer.showModal(); reset(); };

  viewer.querySelector('.zbar').onclick = e => {
    const action = e.target.dataset.z;
    if (action === 'in') zoom(scale * 1.4);
    if (action === 'out') zoom(scale / 1.4);
    if (action === 'reset') reset();
    if (action === 'close') viewer.close();
  };

  stage.addEventListener('wheel', e => {
    e.preventDefault();
    zoom(scale * Math.exp(-e.deltaY * .0015), e.clientX, e.clientY);
  }, { passive: false });

  stage.addEventListener('dblclick', e => zoom(scale > 1 ? 1 : 2.5, e.clientX, e.clientY));

  // Geser dengan mouse/jari, cubit dengan dua jari.
  const pointers = new Map();

  stage.addEventListener('pointerdown', e => {
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });

  stage.addEventListener('pointermove', e => {
    const last = pointers.get(e.pointerId);
    if (!last) return;

    const point = { x: e.clientX, y: e.clientY };
    const other = [...pointers].find(([id]) => id !== e.pointerId)?.[1];
    pointers.set(e.pointerId, point);

    if (!other) {
      x += point.x - last.x;
      y += point.y - last.y;
      draw();
      return;
    }

    const before = Math.hypot(last.x - other.x, last.y - other.y);
    const after = Math.hypot(point.x - other.x, point.y - other.y);
    if (before) zoom(scale * after / before, (point.x + other.x) / 2, (point.y + other.y) / 2);
  });

  const release = e => pointers.delete(e.pointerId);
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);

  viewer.addEventListener('close', () => pointers.clear());
  addEventListener('resize', () => { if (viewer.open) draw(); });
})();
