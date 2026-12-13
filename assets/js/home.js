(() => {
  const $ = selector => document.querySelector(selector);

  const calm = matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const photo = $('.portrait img')?.getAttribute('src') || '';

  // Ability card
  function ability(element) {
    show(`
      <h2 id="modalTitle">A little about me.</h2>

      <div class="cardscene">
        <button
          class="ability"
          aria-label="Flip ability card"
          aria-pressed="false"
        >
          <span class="face front">
            <strong>ADRIAN DIVA<br>SYAPUTRA</strong>
            <img alt="Adrian" src="${photo}">
          </span>

          <span class="face back">
            <small>INFORMATICS STUDENT</small>

            <h3>
              Curious.<br>
              Building.<br>
              Learning.
            </h3>

            <p>
              Web Development<br>
              Software Development
            </p>

            <hr>

            <p>
              TypeScript · Node.js · Go<br>
              Luau · Roblox Studio
            </p>

            <small>Git & SQL — basic familiarity</small>
          </span>
        </button>
      </div>

      <p class="cardhint">
        Tap or click the card to flip it.
      </p>
    `, element);

    const card = $('#content .ability');

    if (card) {
      card.onclick = () => {
        const flipped = card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', String(flipped));
      };
    }
  }

  const abilityButton = $('#abilityOpen');
  const portraitButton = $('#portraitOpen');

  if (abilityButton) {
    abilityButton.onclick = event => ability(event.currentTarget);
  }

  if (portraitButton) {
    portraitButton.onclick = event => ability(event.currentTarget);
  }

  // Animated text
  const words = [
    'Web Developer',
    'Software Engineering',
    'AI Engineering',
    'Automation Engineering'
  ];

  const flap = $('#flap');

  if (flap) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const longestWord = Math.max(
      ...words.flatMap(text => text.split(/\s+/).map(word => word.length))
    );

    let current = 0;
    let animationVersion = 0;
    const timers = new Set();

    // Allow the hero column to shrink on smaller screens.
    const heroColumn = flap.parentElement;

    if (heroColumn) {
      heroColumn.style.minWidth = '0';
    }

    Object.assign(flap.style, {
      display: 'flex',
      flexWrap: 'wrap',
      alignContent: 'center',
      alignItems: 'center',
      columnGap: '12px',
      rowGap: '8px',
      width: '100%',
      maxWidth: '100%'
    });

    function fitText() {
      const width = flap.clientWidth;
      if (!width) return;

      const gap = width < 400 ? 2 : 4;
      const preferredSize = Math.min(
        40,
        Math.max(22, window.innerWidth * 0.03)
      );

      // Keep even the longest word within the available width.
      const size = Math.max(
        1,
        Math.min(
          preferredSize,
          (width - gap * (longestWord - 1)) / longestWord
        )
      );

      flap.querySelectorAll('.flap-word').forEach(group => {
        group.style.gap = `${gap}px`;
      });

      flap.querySelectorAll('i').forEach(cell => {
        Object.assign(cell.style, {
          fontSize: `${size}px`,
          width: `${size}px`,
          height: `${size * 1.4}px`,
          flex: '0 0 auto'
        });
      });

      // Reserve enough height for any phrase to avoid layout jumps.
      const maxRows = Math.max(...words.map(text => {
        let rows = 1;
        let used = 0;

        text.split(/\s+/).forEach(word => {
          const wordWidth =
            word.length * size + (word.length - 1) * gap;

          const required = used ? used + 12 + wordWidth : wordWidth;

          if (used && required > width + 0.5) {
            rows++;
            used = wordWidth;
          } else {
            used = required;
          }
        });

        return rows;
      }));

      flap.style.minHeight =
        `${Math.ceil(maxRows * size * 1.4 + (maxRows - 1) * 8)}px`;
    }

    function schedule(callback, delay) {
      const timer = setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);

      timers.add(timer);
    }

    function flapTo(text) {
      animationVersion++;
      const version = animationVersion;

      timers.forEach(clearTimeout);
      timers.clear();

      flap.replaceChildren();
      flap.setAttribute('aria-label', text);

      const cells = [];

      // Group letters by word so words never split across lines.
      text.split(/\s+/).forEach(word => {
        const group = document.createElement('span');

        group.className = 'flap-word';
        group.setAttribute('aria-hidden', 'true');

        Object.assign(group.style, {
          display: 'inline-flex',
          flexWrap: 'nowrap',
          flex: '0 0 auto'
        });

        Array.from(word).forEach(character => {
          const cell = document.createElement('i');

          cell.textContent = character;
          group.append(cell);
          cells.push({ cell, character });
        });

        flap.append(group);
      });

      fitText();

      if (calm) return;

      cells.forEach(({ cell, character }, index) => {
        let remaining = 4 + Math.min(index, 10);

        function step() {
          if (version !== animationVersion) return;

          cell.textContent = remaining > 0
            ? alphabet[Math.floor(Math.random() * alphabet.length)]
            : character;

          cell.classList.remove('turn');
          void cell.offsetWidth;
          cell.classList.add('turn');

          if (remaining > 0) {
            remaining--;
            schedule(step, 70);
          }
        }

        step();
      });
    }

    flapTo(words[current]);

    if (!calm) {
      setInterval(() => {
        if (document.hidden) return;

        current = (current + 1) % words.length;
        flapTo(words[current]);
      }, 3200);
    }

    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(fitText);
      observer.observe(flap);
    }

    window.addEventListener('resize', fitText);
  }

  // Portrait movement
  if (!calm && matchMedia('(pointer:fine)').matches) {
    const box = $('.portrait div');

    if (box) {
      window.addEventListener('pointermove', event => {
        const rotateY = (event.clientX / innerWidth - 0.5) * 14;
        const rotateX = (0.5 - event.clientY / innerHeight) * 8;

        box.style.transform =
          `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
      });
    }
  }
})();