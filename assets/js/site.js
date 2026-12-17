(function () {
  var root = document.documentElement;

  // Light/dark toggle, remembered in this browser.
  var btn = document.querySelector('.toggle');
  if (btn) {
    var sync = function () { btn.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'dark' ? 'true' : 'false'); };
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
    sync();
  }

  // Build email links in the browser so simple scrapers do not find the address.
  document.querySelectorAll('a.email').forEach(function (a) {
    var addr = a.dataset.u + '@' + a.dataset.d;
    a.href = 'mailto:' + addr;
    a.textContent = addr;
  });

  // Publication filter (Publications page). Also reads ?line=radiology etc. from the address.
  var filters = document.querySelector('.filters');
  if (filters) {
    var buttons = filters.querySelectorAll('button');
    var groups = document.querySelectorAll('.year-group');
    var empty = document.querySelector('.empty');
    var apply = function (tag) {
      var any = false;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === tag ? 'true' : 'false'); });
      groups.forEach(function (g) {
        var shown = 0;
        g.querySelectorAll('li').forEach(function (li) {
          var ok = tag === 'all' || (' ' + li.dataset.tags + ' ').indexOf(' ' + tag + ' ') !== -1;
          li.hidden = !ok;
          if (ok) shown++;
        });
        g.hidden = shown === 0;
        if (shown) any = true;
      });
      if (empty) empty.hidden = any;
    };
    buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.filter); }); });
    var wanted = new URLSearchParams(location.search).get('line');
    if (wanted && filters.querySelector('[data-filter="' + wanted + '"]')) apply(wanted);
  }
})();
