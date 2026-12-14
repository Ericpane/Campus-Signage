/* School Announcement Board: slide player (shared by player_16_9 and player_9_16).
   Cross-fades between the slide iframes in #player: opacity only, then holds each slide.
   Fade and hold times come from the `transitionDuration` tokens in tokens.js (the runtime copy of the
   design system's `motion:` block); each iframe names its hold token in data-hold-token.
   With prefers-reduced-motion the player cuts instead of fading.

   Extras for people (never shown on a kiosk until someone uses the pointer or keyboard):
   Previous / Pause / Next buttons in the navigation overlay, ← → to step, Space to pause. */
(function () {
  'use strict';

  var doc = document, win = window;
  var stage = doc.getElementById('player');
  if (!stage) return;

  var cfg = {};
  try { cfg = win.tailwind.config.theme.extend.transitionDuration; } catch (e) { cfg = {}; }
  function ms(v) { return parseFloat(v); }
  var FADE = ms(cfg['slide-fade']) || 400;

  var slides = Array.prototype.map.call(stage.querySelectorAll('iframe'), function (el) {
    return { el: el, hold: ms(cfg[el.getAttribute('data-hold-token')]) || 5000 };
  });
  if (!slides.length) return;

  var mq = win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var cur = 0, timer = null, fading = false, paused = false;
  var ui = { count: null, toggle: null };
  stage.dataset.active = '1';

  function schedule() {
    clearTimeout(timer);
    if (paused || slides.length < 2) return;
    timer = setTimeout(function () { go(cur + 1); }, slides[cur].hold); // hold = fully visible time
  }

  function tell(frame) { // let the slide replay its entrance
    try { frame.contentWindow.postMessage({ type: 'signage:enter' }, '*'); } catch (e) { /* ignore */ }
  }

  function render() {
    if (ui.count) ui.count.textContent = (cur + 1) + ' / ' + slides.length;
    if (ui.toggle) ui.toggle.textContent = paused ? 'Play' : 'Pause';
  }

  function go(to) {
    if (fading || slides.length < 2) return;
    to = (to + slides.length) % slides.length;
    if (to === cur) return;
    clearTimeout(timer);
    fading = true;
    var a = slides[cur].el, b = slides[to].el;
    var fade = mq.matches ? 0 : FADE; // reduced motion -> instant cut
    function finish() {
      a.style.transition = 'none'; a.style.opacity = 0; void a.offsetWidth; a.style.transition = '';
      a.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-hidden', 'false');
      cur = to; fading = false;
      stage.dataset.active = String(cur + 1);
      render();
      schedule();
    }
    a.style.zIndex = 1; b.style.zIndex = 2; // incoming layer fades in over the outgoing one: no dip
    tell(b);
    if (fade === 0) {
      b.style.transition = 'none'; b.style.opacity = 1; void b.offsetWidth; b.style.transition = '';
      finish();
    } else {
      b.style.opacity = 1;
      setTimeout(finish, fade);
    }
  }

  function setPaused(p) {
    paused = p;
    render();
    if (paused) clearTimeout(timer); else if (!fading) schedule();
  }

  function init() {
    var S = win.Signage;
    if (S && !S.embedded) {
      S.captureArrows = true;
      if (S.slot) {
        function btn(label, fn) {
          var b = doc.createElement('button');
          b.type = 'button'; b.textContent = label; b.addEventListener('click', function () { fn(); S.show(); });
          S.slot.appendChild(b); return b;
        }
        var sp = doc.createElement('span'); sp.className = 'sig-sep'; sp.setAttribute('aria-hidden', 'true');
        S.slot.appendChild(sp);
        btn('Previous', function () { go(cur - 1); });
        ui.toggle = btn('Pause', function () { setPaused(!paused); });
        btn('Next', function () { go(cur + 1); });
        ui.count = doc.createElement('span'); ui.count.className = 'sig-count';
        ui.count.setAttribute('aria-live', 'polite');
        S.slot.appendChild(ui.count);
        render();
      }
      doc.addEventListener('keydown', function (e) {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
        else if (e.key === ' ' || e.key === 'Spacebar') {
          if (e.target && /^(BUTTON|A|INPUT)$/.test(e.target.tagName)) return;
          e.preventDefault(); setPaused(!paused);
        }
      });
    }
    win.addEventListener('load', schedule);
    if (doc.readyState === 'complete') schedule();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
