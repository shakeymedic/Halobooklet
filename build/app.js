// HALO QRH website and app behaviour: search, Prepare/Action tabs, tick-boxes and offline support.
(function () {
  'use strict';
  var inApp = /HaloQrhApp\//.test(navigator.userAgent);
  if (inApp) {
    document.documentElement.classList.add('in-app');
    // Android's WebView ignores download links; as a plain link the app catches it and saves the PDF itself
    document.querySelectorAll('[data-pdf]').forEach(function (a) { a.removeAttribute('download'); });
  }

  // The booklet's print button. Android's WebView cannot print, so in the app it opens the bundled PDF instead
  var printBtn = document.querySelector('[data-print]');
  if (printBtn) {
    var pdf = printBtn.getAttribute('data-print');
    if (inApp && !pdf) printBtn.hidden = true;
    printBtn.addEventListener('click', function () { if (inApp) location.href = pdf; else window.print(); });
  }

  // Search on the home page (matches procedure names, their other names and the full text of both cards).
  // Hyphens and apostrophes are ignored, so "maxfax" finds "Max-Fax"; matches on a name are listed first.
  var q = document.getElementById('q');
  if (q) {
    var plain = function (s) { return s.toLowerCase().replace(/[-\u2010\u2011\u2013\u2014'\u2019]/g, ''); };
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-search]')).map(function (li) {
      return { li: li, list: li.parentNode, name: plain(li.getAttribute('data-name')), all: plain(li.getAttribute('data-search')) };
    });
    var groups = Array.prototype.slice.call(document.querySelectorAll('.group'));
    var main = document.getElementById('main');
    var none = document.getElementById('no-results');
    q.addEventListener('input', function () {
      var terms = plain(q.value).trim().split(/\s+/).filter(Boolean);
      var has = function (hay) { return terms.every(function (t) { return hay.indexOf(t) !== -1; }); };
      var shown = 0;
      var named = [];
      var others = [];
      items.forEach(function (item) {
        // Other names and card text together, so "cvc wire" or "cricothyroidotomy bougie" finds the card.
        var ok = has(item.all + ' ' + item.name);
        item.li.hidden = !ok;
        if (ok) shown++;
        (terms.length && has(item.name) ? named : others).push(item);
      });
      // Put name matches first within their group, and their groups first on the page
      named.concat(others).forEach(function (item) { item.list.appendChild(item.li); });
      var first = groups.filter(function (g) { return named.some(function (item) { return g.contains(item.li); }); });
      first.concat(groups.filter(function (g) { return first.indexOf(g) === -1; })).forEach(function (g) {
        g.hidden = !g.querySelector('[data-search]:not([hidden])');
        main.appendChild(g);
      });
      document.querySelectorAll('[data-no-search]').forEach(function (li) { li.hidden = terms.length > 0; li.parentNode.appendChild(li); });
      none.hidden = shown > 0;
    });
  }

  // Prepare / Action tabs; #action in the address opens the action card directly
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-tab]'));
  function show(name, push) {
    var bar = document.querySelector('.tabs');
    var covered = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight; // height hidden by the two sticky bars
    var sheet = document.getElementById(name);
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      document.getElementById(t.getAttribute('data-tab')).hidden = !on;
    });
    // Always start at the top of the card. The margin also applies when the address itself ends in #action
    sheet.style.scrollMarginTop = covered + 'px';
    if (sheet.getBoundingClientRect().top < covered) sheet.scrollIntoView();
    if (push) history.replaceState(null, '', name === 'action' ? '#action' : location.pathname + location.search);
  }
  if (tabs.length) {
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        show(t.getAttribute('data-tab'), true);
      });
    });
    show(location.hash === '#action' ? 'action' : 'prepare', false);
  }

  // Tick-boxes, as in the booklet
  document.querySelectorAll('.checklist-item').forEach(function (item) {
    var box = item.querySelector('.checkbox');
    if (!box) return;
    item.setAttribute('role', 'checkbox');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-checked', box.classList.contains('checked') ? 'true' : 'false');
    function toggle() {
      box.classList.toggle('checked');
      item.setAttribute('aria-checked', box.classList.contains('checked') ? 'true' : 'false');
    }
    item.style.cursor = 'pointer';
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); }
    });
  });

  // "3 of 9 got" above each card's tick-boxes, with Reset, so the person fetching kit can see what is left
  document.querySelectorAll('.web .sheet').forEach(function (sheet) {
    var boxes = Array.prototype.slice.call(sheet.querySelectorAll('.checklist-item .checkbox'));
    if (!boxes.length) return;
    var bar = document.createElement('div');
    bar.className = 'got-bar';
    bar.setAttribute('role', 'status');
    var label = document.createElement('span');
    var reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'got-reset';
    reset.textContent = 'Reset';
    bar.appendChild(label);
    bar.appendChild(reset);
    var first = boxes[0].closest('.checklist-item');
    var host = first.closest('.section') || first.parentNode;
    host.parentNode.insertBefore(bar, host);
    function count() {
      var n = boxes.filter(function (b) { return b.classList.contains('checked'); }).length;
      label.textContent = n + ' of ' + boxes.length + ' got';
      bar.classList.toggle('all', n === boxes.length);
      reset.hidden = n === 0;
    }
    reset.addEventListener('click', function () {
      boxes.forEach(function (b) {
        b.classList.remove('checked');
        var item = b.closest('.checklist-item');
        if (item) item.setAttribute('aria-checked', 'false');
      });
      count();
    });
    // The box's own handler runs first (it is on the item), so the count is already right when this runs
    sheet.addEventListener('click', function (e) { if (e.target.closest('.checklist-item')) count(); });
    sheet.addEventListener('keydown', function (e) { if (e.target.closest('.checklist-item')) count(); });
    count();
  });

  // Read aloud: the Action card one step (one numbered section) at a time, in large text, with Next and Back at
  // the bottom. It shows the card's own sections, so it can never say anything the card does not.
  var actionSheet = document.getElementById('action');
  var steps = actionSheet ? Array.prototype.slice.call(actionSheet.querySelectorAll('.section')) : [];
  if (steps.length > 1) {
    var title = (document.querySelector('.web h1') || {}).textContent || document.title;
    var open = document.createElement('button');
    open.type = 'button';
    open.className = 'ra-open';
    open.innerHTML = '<span aria-hidden="true">▶</span> Read aloud, one step at a time';
    actionSheet.insertBefore(open, actionSheet.firstChild);
    var closeReader = null;
    window.addEventListener('popstate', function () { if (closeReader) closeReader(); });
    open.addEventListener('click', function () {
      var i = 0;
      var lock = null;
      var box = document.createElement('div');
      box.className = 'ra';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', 'Read aloud: ' + title);
      box.innerHTML = '<div class="ra-top"><span class="ra-where" aria-live="polite"></span><button type="button" class="ra-close">Close</button></div>' +
        '<div class="ra-body"></div>' +
        '<div class="ra-nav"><button type="button" class="ra-back">Back</button><button type="button" class="ra-next">Next</button></div>';
      var where = box.querySelector('.ra-where'), body = box.querySelector('.ra-body');
      var back = box.querySelector('.ra-back'), next = box.querySelector('.ra-next'), close = box.querySelector('.ra-close');
      function draw() {
        body.innerHTML = '';
        var step = steps[i].cloneNode(true);
        step.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
        body.appendChild(step);
        body.scrollTop = 0;
        where.textContent = title.trim() + ': step ' + (i + 1) + ' of ' + steps.length;
        back.disabled = i === 0;
        next.textContent = i === steps.length - 1 ? 'Done' : 'Next';
      }
      function go(d) {
        if (i + d >= steps.length) { shut(); return; }
        i = Math.max(0, i + d);
        draw();
      }
      closeReader = function () {
        closeReader = null;
        box.remove();
        document.documentElement.classList.remove('ra-on');
        document.removeEventListener('keydown', keys);
        if (lock) { lock.release().catch(function () {}); lock = null; }
        open.focus({ preventScroll: true });
      };
      function shut() { if (closeReader) { closeReader(); history.back(); } }
      function keys(e) {
        if (e.key === 'Escape') shut();
        else if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
      }
      back.addEventListener('click', function () { go(-1); });
      next.addEventListener('click', function () { go(1); });
      close.addEventListener('click', shut);
      document.addEventListener('keydown', keys);
      document.body.appendChild(box);
      document.documentElement.classList.add('ra-on');
      // Keep the screen on while someone reads (where the browser allows it)
      if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request('screen').then(function (l) { lock = l; }, function () {});
      history.scrollRestoration = 'manual';
      history.pushState({ reader: true }, '');
      draw();
      next.focus();
    });
  }

  // Diagrams: tap (or press Enter or Space) to open full size, so multi-panel figures can be panned and read
  // on a phone. Opening adds a history entry, so Back closes the diagram rather than leaving the procedure.
  var closeViewer = null;
  window.addEventListener('popstate', function () {
    if (closeViewer) closeViewer();
    setTimeout(function () { history.scrollRestoration = 'auto'; }, 0);
  });
  document.querySelectorAll('.web .diagram-img').forEach(function (img) {
    img.style.cursor = 'zoom-in';
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    img.setAttribute('aria-label', 'Enlarge diagram: ' + img.alt);
    img.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!closeViewer) img.click(); }
    });
    img.addEventListener('click', function () {
      var box = document.createElement('div');
      box.className = 'fig-zoom';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', img.alt || 'Diagram');
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'fig-zoom-close';
      close.textContent = 'Close';
      var big = document.createElement('img');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      box.appendChild(close);
      box.appendChild(big);
      closeViewer = function () {
        closeViewer = null;
        box.remove();
        document.removeEventListener('keydown', keys);
        img.focus({ preventScroll: true });
      };
      function shut() { if (closeViewer) { closeViewer(); history.back(); } }
      function keys(e) {
        if (e.key === 'Escape') shut();
        if (e.key === 'Tab') { e.preventDefault(); close.focus(); } // Close is the only control in the viewer
      }
      close.addEventListener('click', shut);
      document.addEventListener('keydown', keys);
      document.body.appendChild(box);
      history.scrollRestoration = 'manual'; // closing must not move the page behind the diagram
      history.pushState({ diagram: true }, '');
      close.focus();
    });
  });

  // Offline: the website installs as an app and works with no signal (the Android app bundles everything instead)
  if (!inApp && 'serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js'); });
    // The PDF is large, so it is saved separately once the pages are safely stored (see sw.template.js)
    var savePdf = function () {
      var sw = navigator.serviceWorker.controller;
      if (sw && document.querySelector('[data-pdf]')) sw.postMessage('save-pdf');
    };
    navigator.serviceWorker.addEventListener('controllerchange', savePdf);
    savePdf();
    // Browsers fetch download links without asking the service worker, so with no signal hand over the saved copy
    document.querySelectorAll('[data-pdf]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!navigator.serviceWorker.controller) return;
        e.preventDefault();
        var link = document.createElement('a');
        link.download = a.getAttribute('href');
        var reachable = fetch(a.href, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
          return r.ok && /application\/pdf/i.test(r.headers.get('content-type') || '');
        }, function () { return false; });
        var slow = new Promise(function (done) { setTimeout(done, 4000, false); });
        Promise.race([reachable, slow]).then(function (online) {
          if (online) { link.href = a.href; link.click(); return; }
          return caches.match(a.href).then(function (r) { return r && r.blob(); }).then(function (blob) {
            if (!blob) { location.href = a.href; return; } // shows the "not saved on this device" page
            link.href = URL.createObjectURL(blob);
            link.click();
            setTimeout(function () { URL.revokeObjectURL(link.href); }, 60000);
          });
        });
      });
    });
  }
})();
