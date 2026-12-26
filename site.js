// Menü, etkin bölüm işareti ve ölçü çizgilerinin çizilmesi. Bu dosya yüklenmezse site yine çalışır.
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var dugme = document.querySelector('.menu-dugme'), menu = document.getElementById('menu');
  if (dugme && menu) {
    var kapat = function () { menu.classList.remove('acik'); dugme.setAttribute('aria-expanded', 'false'); dugme.textContent = 'Menü'; };
    dugme.addEventListener('click', function () {
      if (menu.classList.contains('acik')) { kapat(); return; }
      menu.classList.add('acik'); dugme.setAttribute('aria-expanded', 'true'); dugme.textContent = 'Kapat';
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) kapat(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('acik')) { kapat(); dugme.focus(); } });
  }
  var meslek = document.querySelector('.meslek');
  if (!('IntersectionObserver' in window)) { if (meslek) meslek.classList.add('cizildi'); return; }
  if (meslek) {
    var cizim = new IntersectionObserver(function (g) {
      if (g[0].isIntersecting) { meslek.classList.add('cizildi'); cizim.disconnect(); }
    }, { threshold: 0.35 });
    cizim.observe(meslek);
  }
  var baglar = {};
  document.querySelectorAll('#menu a[href^="#"]').forEach(function (a) { baglar[a.getAttribute('href').slice(1)] = a; });
  var izle = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) {
      if (!g.isIntersecting) return;
      Object.keys(baglar).forEach(function (k) { baglar[k].removeAttribute('aria-current'); });
      if (baglar[g.target.id]) baglar[g.target.id].setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { izle.observe(s); });
});
