/* ==========================================================================
   Taremi · landing — Brief 04
   Solo lo que necesita comportamiento. Sin librerías.
   ========================================================================== */
(function () {
  'use strict';

  var movReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  function quieto() { return movReducido.matches; }

  /* ---------- Marca de ida al prototipo (la usa la sección 5) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-prototipo]');
    if (!a) return;
    try { sessionStorage.setItem('taremi-fue-al-prototipo', '1'); } catch (err) { /* sin almacenamiento */ }
  });

  /* ---------- Barra: sólida al bajar ---------- */
  var barra = document.getElementById('barra');
  function revisarBarra() { barra.classList.toggle('solida', window.scrollY > 8); }
  window.addEventListener('scroll', revisarBarra, { passive: true });
  revisarBarra();

  /* ---------- Barra: botón visible cuando el de la portada sale por arriba ---------- */
  var ctaPortada = document.getElementById('portada-cta');
  if (ctaPortada && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entradas) {
      var en = entradas[0];
      var salioPorArriba = !en.isIntersecting && en.boundingClientRect.top < 0;
      barra.classList.toggle('con-boton', salioPorArriba);
    }, { rootMargin: '-76px 0px 0px 0px' }).observe(ctaPortada);
  } else {
    barra.classList.add('con-boton');
  }
})();
