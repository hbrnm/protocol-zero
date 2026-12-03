(function () {
  try {
    var stored = localStorage.getItem('p0_theme');
    var prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored === 'dark' || ((stored === 'system' || !stored) && prefersDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', '#09090B');
    }
  } catch (_) {
    // Ignore storage access errors in restricted private browsing modes
  }
})();
