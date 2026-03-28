(function() {
  const banner = document.querySelector('.banner');
  const background = banner.querySelector('.background');
  const vignette = banner.querySelector('.vignette');
  const snowGround = banner.querySelector('.snow-ground');
  const glowHalo = banner.querySelector('.glow-halo');
  const bottleContainer = banner.querySelector('.bottle-container');
  const bottle = bottleContainer.querySelector('.bottle');
  const gleam = bottle.querySelector('.bottle-gleam');
  const labelArea = bottle.querySelector('.label-area');
  const labelWordmark = bottle.querySelector('.label-wordmark');
  const condensation = bottle.querySelectorAll('.condensation');
  const headline = banner.querySelector('.headline');
  const headlineLines = headline.querySelectorAll('.headline-line');
  const logo = banner.querySelector('.logo');
  const logoText = logo.querySelector('.logo-text');
  const legal = banner.querySelector('.legal');
  const bokehCircles = banner.querySelectorAll('.bokeh');
  const stars = banner.querySelectorAll('.star');
  const snowflakes = banner.querySelectorAll('.snowflake');

  const EASE_OUT = 'ease-out';
  const EASE_IN = 'ease-in';
  const EASE_IN_OUT = 'ease-in-out';
  const BOUNCE = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
  const SMOOTH = 'cubic-bezier(0.22, 1, 0.36, 1)';

  function setAnimation(el, name, duration, easing, delay, fillMode) {
    el.style.animation = name + ' ' + duration + 's ' + easing + ' ' + delay + 's ' + (fillMode || 'forwards');
  }

  function stopAnimation(el) {
    el.style.animationPlayState = 'paused';
  }

  function freezeAll() {
    const allAnimated = banner.querySelectorAll('*');
    allAnimated.forEach(function(el) {
      if (el.style.animation && el.style.animation.indexOf('infinite') === -1) {
        el.style.animationPlayState = 'paused';
      }
    });
  }

  var t = 0;

  // Phase 1: The Reveal (0s - 3s)
  t = 0;
  setAnimation(background, 'fadeIn', 1.0, EASE_OUT, t, 'forwards');

  bokehCircles.forEach(function(circle, i) {
    setAnimation(circle, 'bokehPop', 0.6, BOUNCE, 0.3 + i * 0.15, 'forwards');
    setAnimation(circle, 'bokehPulse', circle.style.getPropertyValue('--bokeh-duration').trim(), EASE_IN_OUT, 0.3 + i * 0.15 + 0.6, 'forwards');
  });

  t = 0.5;
  setAnimation(snowGround, 'slideUp', 0.8, EASE_OUT, t, 'forwards');

  t = 1.0;
  setAnimation(glowHalo, 'fadeIn', 1.5, EASE_IN_OUT, t, 'forwards');

  t = 1.2;
  snowflakes.forEach(function(flake) {
    flake.style.animationDelay = flake.style.getPropertyValue('--delay');
  });

  t = 2.0;
  setAnimation(vignette, 'fadeIn', 1.0, EASE_IN, t, 'forwards');

  // Phase 2: The Hero (3s - 7s)
  t = 3.0;
  setAnimation(bottleContainer, 'bottleRise', 1.2, SMOOTH, t, 'forwards');

  t = 3.3;
  setAnimation(labelArea, 'labelAppear', 0.6, EASE_OUT, t, 'forwards');
  setAnimation(labelWordmark, 'fadeIn', 0.6, EASE_OUT, t + 0.2, 'forwards');

  t = 4.0;
  setAnimation(gleam, 'gleamSweep', 1.0, EASE_IN_OUT, t, 'forwards');

  t = 4.5;
  setAnimation(glowHalo, 'glowPulse', 2.0, EASE_IN_OUT, t, 'forwards');

  t = 5.0;
  stars.forEach(function(star, i) {
    setAnimation(star, 'starAppear', 0.5, BOUNCE, t + i * 0.2, 'forwards');
    setAnimation(star, 'starRotate', star.style.getPropertyValue('--star-duration').trim(), 'linear', t + i * 0.2 + 0.5, 'infinite');
    setAnimation(star, 'starFlicker', star.style.getPropertyValue('--star-flicker').trim(), EASE_IN_OUT, t + i * 0.2 + 0.5, 'infinite');
  });

  t = 5.5;
  condensation.forEach(function(drop, i) {
    setAnimation(drop, 'condensationFade', 0.8, EASE_IN, t + i * 0.1, 'forwards');
  });

  // Phase 3: The Message (7s - 11s)
  t = 7.0;
  setAnimation(bottleContainer, 'bottleSlide', 1.0, EASE_IN_OUT, t, 'forwards');
  setAnimation(glowHalo, 'glowSlide', 1.0, EASE_IN_OUT, t, 'forwards');

  t = 7.5;
  setAnimation(headlineLines[0], 'headlineSlide', 0.7, SMOOTH, t, 'forwards');

  t = 8.0;
  setAnimation(headlineLines[1], 'headlineSlide', 0.7, SMOOTH, t, 'forwards');

  t = 8.5;
  setAnimation(headlineLines[2], 'headlineSlide', 0.7, SMOOTH, t, 'forwards');

  t = 9.5;
  headlineLines.forEach(function(line) {
    setAnimation(line, 'textGlow', 1.0, EASE_IN, t, 'forwards');
  });

  // Phase 4: The Seal (11s - 15s)
  t = 11.0;
  setAnimation(bokehCircles[0], 'dimBackground', 0.5, EASE_OUT, t, 'forwards');
  bokehCircles.forEach(function(circle, i) {
    if (i > 0) {
      setAnimation(circle, 'dimBackground', 0.5, EASE_OUT, t, 'forwards');
    }
  });
  snowGround.style.animation = 'dimBackground 0.5s ease-out ' + t + 's forwards';
  stars.forEach(function(star) {
    setAnimation(star, 'dimBackground', 0.5, EASE_OUT, t, 'forwards');
  });

  t = 11.5;
  setAnimation(logoText, 'logoRise', 0.8, SMOOTH, t, 'forwards');

  t = 12.5;
  setAnimation(logoText, 'logoShimmer', 1.0, EASE_IN_OUT, t, 'forwards');

  t = 13.0;
  setAnimation(legal, 'fadeIn', 0.5, EASE_IN, t, 'forwards');

  t = 14.0;
  stars.forEach(function(star) {
    setAnimation(star, 'sparkleFlash', 0.5, EASE_OUT, t, 'forwards');
  });

  // Freeze at 15s
  setTimeout(freezeAll, 15000);
})();
