(function () {
  var KEY = 'theme';

  function stored() {
    try {
      var t = localStorage.getItem(KEY);
      if (t === 'light' || t === 'dark') return t;
    } catch (e) {}
    return null; // no preference -> follow system
  }

  function resolved() {
    var p = stored();
    if (p === 'light' || p === 'dark') return p;
    try {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function apply() {
    var r = resolved();
    document.documentElement.setAttribute('data-theme', r);
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = r === 'dark' ? 'Dark' : 'Light';
  }

  // Set before first paint to avoid a flash.
  apply();

  function initThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = resolved() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply();
    });
  }

  function initNavToggle() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close on Escape and return focus to the toggle.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Close after choosing a destination.
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.closest('a')) setOpen(false);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initNavToggle();
    apply();
  });
})();
