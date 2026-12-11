(() => {
  const key = 'personal-theme';
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  let saved; try { saved = localStorage.getItem(key); } catch {}
  const apply = theme => { document.documentElement.dataset.theme = theme; };
  apply(saved === 'dark' || saved === 'light' ? saved : prefersDark.matches ? 'dark' : 'light');
  prefersDark.addEventListener('change', event => { if (!saved) apply(event.matches ? 'dark' : 'light'); });
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      saved = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(saved); try { localStorage.setItem(key, saved); } catch {}
    });
  });
})();
