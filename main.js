/* Landing de Taremi · comportamiento
   Sesión 1: solo las pestañas de la sección 3 (en celular). */

(function () {
  'use strict';

  var lista = document.querySelector('.pestanas[role="tablist"]');
  if (!lista) return;

  var pestanas = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));

  function elegir(pestana, conFoco) {
    pestanas.forEach(function (otra) {
      var elegida = otra === pestana;
      var panel = document.getElementById(otra.getAttribute('aria-controls'));
      otra.setAttribute('aria-selected', elegida ? 'true' : 'false');
      otra.tabIndex = elegida ? 0 : -1;
      if (panel) panel.classList.toggle('es-activo', elegida);
    });
    if (conFoco) pestana.focus();
  }

  lista.addEventListener('click', function (evento) {
    var pestana = evento.target.closest('[role="tab"]');
    if (pestana) elegir(pestana, false);
  });

  lista.addEventListener('keydown', function (evento) {
    var actual = pestanas.indexOf(document.activeElement);
    if (actual === -1) return;

    var destino = -1;
    if (evento.key === 'ArrowRight') destino = (actual + 1) % pestanas.length;
    else if (evento.key === 'ArrowLeft') destino = (actual - 1 + pestanas.length) % pestanas.length;
    else if (evento.key === 'Home') destino = 0;
    else if (evento.key === 'End') destino = pestanas.length - 1;

    if (destino === -1) return;
    evento.preventDefault();
    elegir(pestanas[destino], true);
  });

  /* Sin JS se ven las cuatro capturas, una debajo de otra, y no hay pestañas. */
  document.documentElement.classList.add('js');
})();
