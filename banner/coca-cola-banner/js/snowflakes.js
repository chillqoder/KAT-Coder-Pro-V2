(function() {
  const container = document.getElementById('snowflakes');
  const count = 28;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';

    const size = Math.random() * 4 + 2;
    const duration = Math.random() * 5 + 4;
    const drift = (Math.random() * 40 - 20) + 'px';
    const delay = Math.random() * 6;
    const startX = Math.random() * 300;

    flake.style.width = size + 'px';
    flake.style.height = size + 'px';
    flake.style.setProperty('--fall-duration', duration + 's');
    flake.style.setProperty('--drift', drift);
    flake.style.setProperty('--delay', delay + 's');
    flake.style.setProperty('--start-x', startX + 'px');

    if (size >= 5) {
      flake.style.filter = 'blur(1px)';
    }

    flake.style.animation =
      'snowfall var(--fall-duration) linear var(--delay) infinite';

    container.appendChild(flake);
  }
})();
