(function () {
  const body = document.body;
  const themeToggleButton = document.getElementById("themeToggle");
  const currentYearElement = document.getElementById("year");

  // Initialize year
  if (currentYearElement) currentYearElement.textContent = String(new Date().getFullYear());

  // Initialize theme from localStorage or prefers-color-scheme
  const savedTheme = localStorage.getItem("theme");
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
    body.classList.add('theme-light');
  }

  // Toggle theme
  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', () => {
      body.classList.toggle('theme-light');
      const isLight = body.classList.contains('theme-light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
  }

  // Smooth scroll for same-page anchors
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement && target.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      const id = target.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' });
        history.pushState(null, '', `#${id}`);
      }
    }
  });
})();