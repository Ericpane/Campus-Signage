/* School Announcement Board: shared runtime for every page.
   Plain JavaScript, no libraries, no network. Load it in <head>, after tokens.js.

   What it does
   - Fit to window: scales a fixed 1920x1080 / 1080x1920 frame to any screen as one piece (scale 1 on a matching display).
   - Entrance: zones fade in one after another. Opacity only, 400 ms ease-in-out (the design system's motion token).
   - Page changes: links cross-fade out before the next page loads.
   - Navigation overlay + keyboard shortcuts so every page can reach every other page (hidden until the pointer or keyboard is used).
   - Reduced motion: no fades, instant changes.

   All links are built from this script's own location, so the folder can be moved or copied anywhere. */
(function () {
  'use strict';

  var win = window, doc = document, root = doc.documentElement;

  /* ---------- where am I? (everything below is relative to this file) ---------- */
  var self = doc.currentScript;
  if (!self) {
    var tags = doc.getElementsByTagName('script');
    for (var i = tags.length - 1; i >= 0; i--) { if (/signage\.js(\?|#|$)/.test(tags[i].src)) { self = tags[i]; break; } }
  }
  var ROOT = new URL('../../', self.src); // the folder that contains index.html and assets/

  var segs = decodeURIComponent(location.pathname).split('/');
  segs.pop();
  var folder = segs.pop() || '';
  var mScreen = /^(\d)\._.+_(16_9|9_16)$/.exec(folder);
  var mPlayer = /^player_(16_9|9_16)$/.exec(folder);
  var kind = root.hasAttribute('data-sig-hub') ? 'hub'
           : mScreen ? 'screen'
           : mPlayer ? 'player'
           : folder === 'components' ? 'sheet'
           : 'doc';
  var orient = mScreen ? mScreen[2] : mPlayer ? mPlayer[1] : null;
  var num = mScreen ? +mScreen[1] : null;
  var inShell = win.name === 'sig-shell'; // a page being viewed inside the full screen holder (see navigate)
  var embedded = win.self !== win.top && !inShell; // inside the player or a hub thumbnail

  var SCREENS = [
    { dir: '1._main_announcement', label: 'Announcement' },
    { dir: '2._today_s_schedule', label: 'Schedule' },
    { dir: '3._urgent_notice', label: 'Urgent' },
    { dir: '4._reverse_polarity_test', label: 'Reverse' }
  ];
  var SHEETS = [
    ['announcement-card', 'Card'], ['category-tag', 'Tag'], ['date-time-block', 'Date'],
    ['event-row', 'Row'], ['footer-bar', 'Footer'], ['qr-block', 'QR']
  ];

  function urlOf(rel) { return new URL(rel, ROOT).href; }
  function urlScreen(n, o) { return urlOf(SCREENS[n - 1].dir + '_' + o + '/code.html'); }
  function urlPlayer(o) { return urlOf('player_' + o + '/code.html'); }
  function urlHub(o) { return urlOf('index.html') + (o === '9_16' ? '#portrait' : ''); }
  function curO() {
    if (kind === 'hub') return /portrait/i.test(location.hash) ? '9_16' : '16_9';
    return orient || '16_9';
  }
  function otherO(o) { return o === '16_9' ? '9_16' : '16_9'; }

  /* ---------- motion tokens (shared with player.js, read from tokens.js) ---------- */
  var tok = {};
  try { tok = win.tailwind.config.theme.extend.transitionDuration || {}; } catch (e) { tok = {}; }
  var FADE = parseFloat(tok['slide-fade']) || 400;
  var STAGGER = 140; // gap between zones during the entrance (not in the spec; keeps the whole entrance well under the 5 s hold)
  var mq = win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function reduced() { return !!mq.matches; }

  /* ---------- classes that must be set before first paint ---------- */
  if (kind === 'screen' || kind === 'player') root.classList.add('sig-fit');
  if (kind === 'sheet') root.classList.add('sig-sheet');
  if (kind === 'screen' && !reduced()) {
    root.classList.add('sig-prep');
    setTimeout(function () { root.classList.remove('sig-prep'); }, 3000); // safety: never leave the frame hidden
  }

  function stage() { return doc.getElementById('screen') || doc.getElementById('player') || doc.getElementById('sheet') || doc.body; }

  /* ---------- fit to window ---------- */
  function fit() {
    var el = doc.getElementById('screen') || doc.getElementById('player');
    if (el && (kind === 'screen' || kind === 'player')) {
      var W = el.offsetWidth, H = el.offsetHeight;
      if (!W || !H) return;
      var vw = root.clientWidth || win.innerWidth, vh = win.innerHeight;
      var s = Math.min(vw / W, vh / H);
      var x = (vw - W * s) / 2, y = (vh - H * s) / 2;
      el.style.transformOrigin = '0 0';
      el.style.transform = (Math.abs(s - 1) < 0.0005 && Math.abs(x) < 0.5 && Math.abs(y) < 0.5)
        ? '' : 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
    } else if (kind === 'sheet') {
      var sh = doc.getElementById('sheet');
      if (!sh) return;
      var k = Math.min(1, (root.clientWidth || win.innerWidth) / sh.offsetWidth);
      sh.style.transformOrigin = '0 0';
      sh.style.transform = k < 1 ? 'scale(' + k + ')' : '';
      doc.body.style.height = k < 1 ? Math.ceil(sh.offsetHeight * k) + 'px' : '';
    }
  }

  /* ---------- entrance: zones fade in one after another (opacity only) ---------- */
  var anims = [];
  function revealTargets() {
    var screen = doc.getElementById('screen');
    var out = [];
    if (!screen) return out;
    function add(n) { if (n && out.indexOf(n) < 0) out.push(n); }
    var zones = screen.querySelectorAll('[data-zone]');
    if (zones.length) {
      Array.prototype.forEach.call(zones, function (z) {
        var rows = z.querySelectorAll('[data-component-type="event-row"]');
        if (rows.length) { Array.prototype.forEach.call(rows, add); return; }
        var card = z.querySelector('[data-component-type="announcement-card"]');
        if (card) { Array.prototype.forEach.call(card.children, add); return; }
        add(z);
      });
    } else {
      Array.prototype.forEach.call(screen.children, add);
    }
    return out;
  }
  function reveal() {
    anims.forEach(function (a) { try { a.cancel(); } catch (e) { /* ignore */ } });
    anims = [];
    if (kind === 'screen' && !reduced()) {
      revealTargets().forEach(function (el, i) {
        if (!el.animate) return;
        anims.push(el.animate([{ opacity: 0 }, { opacity: 1 }],
          { duration: FADE, delay: i * STAGGER, easing: 'ease-in-out', fill: 'backwards' }));
      });
    }
    root.classList.remove('sig-prep');
  }
  function fadeInStage() {
    if (kind === 'screen' || reduced()) return;
    var s = stage();
    if (s && s.animate) s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: 'ease-in-out' });
  }

  /* The player tells a slide when it becomes the active one, so its entrance plays each time round. */
  win.addEventListener('message', function (e) {
    var d = e.data;
    if (d && d.type === 'signage:enter') reveal();
  });

  /* ---------- leaving a page: cross-fade out, then go ---------- */
  var leaving = false;
  var shell = null, shellAt = null;
  function isFs() { return !!(doc.fullscreenElement || doc.webkitFullscreenElement); }
  function openInShell(href) { // loading a new page would drop full screen, so show it in a frame instead
    if (!shell) {
      shell = doc.createElement('iframe');
      shell.name = 'sig-shell';
      shell.setAttribute('style', 'position:fixed;inset:0;width:100%;height:100%;border:0;background:#000;z-index:2147483647');
      shell.addEventListener('load', function () { shell.focus(); });
      doc.body.appendChild(shell);
    }
    shellAt = href;
    shell.src = href;
  }
  win.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || !shell || e.source !== shell.contentWindow) return;
    if (d.type === 'signage:at') shellAt = d.href;
    if (d.type === 'signage:fs-exit') { shellAt = d.href; (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc); }
  });
  function leaveShell() { if (shell && !isFs()) location.href = shellAt; }
  doc.addEventListener('fullscreenchange', leaveShell);
  doc.addEventListener('webkitfullscreenchange', leaveShell);
  if (inShell) win.parent.postMessage({ type: 'signage:at', href: location.href }, '*');

  function navigate(href) {
    if (isFs()) { openInShell(href); return; }
    if (leaving) return;
    leaving = true;
    var s = stage();
    if (reduced() || !s) { location.href = href; return; }
    s.style.transition = 'opacity ' + FADE + 'ms ease-in-out';
    s.style.opacity = '0';
    setTimeout(function () { location.href = href; }, FADE);
  }

  /* ---------- public bits other scripts (player.js, hub.js) use ---------- */
  var api = win.Signage = {
    kind: kind, orient: orient, num: num, embedded: embedded, root: ROOT.href,
    fade: FADE, reduced: reduced, reveal: reveal, go: navigate, fit: fit,
    url: { screen: urlScreen, player: urlPlayer, hub: urlHub, other: otherO },
    captureArrows: false, hud: null, slot: null, show: function () {}
  };

  /* ---------- everything below is for people, not for the kiosk or thumbnails ---------- */
  function onReady() {
    fit();
    reveal();
    fadeInStage();
    if (embedded) return;
    buildHud();
    wireKeys();
    wireLinks();
    if (kind === 'doc') wireCopy();
  }

  var hud = null, keysPanel = null, hideTimer = null;

  function mk(tag, attrs, text) {
    var n = doc.createElement(tag);
    if (attrs) for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }
  function link(href, text, current) {
    var a = mk('a', { href: href }, text);
    if (current) a.setAttribute('aria-current', 'page');
    return a;
  }
  function sep() { return mk('span', { 'class': 'sig-sep', 'aria-hidden': 'true' }); }

  function buildHud() {
    if (kind === 'hub') return; // the hub is the home page and has its own controls
    var o = curO();
    hud = mk('nav', { 'class': 'sig-hud', 'aria-label': 'Screen navigation' });
    hud.appendChild(link(urlHub(o), 'Hub'));
    hud.appendChild(sep());
    for (var n = 1; n <= 4; n++) {
      hud.appendChild(link(urlScreen(n, o), n + ' ' + SCREENS[n - 1].label, kind === 'screen' && num === n));
    }
    hud.appendChild(link(urlPlayer(o), 'Player', kind === 'player'));
    hud.appendChild(link(urlOf('signage_spec_token_annotation/code.html'), 'Spec', kind === 'doc'));
    if (kind === 'sheet') {
      hud.appendChild(sep());
      var here = decodeURIComponent(location.pathname).split('/').pop();
      SHEETS.forEach(function (s) { hud.appendChild(link(urlOf('components/' + s[0] + '.html'), s[1], here === s[0] + '.html')); });
    }
    if (orient) {
      hud.appendChild(sep());
      var sibling = urlOf(folder.replace(/(16_9|9_16)$/, otherO(orient)) + '/code.html');
      hud.appendChild(link(sibling, orient === '16_9' ? 'Portrait 9:16' : 'Landscape 16:9'));
    }
    var slot = mk('span', { 'class': 'sig-slot', style: 'display:contents' });
    hud.appendChild(slot);
    hud.appendChild(sep());
    var fs = mk('button', { type: 'button' }, 'Full screen');
    fs.addEventListener('click', toggleFullscreen);
    hud.appendChild(fs);
    var help = mk('button', { type: 'button', 'aria-label': 'Keyboard shortcuts' }, 'Keys');
    help.addEventListener('click', function () { toggleKeys(); showHud(); });
    hud.appendChild(help);
    var hide = mk('button', { type: 'button', 'class': 'sig-collapse' }, 'Hide menu ▾');
    hide.addEventListener('click', function () { setCollapsed(true); });
    hud.insertBefore(hide, hud.firstChild);
    doc.body.appendChild(hud);

    mini = mk('div', { 'class': 'sig-hud sig-mini' });
    var open = mk('button', { type: 'button' }, 'Menu ▴');
    open.addEventListener('click', function () { setCollapsed(false); });
    var full = mk('button', { type: 'button' }, 'Full screen');
    full.addEventListener('click', toggleFullscreen);
    mini.appendChild(open);
    mini.appendChild(full);
    doc.body.appendChild(mini);

    keysPanel = mk('div', { 'class': 'sig-keys', role: 'region', 'aria-label': 'Keyboard shortcuts' });
    var dl = mk('dl');
    var rows = [['1 – 4', 'Open screen 1 to 4']];
    if (kind === 'player') rows.push(['← →', 'Previous / next slide'], ['Space', 'Pause / resume']);
    else if (kind === 'screen') rows.push(['← →', 'Previous / next screen']);
    rows.push(['P', 'Player']);
    if (orient) rows.push(['O', 'Switch between 16:9 and 9:16']);
    rows.push(['H', 'Hub'], ['F', 'Full screen'], ['M', 'Hide or show the menu']);
    if (kind === 'screen') rows.push(['R', 'Replay the entrance']);
    rows.push(['?', 'Show or hide this list']);
    rows.forEach(function (r) { dl.appendChild(mk('dt', null, r[0])); dl.appendChild(mk('dd', null, r[1])); });
    keysPanel.appendChild(dl);
    doc.body.appendChild(keysPanel);

    api.hud = hud;
    api.slot = slot;
    api.show = showHud;

    ['mousedown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
      doc.addEventListener(ev, showHud, { passive: true });
    });
    // Browsers fire a synthetic mousemove when a page loads under a parked pointer. Only real movement counts:
    // the first event just records where the pointer is, later ones must travel a few pixels.
    var lastX = null, lastY = null;
    doc.addEventListener('mousemove', function (e) {
      if (lastX === null) { lastX = e.clientX; lastY = e.clientY; return; }
      if (Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY) < 4) return;
      lastX = e.clientX; lastY = e.clientY;
      showHud();
    }, { passive: true });
    root.classList.add('sig-idle');
    var saved = null;
    try { saved = localStorage.getItem('sig-collapsed'); } catch (e) { /* storage blocked */ }
    setCollapsed(saved === '1', true);
  }

  var mini = null;
  function setCollapsed(on, quiet) {
    if (!hud) return;
    if (doc.activeElement && doc.activeElement.blur) doc.activeElement.blur(); // focus would keep it on screen
    hud.style.display = on ? 'none' : '';
    mini.style.display = on ? '' : 'none';
    if (on) toggleKeys(false);
    try { localStorage.setItem('sig-collapsed', on ? '1' : '0'); } catch (e) { /* storage blocked */ }
    if (!quiet) showHud();
  }

  function showHud() {
    if (!hud) return;
    hud.classList.add('sig-on');
    mini.classList.add('sig-on');
    root.classList.remove('sig-idle');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideHud, 3500);
  }
  function hideHud() {
    if (!hud) return;
    var pinned = keysPanel && keysPanel.classList.contains('sig-on');
    if (pinned || hud.matches(':hover') || hud.matches(':focus-within') || mini.matches(':hover')) { hideTimer = setTimeout(hideHud, 3500); return; }
    hud.classList.remove('sig-on');
    mini.classList.remove('sig-on');
    if (mini.contains(doc.activeElement)) doc.activeElement.blur();
    root.classList.add('sig-idle');
  }
  function toggleKeys(force) {
    if (!keysPanel) return;
    var on = typeof force === 'boolean' ? force : !keysPanel.classList.contains('sig-on');
    keysPanel.classList.toggle('sig-on', on);
  }
  function toggleFullscreen() {
    if (inShell) { win.parent.postMessage({ type: 'signage:fs-exit', href: location.href }, '*'); return; }
    try {
      var fsEl = doc.fullscreenElement || doc.webkitFullscreenElement;
      if (fsEl) { (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc); }
      else { (root.requestFullscreen || root.webkitRequestFullscreen).call(root); }
    } catch (e) { /* the browser refused; nothing to do */ }
  }

  function stepScreen(d) {
    if (num === null) return;
    navigate(urlScreen(((num - 1 + d + 4) % 4) + 1, curO()));
  }

  function wireKeys() {
    doc.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      var k = e.key, o = curO(), handled = true;
      if (/^[1-4]$/.test(k)) navigate(urlScreen(+k, o));
      else if ((k === 'ArrowRight' || k === 'PageDown') && kind === 'screen' && !api.captureArrows) stepScreen(1);
      else if ((k === 'ArrowLeft' || k === 'PageUp') && kind === 'screen' && !api.captureArrows) stepScreen(-1);
      else if ((k === 'p' || k === 'P') && kind !== 'player') navigate(urlPlayer(o));
      else if ((k === 'h' || k === 'H') && kind !== 'hub') navigate(urlHub(o));
      else if ((k === 'o' || k === 'O') && orient) navigate(urlOf(folder.replace(/(16_9|9_16)$/, otherO(orient)) + '/code.html'));
      else if (k === 'f' || k === 'F') toggleFullscreen();
      else if ((k === 'm' || k === 'M') && hud) setCollapsed(hud.style.display !== 'none');
      else if (k === 'Escape' && inShell && !(keysPanel && keysPanel.classList.contains('sig-on'))) toggleFullscreen();
      else if ((k === 'r' || k === 'R') && kind === 'screen') reveal();
      else if (k === '?' && hud) toggleKeys();
      else if (k === 'Escape' && keysPanel && keysPanel.classList.contains('sig-on')) toggleKeys(false);
      else handled = false;
      if (handled) e.preventDefault();
    });
  }

  function wireLinks() {
    doc.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      var u;
      try { u = new URL(a.href); } catch (err) { return; }
      if (u.protocol !== location.protocol || !/\.html?$/i.test(u.pathname)) return;
      if (u.pathname === location.pathname && u.hash) return; // in-page anchor
      e.preventDefault();
      navigate(u.href);
    });
  }

  /* Spec sheet: click a colour value to copy it. */
  var toast = null, toastTimer = null;
  function say(msg) {
    if (!toast) { toast = mk('div', { 'class': 'sig-toast', role: 'status' }); doc.body.appendChild(toast); }
    toast.textContent = msg;
    toast.classList.add('sig-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('sig-on'); }, 1800);
  }
  function legacyCopy(t) {
    var ta = mk('textarea', { readonly: '', style: 'position:fixed;left:-9999px;top:0' });
    ta.value = t;
    doc.body.appendChild(ta);
    ta.select();
    try { doc.execCommand('copy'); } catch (e) { /* ignore */ }
    doc.body.removeChild(ta);
  }
  function copy(t) {
    if (navigator.clipboard && win.isSecureContext) {
      navigator.clipboard.writeText(t).catch(function () { legacyCopy(t); });
    } else { legacyCopy(t); }
    say('Copied ' + t);
  }
  function wireCopy() {
    Array.prototype.forEach.call(doc.querySelectorAll('span.tabular-nums.font-bold'), function (s) {
      var t = s.textContent.trim();
      if (!/^#[0-9A-Fa-f]{6}$/.test(t)) return;
      s.classList.add('sig-copy');
      s.setAttribute('role', 'button');
      s.setAttribute('tabindex', '0');
      s.setAttribute('title', 'Copy ' + t);
      s.addEventListener('click', function () { copy(t); });
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copy(t); } });
    });
  }

  /* ---------- go ---------- */
  win.addEventListener('resize', fit);
  doc.addEventListener('fullscreenchange', fit);
  win.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    leaving = false;
    var s = stage();
    if (s) { s.style.transition = ''; s.style.opacity = ''; }
    reveal();
  });
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', onReady);
  else onReady();
})();
