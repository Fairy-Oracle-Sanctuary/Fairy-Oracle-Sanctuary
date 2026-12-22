// Run before the stylesheets so both pages start in the selected theme.
(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try {
    preference = localStorage.getItem('theme');
  } catch {
    // Storage can be disabled by the browser.
  }

  function applyTheme() {
    const explicit = preference === 'dark' || preference === 'light';
    root.dataset.theme = explicit ? preference : (system.matches ? 'dark' : 'light');
  }

  applyTheme();
  system.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('themeToggle')?.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem('theme', preference);
      } catch {
        // Keep the selected theme for the current page.
      }
    });
  });
})();
