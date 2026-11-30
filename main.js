/* ==========================================================================
   Taremi · landing — Brief 04
   Solo lo que necesita comportamiento. Sin librerías.
   ========================================================================== */
(function () {
  'use strict';

  var movReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  function quieto() { return movReducido.matches; }

  /* ---------- Marca de ida al prototipo (la usa la sección 5) ----------
     tocoPrototipo dura toda la visita; la marca de sessionStorage se borra al volver */
  var tocoPrototipo = false;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-prototipo]');
    if (!a) return;
    tocoPrototipo = true;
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
    var vigiaCta = new IntersectionObserver(function (entradas) {
      var en = entradas[entradas.length - 1];
      /* Fuera de la vista y en la mitad de arriba = salió por arriba (bajo la barra cuenta como fuera) */
      var salioPorArriba = !en.isIntersecting && en.boundingClientRect.top < window.innerHeight / 2;
      barra.classList.toggle('con-boton', salioPorArriba);
    }, { rootMargin: '-76px 0px 0px 0px' });
    vigiaCta.observe(ctaPortada);
  } else {
    barra.classList.add('con-boton');
  }

  /* ---------- Mascota (SVG en línea, gesto «hola») ---------- */
  function mascotaHola(saluda) {
    return '<svg class="mascota' + (saluda ? ' saluda' : '') + '" viewBox="0 0 200 200" aria-hidden="true" focusable="false">' +
      '<path d="M34 118C18 126 14 142 24 150" fill="none" stroke="url(#mascota-degradado)" stroke-width="15" stroke-linecap="round"/>' +
      '<path class="brazo-hola" d="M164 104C180 94 188 78 184 60" fill="none" stroke="url(#mascota-degradado)" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M100 26C130 24 166 48 170 86C174 130 148 172 104 178C60 184 26 154 20 110C15 64 52 30 100 26Z" fill="url(#mascota-degradado)"/>' +
      '<ellipse cx="68" cy="56" rx="22" ry="12" transform="rotate(-24 68 56)" fill="#FFFFFF" opacity=".42"/>' +
      '<ellipse cx="66" cy="114" rx="7.3" ry="4.7" fill="#F2B4C7" opacity=".8"/><ellipse cx="134" cy="114" rx="7.3" ry="4.7" fill="#F2B4C7" opacity=".8"/>' +
      '<circle cx="80" cy="97" r="9" fill="#02171C"/><circle cx="120" cy="97" r="9" fill="#02171C"/>' +
      '<circle cx="82.6" cy="94.4" r="3" fill="#FFFFFF"/><circle cx="122.6" cy="94.4" r="3" fill="#FFFFFF"/>' +
      '<path d="M84 119C93 126 107 126 116 119" fill="none" stroke="#02171C" stroke-width="6" stroke-linecap="round"/></svg>';
  }

  /* ---------- Sección 1 · Portada: la fila que conversa ---------- */
  (function portada() {
    var seccion = document.getElementById('portada');
    var chat = document.getElementById('portada-chat');
    if (!seccion || !chat) return;
    var filas = seccion.querySelectorAll('[data-fila]');
    var puntos = seccion.querySelectorAll('[data-punto]');
    var cuenta = document.getElementById('portada-cuenta');

    var CHULO = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    var momentos = [
      { /* Cirugía de Marta */
        taremi: '<p><b>Hay que radicarla a más tardar mañana.</b> Yo la radico; tú solo revisas y confirmas.</p>' +
                '<span class="burbuja__boton" data-boton>Prepárala conmigo</span>',
        persona: 'Prepárala conmigo',
        cierre: 'Voy a enviar 3 documentos: la orden, la historia clínica y los exámenes previos.'
      },
      { /* Losartán: una sola tarjeta que se actualiza en su sitio */
        taremi: '<p data-titulo><b>Entrega 2 de 3</b></p>' +
                '<div class="entregas" aria-hidden="true"><i class="hecha">' + CHULO + '</i><i class="actual">' + CHULO + '</i><i class="falta"></i></div>' +
                '<p data-frase>Disponible en la farmacia de tu EPS.</p>' +
                '<div class="recoge"><div><span class="burbuja__boton" data-boton>Marcar como reclamada</span></div></div>',
        persona: 'Ya la reclamé',
        cierre: 'Con la entrega 3 se acaba la fórmula. ¿Te pido desde ya el control para renovarla?'
      },
      { /* Control de Sofía */
        taremi: '<p><b>Estos son los horarios más cercanos</b></p>' +
                '<span class="horario">Lunes · 9:00 a. m.<i aria-hidden="true"></i></span>' +
                '<span class="horario horario--elegido">Lunes · 3:00 p. m.<i aria-hidden="true"></i></span>' +
                '<span class="burbuja__boton" data-boton>Confirmar cita</span>',
        persona: 'Me sirve la del lunes a las 3:00 p. m.',
        cierre: 'Agendé el control de Sofía. Te aviso un día antes.'
      }
    ];

    var actual = 0, timers = [], automatico = true, visible = true, pendiente = false, yaSaludo = false;

    function limpiar() { timers.forEach(clearTimeout); timers = []; }
    function luego(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function nodo(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstChild; }

    function marcarFila(k) {
      filas.forEach(function (f, i) { f.classList.toggle('activa', i === k); });
      puntos.forEach(function (p, i) { p.setAttribute('aria-pressed', i === k ? 'true' : 'false'); });
      cuenta.textContent = (k + 1) + ' de 3';
    }

    function tocar(el) {
      if (!el) return;
      el.classList.remove('toca'); void el.offsetWidth; el.classList.add('toca');
      setTimeout(function () { el.classList.remove('toca'); }, 700);
    }

    /* Cada paso del momento. «anima» = false para dejarlo quieto (movimiento reducido) */
    function pasoTaremi(k, anima) {
      var m = momentos[k];
      var saluda = anima && !yaSaludo;
      if (saluda) yaSaludo = true;
      var masc = nodo(mascotaHola(saluda));
      var b = nodo('<div class="burbuja' + (anima ? ' entra' : '') + '">' + m.taremi + '</div>');
      if (anima) masc.classList.add('entra');
      chat.appendChild(masc);
      chat.appendChild(b);
    }
    function pasoPersona(k, anima) {
      var b = chat.querySelector('.burbuja');
      var boton = b && b.querySelector('[data-boton]');
      if (k === 1) {
        /* Losartán: cambian título y frase en el mismo instante; el botón se recoge */
        b.classList.add('reclamada');
        b.querySelector('[data-titulo]').outerHTML = '<p data-titulo' + (anima ? ' class="cambia"' : '') + '><b>Segunda entrega recibida</b></p>';
        b.querySelector('[data-frase]').outerHTML = '<p data-frase' + (anima ? ' class="cambia"' : '') + '>Puedes reclamar la tercera en un mes.</p>';
      } else if (boton) {
        boton.classList.add('usado');
      }
      chat.appendChild(nodo('<p class="burbuja burbuja--persona' + (anima ? ' entra-persona' : '') + '">' + momentos[k].persona + '</p>'));
    }
    function pasoCierre(k, anima) {
      chat.appendChild(nodo('<div class="burbuja' + (anima ? ' entra' : '') + '"><p>' + momentos[k].cierre + '</p></div>'));
    }

    function irA(k) {
      limpiar();
      actual = k;
      pendiente = false;
      marcarFila(k);
      chat.classList.remove('sale');
      chat.innerHTML = '';

      if (quieto()) {
        pasoTaremi(k, false); pasoPersona(k, false); pasoCierre(k, false);
        return;
      }
      var escribiendo;
      luego(450, function () { tocar(filas[k]); });
      luego(800, function () { pasoTaremi(k, true); });
      luego(2000, function () { tocar(chat.querySelector('[data-boton]')); });
      luego(2350, function () { pasoPersona(k, true); });
      luego(2800, function () {
        escribiendo = nodo('<div class="escribiendo entra" aria-hidden="true"><i></i><i></i><i></i></div>');
        chat.appendChild(escribiendo);
      });
      luego(3600, function () {
        if (escribiendo) escribiendo.remove();
        pasoCierre(k, true);
      });
      luego(6800, function () {
        if (!automatico) return;
        if (!visible) { pendiente = true; return; }
        siguiente();
      });
    }

    function siguiente() {
      var k = (actual + 1) % 3;
      chat.classList.add('sale');
      marcarFila(k);          /* la fila se funde con la siguiente (0,8 s) */
      luego(600, function () { irA(k); });
    }

    /* Elegir a mano detiene la rotación */
    puntos.forEach(function (p, i) {
      p.addEventListener('click', function () {
        automatico = false;
        chat.setAttribute('aria-live', 'polite'); /* elegido a mano: ahora sí se anuncia */
        irA(i);
      });
    });
    /* El foco dentro de la portada también la detiene */
    seccion.addEventListener('focusin', function () { automatico = false; });

    /* Fuera de pantalla no se cambia de momento (no anuncia nada mientras se lee otra cosa) */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        visible = e[0].isIntersecting;
        if (visible && pendiente && automatico && !quieto()) siguiente();
      }).observe(seccion);
    }

    irA(0);
  })();

  /* ---------- Sección 2 · El problema: todo por umbrales de scroll ----------
     Celular (cambio de Lida): arranca cuando el título de la sección llega arriba,
     bajo la barra, para que el desorden se alcance a ver antes de ordenarse. Desde
     ahí, cada tramo que se baja resalta una frase y levanta su papel.
     Computador: cada frase se resalta al cruzar el 60 % de la pantalla (el brief decía la
     mitad; Lida lo adelantó); las filas, 64 px después de la tercera, y el cierre, 128 px después.
     En los dos, el cierre entra solo si ya está en pantalla. Es reversible y no
     depende del tiempo. */
  (function problema() {
    var seccion = document.getElementById('el-problema');
    if (!seccion) return;
    var titulo = document.getElementById('problema-titulo');
    var frases = seccion.querySelectorAll('[data-frase]');
    var cierre = seccion.querySelector('.problema__cierre');
    var computador = window.matchMedia('(min-width: 1024px)');
    var ARRIBA = 76 + 16;   /* alto de la barra + un respiro */
    /* Celular: px bajados desde el arranque para cada frase */
    var TRAMOS = [0, 110, 220];
    /* Celular: las filas y el cierre salen cuando ese grupo («Por hacer» + filas + cierre)
       queda centrado en lo visible bajo la barra; las filas, 20 px antes que el cierre.
       Siempre con al menos 60 px después de la tercera frase, para ver el desorden. */
    var ANTES_FILAS = 20, MINIMO_DESPUES = 60;
    var ordenado = seccion.querySelector('.ordenado');
    /* Computador: px que se sigue bajando después de que la tercera frase cruza la mitad */
    var ORDENA = 64, CIERRA = 128;
    var LINEA_COMPUTADOR = 0.6;
    var pedido = false;

    function pasoCelular() {
      var bajado = ARRIBA - titulo.getBoundingClientRect().top;
      var paso = 0;
      for (var i = 0; i < 3; i++) { if (bajado >= TRAMOS[i]) paso = i + 1; }
      var centroGrupo = (ordenado.getBoundingClientRect().top + cierre.getBoundingClientRect().bottom) / 2;
      var centroVisible = (76 + window.innerHeight) / 2;
      var puede = bajado >= TRAMOS[2] + MINIMO_DESPUES;
      if (paso === 3 && puede && centroGrupo <= centroVisible + ANTES_FILAS) paso = 4;
      return { paso: paso, cierra: puede && centroGrupo <= centroVisible };
    }
    function pasoComputador() {
      /* Línea de arranque al 60 % de la pantalla (antes, 50 %): pedido de Lida para que el
         cambio a filas se vea completo */
      var mitad = window.innerHeight * LINEA_COMPUTADOR;
      var paso = 0;
      frases.forEach(function (f, i) { if (f.getBoundingClientRect().top < mitad) paso = i + 1; });
      var y = frases[2].getBoundingClientRect().top;
      if (paso === 3 && y < mitad - ORDENA) paso = 4;
      return { paso: paso, cierra: y < mitad - CIERRA };
    }

    function calcular() {
      pedido = false;
      if (quieto()) { seccion.setAttribute('data-paso', '5'); return; }
      var r = computador.matches ? pasoComputador() : pasoCelular();
      var paso = r.paso;
      if (paso === 4) {
        var cierreTop = cierre ? cierre.getBoundingClientRect().top : 0;
        if (r.cierra && cierreTop < window.innerHeight - 64) paso = 5;
      }
      /* Respaldo: si ya no se puede bajar más, se completa */
      if (paso > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) paso = 5;
      if (seccion.getAttribute('data-paso') !== String(paso)) seccion.setAttribute('data-paso', String(paso));
    }
    function pedir() { if (!pedido) { pedido = true; requestAnimationFrame(calcular); } }

    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    if (movReducido.addEventListener) movReducido.addEventListener('change', pedir);
    if (computador.addEventListener) computador.addEventListener('change', pedir);
    calcular();
  })();

  /* ---------- Sección 3 · Carrusel (solo celular) ----------
     scroll-snap hace el trabajo; aquí solo: la pista de puntos y que el carril
     reciba foco (y responda a las flechas) únicamente cuando se puede deslizar. */
  (function carrusel() {
    var carril = document.getElementById('carril');
    if (!carril) return;
    var tarjetas = carril.querySelectorAll('.tarjeta');
    var puntos = document.querySelectorAll('.pista i');
    var pedido = false;

    function desliza() { return carril.scrollWidth > carril.clientWidth + 1; }
    function actual() {
      var x = carril.scrollLeft, mejor = 0, dist = Infinity;
      tarjetas.forEach(function (t, i) {
        var d = Math.abs(t.offsetLeft - tarjetas[0].offsetLeft - x);
        if (d < dist) { dist = d; mejor = i; }
      });
      if (x + carril.clientWidth >= carril.scrollWidth - 2) mejor = tarjetas.length - 1;
      return mejor;
    }
    function pintar() {
      pedido = false;
      var k = actual();
      puntos.forEach(function (p, i) { p.classList.toggle('activo', i === k); });
    }
    var ETIQUETA = 'Cuatro cosas que hago contigo.';
    function ajustar() {
      if (desliza()) {
        carril.setAttribute('tabindex', '0');
        carril.setAttribute('aria-label', ETIQUETA + ' Usa las flechas para recorrerlas.');
      } else {
        carril.removeAttribute('tabindex');
        carril.setAttribute('aria-label', ETIQUETA);
      }
    }
    /* Flechas: una tarjeta por toque */
    carril.addEventListener('keydown', function (e) {
      if (!desliza() || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      e.preventDefault();
      var k = Math.max(0, Math.min(tarjetas.length - 1, actual() + (e.key === 'ArrowRight' ? 1 : -1)));
      carril.scrollTo({ left: tarjetas[k].offsetLeft - tarjetas[0].offsetLeft, behavior: quieto() ? 'auto' : 'smooth' });
    });
    carril.addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(pintar); } }, { passive: true });
    window.addEventListener('resize', ajustar);
    ajustar();
  })();

  /* ---------- Sección 4 · Un trámite completo ----------
     Un paso se vuelve el actual cuando su parte del hilo (computador) o su bloque
     (celular) llega a la mitad de la pantalla; los anteriores quedan hechos. Va por
     scroll y es reversible. */
  (function tramite() {
    var seccion = document.getElementById('un-tramite');
    if (!seccion) return;
    var partes = seccion.querySelectorAll('[data-paso]');
    var lista = seccion.querySelectorAll('[data-paso-lista]');
    var actual = -1, pedido = false;

    function pintar(k) {
      [partes, lista].forEach(function (grupo) {
        grupo.forEach(function (el, i) {
          el.classList.toggle('es-hecho', i < k - 1);
          el.classList.toggle('es-actual', i === k - 1);
        });
      });
      partes.forEach(function (el, i) {
        if (i === k - 1) el.setAttribute('aria-current', 'step');
        else el.removeAttribute('aria-current');
      });
    }
    /* Botones del hilo (cambio de Lida): solo dedo y mouse (tabindex -1, dentro de
       aria-hidden). Un mensaje con botones queda bloqueado cuando el mensaje siguiente
       cruza la mitad de la pantalla, y se desbloquea al subir. Las ramas del «no»
       quedan bloqueadas al tocarlas. */
    var mensajes = seccion.querySelectorAll('.tpaso__hilo > .msj, .tpaso__hilo > .burbuja, .rama__panel > .msj');
    function visible(el) { return el.getClientRects().length > 0; }
    function siguiente(msj) {
      var vio = false, sig = null;
      Array.prototype.some.call(mensajes, function (m) {
        if (vio && visible(m)) { sig = m; return true; }
        if (m === msj) vio = true;
        return false;
      });
      return sig;
    }
    function bloquear(mitad) {
      Array.prototype.forEach.call(mensajes, function (m) {
        var botones = m.querySelectorAll('[data-boton]');
        if (!botones.length) return;
        var sig = siguiente(m);
        var paso = !!sig && sig.getBoundingClientRect().top <= mitad;
        var si = paso || m.hasAttribute('data-tocado');
        botones.forEach(function (b) { b.classList.toggle('usado', si); });
      });
    }

    function calcular() {
      pedido = false;
      var mitad = window.innerHeight / 2, k = 0;
      partes.forEach(function (p) { if (p.getBoundingClientRect().top <= mitad) k++; });
      if (k !== actual) { actual = k; pintar(k); }
      bloquear(mitad);
    }
    function pedir() { if (!pedido) { pedido = true; requestAnimationFrame(calcular); } }
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    calcular();

    function tocar(b) {
      b.classList.remove('toca'); void b.offsetWidth; b.classList.add('toca');
      setTimeout(function () { b.classList.remove('toca'); }, 700);
    }
    /* Sin foco al tocar: son solo para dedo y mouse */
    seccion.addEventListener('mousedown', function (e) { if (e.target.closest('[data-boton]')) e.preventDefault(); });
    seccion.addEventListener('click', function (e) {
      var b = e.target.closest('[data-boton]');
      if (!b || b.classList.contains('usado')) return;
      var accion = b.getAttribute('data-boton');
      if (!accion) return;                    /* secundarios: no hacen nada */
      var msj = b.closest('.msj');
      if (!quieto()) tocar(b);
      if (accion === 'rama') {
        msj.setAttribute('data-tocado', '');
        pedir();
        return;
      }
      /* Camino principal: baja hasta la respuesta siguiente (queda al 40 % de la pantalla,
         así cruza la mitad y el mensaje tocado se bloquea) */
      var sig = siguiente(msj);
      if (!sig) return;
      var y = window.scrollY + sig.getBoundingClientRect().top - window.innerHeight * 0.4;
      setTimeout(function () {
        window.scrollTo({ top: y, behavior: quieto() ? 'auto' : 'smooth' });
      }, quieto() ? 0 : 250);
    });

    /* Qué llevar (cambio de Lida): cada fila se marca y se desmarca; la barra se
       llena según las marcadas y, con todas, el título pasa a «Todo listo».
       No se guarda nada: al recargar vuelve vacía. */
    var llevar = seccion.querySelector('[data-llevar]');
    if (llevar) {
      var filasLlevar = llevar.querySelectorAll('.llevar__i');
      var barraLlevar = llevar.querySelector('.progreso');
      var tituloLlevar = document.getElementById('llevar-titulo');
      llevar.addEventListener('click', function (e) {
        var fila = e.target.closest('.llevar__i');
        if (!fila) return;
        fila.setAttribute('aria-pressed', fila.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        var marcadas = llevar.querySelectorAll('.llevar__i[aria-pressed="true"]').length;
        var todas = marcadas === filasLlevar.length;
        barraLlevar.style.setProperty('--lleno', String(marcadas / filasLlevar.length));
        barraLlevar.classList.toggle('completo', todas);
        var titulo = todas ? 'Todo listo' : 'Qué llevar';
        if (tituloLlevar.textContent !== titulo) tituloLlevar.textContent = titulo;
      });
    }

    /* Rama del «no»: pestañas de verdad (clic, flechas, Inicio y Fin) */
    var tabs = seccion.querySelectorAll('[data-pestanas] [role="tab"]');
    function elegir(tab, conFoco) {
      tabs.forEach(function (t) {
        var si = t === tab;
        t.setAttribute('aria-selected', si ? 'true' : 'false');
        t.tabIndex = si ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !si;
      });
      if (conFoco) tab.focus();
      pedir();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { elegir(t, false); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % n;
        else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = n - 1;
        if (j === null) return;
        e.preventDefault();
        elegir(tabs[j], true);
      });
    });
  })();

  /* ---------- Mascotas: nunca dos a la vista ----------
     Las de [data-mascota] (sección 4 y burbuja de la sección 5). Si varias están en
     pantalla, solo se ve la de más abajo. Las que celebran [data-celebra] saltan una
     vez la primera vez que se ven (sin saltos con movimiento reducido). */
  (function vigiaMascotas() {
    var mascotas = Array.prototype.slice.call(document.querySelectorAll('[data-mascota]'));
    if (!mascotas.length || !('IntersectionObserver' in window)) return;
    var aLaVista = new Map();

    function repartir() {
      var vistas = mascotas.filter(function (m) { return aLaVista.get(m); });
      var abajo = null, y = -Infinity;
      vistas.forEach(function (m) {
        var t = m.getBoundingClientRect().top;
        if (t > y) { y = t; abajo = m; }
      });
      mascotas.forEach(function (m) { m.classList.toggle('es-relevada', vistas.length > 1 && m !== abajo); });
    }
    var vigia = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { aLaVista.set(e.target, e.isIntersecting); });
      repartir();
    });
    mascotas.forEach(function (m) { vigia.observe(m); });
    window.addEventListener('scroll', function () { if (mascotas.some(function (m) { return aLaVista.get(m); })) repartir(); }, { passive: true });

    var celebran = mascotas.filter(function (m) { return m.hasAttribute('data-celebra'); });
    var alVerse = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting || e.intersectionRatio < 0.6) return;
        alVerse.unobserve(e.target);
        if (quieto()) return;
        e.target.classList.add('salta');
        e.target.addEventListener('animationend', function () { e.target.classList.remove('salta'); }, { once: true });
      });
    }, { threshold: 0.6 });
    celebran.forEach(function (m) { alVerse.observe(m); });
  })();

  /* ---------- Sección 5 · La burbuja del formulario ----------
     Una sola mascota que cambia de gesto y de frase en su sitio:
     calma al llegar · hola al volver del prototipo · celebra al enviar. */
  var burbuja = (function () {
    var masc = document.getElementById('habla-masc');
    var frase = document.getElementById('habla-frase');
    if (!masc || !frase) return null;
    var CARA = '<path d="M100 26C130 24 166 48 170 86C174 130 148 172 104 178C60 184 26 154 20 110C15 64 52 30 100 26Z" fill="url(#mascota-degradado)"/>' +
      '<ellipse cx="68" cy="56" rx="22" ry="12" transform="rotate(-24 68 56)" fill="#FFFFFF" opacity=".42"/>' +
      '<ellipse cx="66" cy="114" rx="7.3" ry="4.7" fill="#F2B4C7" opacity=".8"/><ellipse cx="134" cy="114" rx="7.3" ry="4.7" fill="#F2B4C7" opacity=".8"/>';
    var OJOS = '<circle cx="80" cy="97" r="9" fill="#02171C"/><circle cx="120" cy="97" r="9" fill="#02171C"/>' +
      '<circle cx="82.6" cy="94.4" r="3" fill="#FFFFFF"/><circle cx="122.6" cy="94.4" r="3" fill="#FFFFFF"/>' +
      '<path d="M84 119C93 126 107 126 116 119" fill="none" stroke="#02171C" stroke-width="6" stroke-linecap="round"/>';
    function brazo(d, clase) {
      return '<path' + (clase ? ' class="' + clase + '"' : '') + ' d="' + d + '" fill="none" stroke="url(#mascota-degradado)" stroke-width="15" stroke-linecap="round"/>';
    }
    var GESTOS = {
      calma: brazo('M34 118C18 126 14 142 24 150') + brazo('M155 115.4C171 123.4 177 139.4 167 149.4') + CARA + OJOS,
      hola: brazo('M34 118C18 126 14 142 24 150') + brazo('M164 104C180 94 188 78 184 60', 'brazo-hola') + CARA + OJOS,
      celebra: brazo('M36 104C20 94 12 78 16 60') + brazo('M164 104C180 94 188 78 184 60') + CARA +
        '<path d="M72 101C77 95 85 95 90 101" fill="none" stroke="#02171C" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M110 101C115 95 123 95 128 101" fill="none" stroke="#02171C" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M80 117C90 130 110 130 120 117" fill="none" stroke="#02171C" stroke-width="6" stroke-linecap="round"/>'
    };
    var FRASES = {
      calma: 'Dos preguntas rápidas y me ayudas a mejorar.',
      hola: '¿Ya volviste? Cuéntame qué te pareció.',
      celebra: 'Listo, se lo pasé a Lida. Gracias por contarme.'
    };
    /* El mismo <svg> se queda (lo sigue el vigía de mascotas); cambia su dibujo */
    return function (gesto) {
      masc.classList.remove('saluda', 'salta');
      masc.innerHTML = GESTOS[gesto];
      frase.textContent = FRASES[gesto];
      if (quieto()) return;
      void masc.getBoundingClientRect();
      if (gesto === 'hola') masc.classList.add('saluda');
      if (gesto === 'celebra') masc.classList.add('salta');
    };
  })();

  /* ---------- Sección 5 · El formulario ----------
     Envío tomado tal cual de docs/version-anterior/main.js. Contrato en
     docs/Guia_Google_Sheets.md: los value de las píldoras son el texto que llega. */
  (function formulario() {
    var DESTINO = 'https://script.google.com/macros/s/AKfycbxWdf-zGiNa1okkiRjsCPnXp3obcW_nfy1-6hBl4OdXNf9zZEVZqxCHlq4zverc0xK-AA/exec';
    var ESPERA = 15000;
    var AYUDA_OTRA = 'Cuéntame qué otra cosa se te complica';

    var form = document.getElementById('formulario');
    var boton = document.getElementById('enviar');
    if (!form || !boton || !window.fetch) return;

    var comentario = form.elements.comentario;
    var correo = form.elements.correo;
    var sitio = form.elements.sitio;
    var avisoCorreo = document.getElementById('correo-aviso');
    var avisoEnvio = document.getElementById('envio-aviso');
    var habla = document.getElementById('habla');
    var resumen = document.getElementById('resumen');
    var resumenCampos = document.getElementById('resumen-campos');
    var despues = document.getElementById('despues');
    var despuesPrototipo = document.getElementById('despues-prototipo');
    var despuesLinkedin = document.getElementById('despues-linkedin');
    var pliegueBtn = document.getElementById('pliegue-btn');
    var pliegue = document.getElementById('pliegue-campos');
    var ayuda = comentario.getAttribute('placeholder');
    var TEXTO_BOTON = boton.textContent;
    var enviando = false, enviado = false, yaVolvio = false;

    /* Píldoras: botones con aria-pressed */
    function pildoras(nombre) { return Array.prototype.slice.call(form.querySelectorAll('.pildora[name="' + nombre + '"]')); }
    function marcadas(nombre) {
      return pildoras(nombre).filter(function (p) { return p.getAttribute('aria-pressed') === 'true'; })
        .map(function (p) { return p.value; });
    }
    form.addEventListener('click', function (e) {
      var p = e.target.closest('.pildora');
      if (!p) return;
      var marca = p.getAttribute('aria-pressed') !== 'true';
      p.setAttribute('aria-pressed', marca ? 'true' : 'false');
      /* «Por ahora, para nadie» excluye a las otras dos, y al revés. */
      if (p.name === 'para' && marca) {
        var excluye = p.hasAttribute('data-excluye');
        pildoras('para').forEach(function (otra) {
          if (otra !== p && otra.hasAttribute('data-excluye') !== excluye) otra.setAttribute('aria-pressed', 'false');
        });
      }
      if (p.hasAttribute('data-otra')) comentario.setAttribute('placeholder', marca ? AYUDA_OTRA : ayuda);
    });

    /* Pliegue del comentario (en los dos anchos) */
    function abrir(si) {
      pliegueBtn.setAttribute('aria-expanded', si ? 'true' : 'false');
      pliegue.classList.toggle('cerrado', !si);
    }
    pliegueBtn.addEventListener('click', function () { abrir(pliegueBtn.getAttribute('aria-expanded') !== 'true'); });

    /* Al volver del prototipo: una sola vez por visita, y nunca después de enviar */
    function alVolver() {
      if (yaVolvio || enviado || document.visibilityState !== 'visible') return;
      var fue = false;
      try { fue = sessionStorage.getItem('taremi-fue-al-prototipo') === '1'; } catch (err) { /* sin almacenamiento */ }
      if (!fue) return;
      yaVolvio = true;
      try { sessionStorage.removeItem('taremi-fue-al-prototipo'); } catch (err) { /* sin almacenamiento */ }
      if (burbuja) burbuja('hola');
      abrir(true);
      /* La burbuja cambia en la sección 5: si la tarjeta no está a la vista, la barra invita a bajar */
      if (!tarjetaALaVista()) barra.classList.add('volvio');
    }

    /* Enlace de la barra «¿Me cuentas qué te pareció?»: baja a la tarjeta (el ancla) y pone el foco en la burbuja */
    var tarjeta = document.getElementById('comentarios');
    var barraVolver = document.getElementById('barra-volver');
    function tarjetaALaVista() {
      var r = tarjeta.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > barra.offsetHeight;
    }
    function quitarVolver() { barra.classList.remove('volvio'); }
    if (barraVolver) {
      /* El salto del ancla corre después del clic y se lleva el foco: se baja desde aquí
         (scrollIntoView respeta scroll-padding y el scroll-behavior del CSS, también con movimiento reducido) */
      barraVolver.addEventListener('click', function (e) {
        e.preventDefault();
        tarjeta.scrollIntoView();
        habla.focus({ preventScroll: true });
      });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entradas) {
        if (entradas[entradas.length - 1].isIntersecting) quitarVolver();
      }, { rootMargin: '-76px 0px 0px 0px' }).observe(tarjeta);
    } else {
      window.addEventListener('scroll', function () { if (tarjetaALaVista()) quitarVolver(); }, { passive: true });
    }
    document.addEventListener('visibilitychange', alVolver);
    window.addEventListener('pageshow', alVolver);
    alVolver();

    function ocupar(valor) {
      enviando = valor;
      boton.textContent = valor ? 'Enviando…' : TEXTO_BOTON;
      if (valor) boton.setAttribute('aria-disabled', 'true');
      else boton.removeAttribute('aria-disabled');
    }

    function guardar(datos) {
      var corte = 'AbortController' in window ? new AbortController() : null;
      var reloj = window.setTimeout(function () { if (corte) corte.abort(); }, ESPERA);
      var opciones = { method: 'POST', body: JSON.stringify(datos) }; /* sin encabezados: sin consulta previa */
      if (corte) opciones.signal = corte.signal;

      function soltar() { window.clearTimeout(reloj); }
      return fetch(DESTINO, opciones)
        .then(function (respuesta) { return respuesta.json(); })
        .then(function (cuerpo) {
          soltar();
          if (!cuerpo || cuerpo.ok !== true) throw new Error('no guardado');
        }, function (error) {
          soltar();
          throw error;
        });
    }

    /* «Esto le pasé»: solo las filas que llenó, sin el correo */
    function mostrarResumen(datos) {
      var filas = [];
      if (datos.para.length) filas.push(['Para quién', datos.para.join(', ')]);
      if (datos.complica.length) filas.push(['Qué se te complica', datos.complica.join(', ')]);
      if (datos.comentario) filas.push(['Tu comentario', '«' + datos.comentario + '»']);
      resumenCampos.innerHTML = '';
      filas.forEach(function (f) {
        var campo = document.createElement('div');
        campo.className = 'campo';
        var k = document.createElement('span'); k.className = 'campo__k'; k.textContent = f[0];
        var v = document.createElement('span'); v.className = 'campo__v'; v.textContent = f[1];
        campo.appendChild(k); campo.appendChild(v);
        resumenCampos.appendChild(campo);
      });
      resumen.hidden = filas.length === 0;
    }

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      if (enviando) return;

      avisoCorreo.textContent = '';
      avisoEnvio.textContent = '';
      correo.removeAttribute('aria-invalid');

      var datos = {
        para: marcadas('para'),
        complica: marcadas('complica'),
        comentario: comentario.value.trim(),
        correo: correo.value.trim(),
        sitio: sitio.value
      };

      if (correo.value && !correo.checkValidity()) {
        abrir(true);
        correo.setAttribute('aria-invalid', 'true');
        avisoCorreo.textContent = 'Revisa tu correo: parece que le falta algo.';
        correo.focus();
        return;
      }

      if (!datos.para.length && !datos.complica.length && !datos.comentario && !datos.correo) {
        avisoEnvio.textContent = 'Marca una opción o escríbeme algo.';
        return;
      }

      ocupar(true);
      guardar(datos).then(function () {
        enviado = true;
        form.hidden = true;
        mostrarResumen(datos);
        quitarVolver();
        /* Un paso más: el prototipo si no lo abrió en esta visita; si ya, el LinkedIn de Lida */
        despuesPrototipo.hidden = tocoPrototipo;
        despuesLinkedin.hidden = !tocoPrototipo;
        despues.hidden = false;
        if (burbuja) burbuja('celebra');
        habla.focus();
      }, function () {
        ocupar(false);
        avisoEnvio.textContent = 'No pude guardarlo. Revisa tu conexión y vuelve a enviar.';
      });
    });

    /* En el HTML es «button» para que sin JS no recargue la página. */
    boton.setAttribute('type', 'submit');
  })();
})();
