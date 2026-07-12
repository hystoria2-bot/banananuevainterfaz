(() => {
  'use strict';
  let screen;

  const decorateLevelCards = () => {
    document.querySelectorAll('.level-card-number').forEach((holder, index) => {
      if (holder.querySelector('img')) return;
      const locked = holder.closest('.level-card')?.disabled;
      holder.textContent = '';
      const image = document.createElement('img');
      image.src = `./visual-assets/level-${index + 1}.png`;
      image.alt = '';
      holder.appendChild(image);
      if (locked) {
        const lock = document.createElement('i');
        lock.textContent = '🔒';
        holder.appendChild(lock);
      }
    });
  };

  const show = () => screen?.classList.remove('is-hidden');
  const hide = () => screen?.classList.add('is-hidden');

  const build = () => {
    screen = document.createElement('div');
    screen.className = 'banana-start-screen';
    screen.innerHTML = `
      <section class="start-copy" aria-labelledby="banana-start-title">
        <span class="start-kicker">LAS DIEZ ISLAS</span>
        <h1 id="banana-start-title">BANANA<br><em>RUSH</em></h1>
        <p>Corre, salta y conquista diez mundos tropicales.</p>
        <div class="start-actions">
          <button type="button" class="start-play">▶ JUGAR</button>
          <button type="button" class="start-levels">MAPA DE NIVELES</button>
        </div>
      </section>
      <img class="start-hero" src="./visual-assets/player-victory.png" alt="Personaje de Banana Rush">
      <div class="start-powerups" aria-hidden="true">
        <img src="./visual-assets/power-speed.png" alt=""><img src="./visual-assets/power-double.png" alt="">
        <img src="./visual-assets/power-shield.png" alt=""><img src="./visual-assets/power-life.png" alt="">
      </div>`;
    document.body.appendChild(screen);
    screen.querySelector('.start-play').addEventListener('click', () => {
      hide();
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    });
    screen.querySelector('.start-levels').addEventListener('click', () => {
      hide();
      document.querySelector('#banana-level-map-button')?.click();
    });
  };

  window.addEventListener('banana-rush-status', (event) => {
    if (event.detail?.status !== 'menu') hide();
  });
  window.addEventListener('banana-rush-home', () => {
    window.setTimeout(() => {
      document.querySelector('.level-map-close')?.click();
      show();
    }, 120);
  });

  const start = () => {
    build();
    decorateLevelCards();
    new MutationObserver(decorateLevelCards).observe(document.body, { childList: true, subtree: true });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start, { once: true }) : start();
})();
