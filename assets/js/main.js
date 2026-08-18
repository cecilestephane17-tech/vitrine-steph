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

const langueSauvee = localStorage.getItem('portfolio_lang') || 'fr';
appliquerLangue(langueSauvee);

// ---------------- Timeline animée au scroll ----------------
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree, i) => {
    if (entree.isIntersecting) {
      setTimeout(() => entree.target.classList.add('visible'), i * 90);
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.tl-item').forEach(el => observateur.observe(el));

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
