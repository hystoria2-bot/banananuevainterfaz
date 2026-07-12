(() => {
  'use strict';
  const load = (name) => {
    const image = new Image();
    image.decoding = 'async';
    image.src = `./visual-assets/${name}.png`;
    return image;
  };
  window.__bananaVisualAssets = {
    player: {
      idle: [load('player-idle-1'), load('player-idle-2')],
      run: Array.from({ length: 8 }, (_, i) => load(`player-run-${i + 1}`)),
      jump: [load('player-jump-1'), load('player-jump-2')],
      hurt: load('player-hurt'),
      victory: load('player-victory'),
    },
    enemies: Array.from({ length: 6 }, (_, i) => load(`enemy-${i + 1}`)),
    powerups: {
      speed: load('power-speed'), double: load('power-double'),
      shield: load('power-shield'), life: load('power-life'),
    },
  };
})();
