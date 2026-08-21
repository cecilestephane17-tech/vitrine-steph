// ---------------- Langue ----------------
function appliquerLangue(lang) {
  const dict = I18N[lang] || I18N.fr;
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const cle = el.getAttribute('data-i18n');
    if (dict[cle] !== undefined) { el.innerHTML = dict[cle]; }
  });
  document.querySelectorAll('.lang-toggle button').forEach(b => {
    b.classList.toggle('actif', b.dataset.lang === lang);
  });
  localStorage.setItem('portfolio_lang', lang);
}
document.querySelectorAll('.lang-toggle button').forEach(btn => {
  btn.addEventListener('click', () => appliquerLangue(btn.dataset.lang));
});
appliquerLangue(localStorage.getItem('portfolio_lang') || 'fr');

// ---------------- Thème clair / sombre ----------------
function appliquerTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = theme === 'sombre' ? ICONE_SOLEIL : ICONE_LUNE;
  localStorage.setItem('portfolio_theme', theme);
}
const ICONE_LUNE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>';
const ICONE_SOLEIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const actuel = document.documentElement.getAttribute('data-theme') === 'sombre' ? 'clair' : 'sombre';
    appliquerTheme(actuel);
  });
}
const themePrefere = localStorage.getItem('portfolio_theme')
  || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair');
appliquerTheme(themePrefere);

// ---------------- Animation au défilement (générique, toutes sections) ----------------
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree, i) => {
    if (entree.isIntersecting) {
      setTimeout(() => entree.target.classList.add('visible'), i * 70);
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.tl-item, .reveal').forEach(el => observateur.observe(el));

// ---------------- Menu mobile ----------------
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => menu.classList.toggle('ouvert'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('ouvert')));
}

// ---------------- Année du footer ----------------
const anneeEl = document.getElementById('annee');
if (anneeEl) anneeEl.textContent = new Date().getFullYear();
