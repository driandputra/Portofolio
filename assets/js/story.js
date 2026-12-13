(() => {
  const section = document.querySelector('#story');
  if (!section) return;

  // Ganti tahun, periode, dan deskripsi sesuai perjalananmu.
  const journey = [
    {
      year: '2026',
      period: 'WHAT COMES NEXT',
      title: 'Looking ahead.',
      subtitle: 'Remote internship & part-time roles',
      points: [
        'Looking for remote internship or part-time opportunities to contribute to practical work.',
        'Learning from feedback and strengthening my technical skills.'
      ]
    },
    {
      year: '2025',
      period: 'HANDS-ON PROJECTS',
      title: 'Learning by building.',
      subtitle: 'Web & software development',
      points: [
        'An avatar catalog, Discord bots built with TypeScript and Go, and a realtime collaborative website.',
        'Turning ideas into working projects, one feature at a time.'
      ]
    },
    {
      year: '2024',
      period: 'STUDY & FOUNDATIONS',
      title: 'Where it started.',
      subtitle: 'Informatics & curiosity',
      points: [
        'Studying Informatics, with basic familiarity in Git and SQL.',
        'Interested in software development, testing, and automation.'
      ]
    }
  ];

  // Prevent duplicate listeners if this script is initialized again.
  section.storyCleanup?.();

  const reducedMotion = matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const styleId = 'story-time-styles';

  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;

    style.textContent = `
      #story.time-story {
        --time-accent: var(--accent, #d2d2d2);
        --sg: max(10vw, calc((100vw - 1120px) / 2));
        position: relative;
        width: auto;
        max-width: none;
        margin: 0;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: start;
        gap: 0;
        padding: 0;
        isolation: isolate;
        color: var(--ink, #eee9df);
        background: var(--paper, #171611);
      }

      #story.time-story::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background:
          radial-gradient(
            ellipse at 15% 35%,
            color-mix(in srgb, var(--time-accent) 12%, transparent),
            transparent 55%
          );
      }

      #story .time-panel {
        position: sticky;
        top: var(--time-header, 90px);
        height: calc(100svh - var(--time-header, 90px));
        min-height: 420px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 60px clamp(24px, 4vw, 64px) 60px var(--sg);
        overflow: hidden;
        isolation: isolate;
      }

      #story .time-label {
        margin: 0 0 16px;
        font-size: 12px;
        color: var(--muted, #aaa);
        letter-spacing: .04em;
      }

      #story .time-label::before {
        content: "•";
        margin-right: 9px;
        color: var(--time-accent);
      }

      #story .time-heading {
        margin: 0;
        max-width: 480px;
        font-family: 'Space Grotesk', sans-serif;
        font-size: clamp(28px, 3.4vw, 54px);
        font-weight: 500;
        line-height: 1.12;
        letter-spacing: -.055em;
        text-wrap: balance;
      }

      #story .time-year {
        display: block;
        margin: 28px 0 22px;
        font-family: 'Space Grotesk', sans-serif;
        font-size: clamp(76px, 12vw, 190px);
        font-weight: 600;
        line-height: 1;
        letter-spacing: -.07em;
        font-variant-numeric: tabular-nums;
      }

      #story .time-period {
        min-height: 18px;
        margin: 0;
        font-family: monospace;
        font-size: 11px;
        letter-spacing: .14em;
        color: var(--muted, #aaa);
      }

      #story .time-controls {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-top: 24px;
      }

      #story .time-counter {
        white-space: nowrap;
        font-size: 12px;
        font-variant-numeric: tabular-nums;
      }

      #story .time-counter span {
        color: var(--muted, #aaa);
      }

      #story .time-track {
        width: 110px;
        height: 2px;
        background: var(--line, #ffffff25);
      }

      #story .time-progress {
        display: block;
        width: 100%;
        height: 100%;
        background: currentColor;
        transform: scaleX(0);
        transform-origin: left;
      }

      #story .time-arrows {
        display: flex;
        gap: 6px;
      }

      #story .time-arrow {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: 1px solid var(--line, #ffffff25);
        border-radius: 50%;
        background: transparent;
        color: inherit;
        transition: background .2s, transform .2s;
      }

      #story .time-arrow:hover:not(:disabled) {
        background: var(--line, #ffffff15);
        transform: translateY(-2px);
      }

      #story .time-arrow:disabled {
        opacity: .25;
        cursor: default;
      }

      /* Decorative rotating dial behind the year */
      #story .time-orbit {
        position: absolute;
        top: 50%;
        left: 50%;
        width: min(95%, 600px);
        aspect-ratio: 1;
        transform: translate(-50%, -50%);
        z-index: -1;
        pointer-events: none;
        color: var(--time-accent);
        opacity: .3;
      }

      #story .time-orbit svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
      }

      #story .time-ring {
        transform-origin: 300px 300px;
      }

      #story .time-list {
        min-width: 0;
        padding: 12vh var(--sg) 12vh 38px;
        border-left: 1px solid var(--line, #ffffff25);
      }

      #story .time-entry {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-height: 65svh;
        max-width: 510px;
        padding: 60px 0;
        opacity: .3;
        transition: opacity .45s;
      }

      #story .time-entry.is-active {
        opacity: 1;
      }

      #story .time-entry:hover,
      #story .time-entry:focus-within {
        opacity: 1;
      }

      #story .time-marker {
        position: absolute;
        left: -45px;
        top: 50%;
        width: 13px;
        height: 13px;
        padding: 0;
        border: 2px solid var(--paper, #171611);
        border-radius: 50%;
        background: var(--muted, #888);
        transform: translateY(-50%);
        transition: box-shadow .3s, background .3s;
      }

      #story .time-entry.is-active .time-marker {
        background: var(--ink, #eee9df);
        box-shadow: 0 0 0 6px var(--line, #ffffff15);
      }

      #story .time-marker::after {
        content: "";
        position: absolute;
        inset: -14px;
      }

      #story .time-entry-date {
        margin: 0 0 12px;
        font: 11px/1.6 monospace;
        letter-spacing: .12em;
        color: var(--muted, #aaa);
      }

      #story .time-entry h3 {
        margin: 0 0 8px;
        font: 500 clamp(25px, 2.6vw, 39px)/1.15
          'Space Grotesk', sans-serif;
        letter-spacing: -.04em;
      }

      #story .time-subtitle {
        margin: 0 0 22px;
        font-size: 14px;
        color: var(--muted, #aaa);
      }

      #story .time-points {
        display: grid;
        gap: 14px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 15px;
        line-height: 1.8;
      }

      #story .time-points li {
        position: relative;
        padding-left: 18px;
      }

      #story .time-points li::before {
        content: "–";
        position: absolute;
        left: 0;
        color: var(--muted, #aaa);
      }

      @media (max-width: 760px) {
        #story.time-story {
          --sg: max(24px, 7vw);
          grid-template-columns: minmax(0, 1fr);
        }

        #story .time-panel {
          z-index: 2;
          height: auto;
          min-height: 0;
          padding: 20px var(--sg);
          background: var(--paper, #171611);
          border-bottom: 1px solid var(--line, #ffffff25);
        }

        #story .time-label {
          margin-bottom: 6px;
          font-size: 10px;
        }

        #story .time-heading {
          font-size: 25px;
        }

        #story .time-year {
          font-size: 72px;
          margin: 8px 0;
        }

        #story .time-period {
          font-size: 9px;
        }

        #story .time-controls {
          margin-top: 10px;
          gap: 12px;
        }

        #story .time-orbit {
          left: 75%;
          width: 320px;
          opacity: .22;
        }

        #story .time-list {
          margin-left: var(--sg);
          padding: 20px var(--sg) 60px 25px;
        }

        #story .time-entry {
          min-height: 55svh;
          padding: 45px 0;
        }

        #story .time-marker {
          left: -32px;
        }

        #story .time-points {
          font-size: 14px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        #story .time-entry,
        #story .time-arrow,
        #story .time-marker {
          transition: none;
        }
      }
    `;

    document.head.append(style);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  // Create the small marks around the clock-like dial.
  const ticks = Array.from({ length: 60 }, (_, index) => {
    const angle = index * 6;
    const major = index % 5 === 0;

    return `
      <line
        x1="300"
        y1="38"
        x2="300"
        y2="${major ? 58 : 46}"
        transform="rotate(${angle} 300 300)"
        stroke="currentColor"
        stroke-width="${major ? 1.5 : 1}"
        opacity="${major ? .8 : .35}"
      />
    `;
  }).join('');

  section.classList.add('time-story');

  section.innerHTML = `
    <div class="time-panel">
      <div class="time-orbit" aria-hidden="true">
        <svg viewBox="0 0 600 600" fill="none">
          <g class="time-ring time-ring-outer">
            <circle
              cx="300" cy="300" r="263"
              stroke="currentColor" opacity=".12"
            />
            ${ticks}
            <circle
              cx="300" cy="37" r="3"
              fill="currentColor"
            />
          </g>

          <g class="time-ring time-ring-inner">
            <circle
              cx="300" cy="300" r="208"
              stroke="currentColor" opacity=".3"
            />
            <circle
              cx="300" cy="300" r="183"
              stroke="currentColor"
              stroke-dasharray="2 22"
              opacity=".45"
            />
            <path
              d="M 300 92 A 208 208 0 0 1 508 300"
              stroke="currentColor"
              stroke-width="2"
              opacity=".65"
            />
            <circle
              cx="508" cy="300" r="4"
              fill="currentColor"
            />
          </g>

          <circle
            cx="300" cy="300" r="145"
            stroke="currentColor" opacity=".12"
          />
        </svg>
      </div>

      <p class="time-label">My story</p>
      <h2 class="time-heading">Let’s go back in time.</h2>

      <span class="time-year">${escapeHTML(journey[0].year)}</span>
      <p class="time-period">${escapeHTML(journey[0].period)}</p>

      <div class="time-controls">
        <div class="time-counter">
          <b class="time-current">01</b>
          <span>/ ${String(journey.length).padStart(2, '0')}</span>
        </div>

        <div class="time-track" aria-hidden="true">
          <span class="time-progress"></span>
        </div>

        <div class="time-arrows">
          <button
            type="button"
            class="time-arrow time-prev"
            aria-label="Previous chapter"
          >↑</button>

          <button
            type="button"
            class="time-arrow time-next"
            aria-label="Next chapter"
          >↓</button>
        </div>
      </div>
    </div>

    <div class="time-list">
      ${journey.map((item, index) => `
        <article class="time-entry${index === 0 ? ' is-active' : ''}">
          <button
            type="button"
            class="time-marker"
            data-chapter="${index}"
            aria-label="Go to ${escapeHTML(item.title)}"
          ></button>

          <p class="time-entry-date">
            ${escapeHTML(item.year)} · ${escapeHTML(item.period)}
          </p>

          <h3>${escapeHTML(item.title)}</h3>
          <p class="time-subtitle">${escapeHTML(item.subtitle)}</p>

          <ul class="time-points">
            ${item.points.map(point => `
              <li>${escapeHTML(point)}</li>
            `).join('')}
          </ul>
        </article>
      `).join('')}
    </div>
  `;

  const panel = section.querySelector('.time-panel');
  const entries = [...section.querySelectorAll('.time-entry')];
  const year = section.querySelector('.time-year');
  const period = section.querySelector('.time-period');
  const counter = section.querySelector('.time-current');
  const progress = section.querySelector('.time-progress');
  const previous = section.querySelector('.time-prev');
  const next = section.querySelector('.time-next');
  const header = document.querySelector('header');

  let activeIndex = -1;
  let frame = 0;
  let yearAnimation;

  function activationLine() {
    const headerHeight = header?.getBoundingClientRect().height || 0;

    if (window.innerWidth <= 760) {
      const panelBottom = headerHeight + panel.offsetHeight;
      return panelBottom + Math.max(0, innerHeight - panelBottom) * .4;
    }

    return headerHeight + (innerHeight - headerHeight) * .5;
  }

  function setActive(index) {
    if (activeIndex === index) return;

    activeIndex = index;

    entries.forEach((entry, entryIndex) => {
      const active = entryIndex === index;
      entry.classList.toggle('is-active', active);

      const marker = entry.querySelector('.time-marker');

      if (active) marker.setAttribute('aria-current', 'step');
      else marker.removeAttribute('aria-current');
    });

    const item = journey[index];

    year.textContent = item.year;
    period.textContent = item.period;
    counter.textContent = String(index + 1).padStart(2, '0');

    previous.disabled = index === 0;
    next.disabled = index === entries.length - 1;

    if (!reducedMotion.matches && year.animate) {
      yearAnimation?.cancel();

      yearAnimation = year.animate(
        [
          { opacity: .25, transform: 'translateY(10px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        {
          duration: 400,
          easing: 'cubic-bezier(.2,.8,.2,1)'
        }
      );
    }
  }

  const rings = [
    [section.querySelector('.time-ring-outer'), .2],
    [section.querySelector('.time-ring-inner'), -.3]
  ];

  // Scroll positions where the first chapter starts and the last one is reached.
  function scrollRange() {
    const box = section.getBoundingClientRect();
    const max = document.documentElement.scrollHeight - innerHeight;
    const start = Math.max(0, box.top + scrollY - innerHeight * .6);
    const end = Math.min(max, box.bottom + scrollY - innerHeight * .55);
    return { start, end };
  }

  function show(index, amount = index / Math.max(1, entries.length - 1)) {
    setActive(index);
    progress.style.transform = `scaleX(${amount})`;
  }

  function update() {
    frame = 0;

    // Dial behind the year turns with the page, both directions.
    if (!reducedMotion.matches) {
      rings.forEach(([ring, speed]) => {
        ring.style.transform = `rotate(${scrollY * speed}deg)`;
      });
    }

    const last = entries.length - 1;

    if (window.innerWidth <= 760) {
      const line = activationLine();
      let index = 0;
      entries.forEach((entry, i) => {
        if (entry.getBoundingClientRect().top <= line) index = i;
      });
      show(index);
      return;
    }

    const { start, end } = scrollRange();

    // Page too short to scroll: arrows and clicks still work.
    if (end - start < 60) {
      show(Math.max(0, activeIndex));
      return;
    }

    const amount = Math.min(1, Math.max(0, (scrollY - start) / (end - start)));
    show(Math.min(last, Math.floor(amount * entries.length)), amount);
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function measure() {
    const height = header?.getBoundingClientRect().height || 0;

    section.style.setProperty('--time-header', `${height}px`);
    scheduleUpdate();
  }

  function goTo(index) {
    if (!entries[index]) return;

    const behavior = reducedMotion.matches ? 'auto' : 'smooth';

    if (window.innerWidth <= 760) {
      const top = entries[index].getBoundingClientRect().top;
      window.scrollBy({ top: top - activationLine() + 20, behavior });
      return;
    }

    const { start, end } = scrollRange();

    if (end - start < 60) {
      show(index);
      return;
    }

    window.scrollTo({
      top: start + (end - start) * (index + .5) / entries.length,
      behavior
    });
  }

  entries.forEach((entry, index) => { entry.onclick = () => goTo(index); });

  previous.onclick = () => goTo(activeIndex - 1);
  next.onclick = () => goTo(activeIndex + 1);

  section.querySelectorAll('.time-marker').forEach(button => {
    button.onclick = () => goTo(Number(button.dataset.chapter));
  });

  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(panel);
  if (header) resizeObserver.observe(header);

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', measure);

  section.storyCleanup = () => {
    window.removeEventListener('scroll', scheduleUpdate);
    window.removeEventListener('resize', measure);
    resizeObserver.disconnect();
    cancelAnimationFrame(frame);
    yearAnimation?.cancel();
  };

  measure();
  update();
})();