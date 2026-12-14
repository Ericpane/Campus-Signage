/* Hub page: live thumbnails (real pages in scaled iframes), 16:9 / 9:16 switch, replay on hover. */
(function () {
  'use strict';
  var doc = document, win = window;
  var hub = doc.querySelector('.hub');
  var buttons = Array.prototype.slice.call(doc.querySelectorAll('.hub-toggle button'));
  var cards = Array.prototype.slice.call(doc.querySelectorAll('.card'));
  var SIZE = { '16_9': [1920, 1080], '9_16': [1080, 1920] };
  var orient = /portrait/i.test(location.hash) ? '9_16' : '16_9';

  function scaleThumbs() {
    var w = SIZE[orient][0], h = SIZE[orient][1];
    cards.forEach(function (c) {
      var thumb = c.querySelector('.thumb'), f = c.querySelector('iframe');
      var s = thumb.clientWidth / w;
      f.style.width = w + 'px'; f.style.height = h + 'px';
      f.style.transform = 'scale(' + s + ')';
    });
  }

  function apply(o, silent) {
    orient = o;
    hub.setAttribute('data-orient', o);
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-orient') === o)); });
    cards.forEach(function (c) {
      var f = c.querySelector('iframe');
      var src = f.getAttribute('data-src').replace('%O', o);
      c.setAttribute('href', src);
      if (f.getAttribute('src') !== src) f.setAttribute('src', src);
    });
    scaleThumbs();
    if (!silent) {
      try { history.replaceState(null, '', o === '9_16' ? '#portrait' : location.pathname + location.search); } catch (e) { /* file:// may refuse */ }
    }
  }

  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-orient')); }); });
  // 'O' on the hub switches shape too
  doc.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'o' || e.key === 'O') apply(orient === '16_9' ? '9_16' : '16_9');
  });
  win.addEventListener('hashchange', function () { apply(/portrait/i.test(location.hash) ? '9_16' : '16_9', true); });
  win.addEventListener('resize', scaleThumbs);

  // Hover or focus replays a screen's entrance inside its thumbnail.
  cards.forEach(function (c) {
    function replay() {
      if (c.getAttribute('data-screen') === 'player') return;
      try { c.querySelector('iframe').contentWindow.postMessage({ type: 'signage:enter' }, '*'); } catch (e) { /* ignore */ }
    }
    c.addEventListener('mouseenter', replay);
    c.addEventListener('focus', replay);
  });

  apply(orient, true);
})();
