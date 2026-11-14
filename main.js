/* Landing de Taremi · comportamiento
   Sesión 1: las pestañas de la sección 3 (en celular).
   Sesión 2: movimiento. El JS solo agrega movimiento: sin él, todo el contenido se ve. */

(function () {
  'use strict';

  var raiz = document.documentElement;
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var escritorio = window.matchMedia('(min-width: 1024px)');

  /* ---------- Pestañas de la sección 3 ---------- */
  (function () {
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
    raiz.classList.add('js');
  })();

  /* ---------- Scroll: un solo listener, un cuadro por pintura ----------
     Los «medidores» leen el diseño (solo al cargar y al cambiar de tamaño) y guardan los números.
     Los «seguidores» corren en cada cuadro y solo usan esos números guardados. */
  var medidores = [];
  var seguidores = [];
  var altoPantalla = window.innerHeight;
  var scrollMaximo = 0;
  var cuadroPedido = false;

  function limitar(valor) {
    return valor < 0 ? 0 : valor > 1 ? 1 : valor;
  }

  /* Distancia desde el inicio del documento. Solo se llama desde los medidores. */
  function arriba(elemento) {
    return elemento.getBoundingClientRect().top + window.scrollY;
  }

  function cuadro() {
    cuadroPedido = false;
    var y = Math.min(Math.max(window.scrollY, 0), scrollMaximo); /* sin el rebote de iOS */
    for (var i = 0; i < seguidores.length; i++) seguidores[i](y);
  }

  function pedirCuadro() {
    if (cuadroPedido) return;
    cuadroPedido = true;
    window.requestAnimationFrame(cuadro);
  }

  function medir() {
    altoPantalla = window.innerHeight;
    scrollMaximo = Math.max(0, raiz.scrollHeight - altoPantalla);
    for (var i = 0; i < medidores.length; i++) medidores[i]();
    pedirCuadro();
  }

  /* ---------- Barra ---------- */
  (function () {
    var barra = document.querySelector('.barra');
    var portada = document.querySelector('.portada');
    if (!barra || !portada) return;

    var UMBRAL = 8;
    var finPortada = 0;
    var altoBarra = 0;
    var yAntes = 0;
    var acumulado = 0;
    var solida = null;
    var oculta = false;

    function ocultar(valor) {
      if (valor === oculta) return;
      oculta = valor;
      barra.classList.toggle('es-oculta', valor);
    }

    medidores.push(function () {
      altoBarra = barra.offsetHeight;
      finPortada = arriba(portada) + portada.offsetHeight;
    });

    seguidores.push(function (y) {
      /* Transparente solo con la página arriba del todo: nunca pasa texto por debajo sin fondo. */
      var ahoraSolida = y > UMBRAL;
      if (ahoraSolida !== solida) {
        solida = ahoraSolida;
        barra.classList.toggle('es-solida', ahoraSolida);
      }

      var paso = y - yAntes;
      yAntes = y;

      /* Solo se esconde por debajo de 1024, pasada la portada y sin el foco dentro. */
      if (reducido || escritorio.matches || y + altoBarra < finPortada || barra.contains(document.activeElement)) {
        acumulado = 0;
        ocultar(false);
        return;
      }

      if (paso === 0) return;
      if ((paso > 0) !== (acumulado > 0)) acumulado = 0;
      acumulado += paso;
      if (acumulado > UMBRAL) ocultar(true);
      else if (acumulado < -UMBRAL) ocultar(false);
    });

    barra.addEventListener('focusin', function () {
      acumulado = 0;
      ocultar(false);
    });

    /* El CSS trae la barra transparente (arriba de la página). Si la página no está arriba
       (por ejemplo, al recargar a mitad de página), pasa a sólida apenas corre esto. */
    if (window.scrollY > UMBRAL) {
      solida = true;
      barra.classList.add('es-solida');
    }
  })();

  /* ---------- Sección 3: los papeles entran al celular de Inicio ---------- */
  (function () {
    if (reducido) return;

    var panel = document.getElementById('panel-inicio');
    var originales = Array.prototype.slice.call(document.querySelectorAll('.papeles .papel'));
    var celular = panel && panel.querySelector('.celular');
    var captura = celular && celular.querySelector('img');
    if (!captura || !originales.length) return;

    /* Dónde empieza cada papel: x e y como fracción del ancho y el alto del celular
       (desde su centro), y el giro en grados. */
    var SALIDAS = [
      [-0.18, -0.33, -5],
      [0.18, -0.15, 4],
      [-0.16, 0.07, -3],
      [0.18, 0.27, 6]
    ];
    var DESFASE = 0.15;
    var DURACION = 1 - DESFASE * (originales.length - 1);

    var vuelo = document.createElement('ul');
    vuelo.className = 'vuelo';
    vuelo.setAttribute('aria-hidden', 'true');
    var papeles = originales.map(function (original) {
      var copia = original.cloneNode(true);
      vuelo.appendChild(copia);
      return copia;
    });
    panel.appendChild(vuelo);

    var ancho = 0;
    var alto = 0;
    var inicio = 0;
    var fin = 0;
    var ultimo = -1;

    medidores.push(function () {
      /* En celular, si está elegida otra pestaña, el celular visible ocupa el mismo sitio. */
      var referencia = celular.offsetParent ? celular : document.querySelector('.panel.es-activo .celular');
      if (!referencia) return;
      var caja = referencia.getBoundingClientRect();
      var tope = caja.top + window.scrollY;
      ancho = caja.width;
      alto = caja.height;
      inicio = tope - altoPantalla;                 /* el celular asoma por abajo */
      fin = tope + alto / 2 - altoPantalla / 2;     /* su centro llega a la mitad */
      ultimo = -1;
    });

    seguidores.push(function (y) {
      var avance = fin > inicio ? limitar((y - inicio) / (fin - inicio)) : 1;
      if (avance === ultimo) return;
      ultimo = avance;

      captura.style.opacity = (0.15 + 0.85 * avance).toFixed(3);

      for (var i = 0; i < papeles.length; i++) {
        var salida = SALIDAS[i % SALIDAS.length];
        var t = limitar((avance - i * DESFASE) / DURACION);
        var resto = 1 - t;
        papeles[i].style.transform =
          'translate(-50%, -50%) translate(' +
          (salida[0] * ancho * resto).toFixed(1) + 'px, ' +
          (salida[1] * alto * resto).toFixed(1) + 'px) rotate(' +
          (salida[2] * resto).toFixed(2) + 'deg) scale(' +
          (1 - 0.7 * t).toFixed(3) + ')';
        papeles[i].style.opacity = (1 - t * t).toFixed(3);
      }
    });
  })();

  /* ---------- Sección 3: los otros tres celulares (solo se nota en escritorio) ---------- */
  (function () {
    var celulares = document.querySelector('.celulares');
    if (reducido || !celulares || !('IntersectionObserver' in window)) return;

    celulares.classList.add('en-espera');
    var observador = new IntersectionObserver(function (entradas) {
      if (!entradas[0].isIntersecting) return;
      celulares.classList.remove('en-espera');
      observador.disconnect();
    }, { rootMargin: '0px 0px -15% 0px' });
    observador.observe(celulares);
  })();

  /* ---------- Sección 2: el resaltador avanza ---------- */
  (function () {
    if (reducido) return;

    var seccion = document.querySelector('.problema');
    var monologo = seccion && seccion.querySelector('.monologo');
    if (!monologo) return;

    var resaltes = Array.prototype.slice.call(monologo.querySelectorAll('.resalta'));
    if (!resaltes.length) return;

    var inicio = 0;
    var fin = 0;
    var ultimo = -1;
    var revelado = false;

    /* La línea de cierre y el botón: una vez, al terminar el tramo (o si reciben el foco antes). */
    function revelar() {
      if (revelado) return;
      revelado = true;
      seccion.classList.remove('en-espera');
    }

    medidores.push(function () {
      var caja = monologo.getBoundingClientRect();
      var tope = caja.top + window.scrollY;
      var renglon = parseFloat(window.getComputedStyle(monologo).lineHeight) || 36;
      inicio = tope - altoPantalla;                                  /* entra por abajo */
      fin = tope + caja.height - renglon - altoPantalla * 0.4;       /* la última línea llega al 40 % */
      ultimo = -1;
    });

    seguidores.push(function (y) {
      var avance = fin > inicio ? limitar((y - inicio) / (fin - inicio)) : 1;
      if (avance === ultimo) return;
      ultimo = avance;

      for (var i = 0; i < resaltes.length; i++) {
        var t = limitar(avance * resaltes.length - i);
        resaltes[i].style.backgroundSize = (t * 100).toFixed(1) + '% 42%';
      }
      if (avance >= 1) revelar();
    });

    seccion.addEventListener('focusin', revelar);
    seccion.classList.add('en-espera');
  })();

  /* ---------- Sección 5: el celular fijo (solo se ve en escritorio) ---------- */
  (function () {
    var seccion = document.querySelector('.tramite');
    var columna = seccion && seccion.querySelector('.tramite__columna');
    var lista = columna && columna.querySelector('.pasos');
    if (!lista || !('IntersectionObserver' in window)) return;

    var RELLENO = 16;
    var SEPARACION = 12;
    var pasos = Array.prototype.slice.call(lista.children);
    var visor = document.createElement('div');
    visor.className = 'visor';

    var laminas = [];
    var laminaDelPaso = pasos.map(function (paso) {
      var capturas = Array.prototype.filter.call(paso.children, function (hijo) {
        return hijo.tagName === 'IMG';
      });
      if (!capturas.length) return -1;

      var nodo = document.createElement('div');
      nodo.className = 'visor__lamina';
      nodo.setAttribute('aria-hidden', 'true');

      var copias = capturas.map(function (captura) {
        var mitad = captura.classList.contains('captura--mitad');
        var copia = captura.cloneNode(false); /* mismo src y mismo alt */
        copia.className = 'visor__captura' + (mitad ? ' captura--mitad' : '');
        nodo.appendChild(copia);
        return {
          nodo: copia,
          razon: mitad ? 420 / 390 : Number(captura.getAttribute('height')) / Number(captura.getAttribute('width'))
        };
      });

      visor.appendChild(nodo);
      laminas.push({ nodo: nodo, capturas: copias });
      return laminas.length - 1;
    });
    if (!laminas.length) return;

    /* Un paso sin captura (el 1) muestra la del siguiente. */
    for (var i = pasos.length - 2; i >= 0; i--) {
      if (laminaDelPaso[i] === -1) laminaDelPaso[i] = laminaDelPaso[i + 1];
    }
    for (var j = 1; j < pasos.length; j++) {
      if (laminaDelPaso[j] === -1) laminaDelPaso[j] = laminaDelPaso[j - 1];
    }

    var activa = -1;
    function activar(indice) {
      if (indice === activa || indice < 0) return;
      activa = indice;
      laminas.forEach(function (lamina, n) {
        lamina.nodo.classList.toggle('es-activa', n === indice);
        lamina.nodo.setAttribute('aria-hidden', n === indice ? 'false' : 'true');
      });
    }

    /* Si las capturas de un paso no caben en el alto del marco, se achican juntas. */
    medidores.push(function () {
      if (!escritorio.matches) return;
      var ancho = visor.clientWidth - 2 * RELLENO;
      var alto = visor.clientHeight - 2 * RELLENO;
      if (ancho <= 0 || alto <= 0) return;

      laminas.forEach(function (lamina) {
        var huecos = SEPARACION * (lamina.capturas.length - 1);
        var total = 0;
        lamina.capturas.forEach(function (captura) { total += ancho * captura.razon; });
        var factor = total + huecos > alto ? (alto - huecos) / total : 1;
        lamina.capturas.forEach(function (captura) {
          captura.nodo.style.width = (ancho * factor).toFixed(1) + 'px';
        });
      });
    });

    lista.parentNode.insertBefore(visor, lista); /* dentro de .tramite__recorrido, que termina con el paso 7 */
    seccion.classList.add('con-visor');
    activar(laminaDelPaso[0]);

    /* Paso activo: el que cruza la mitad de la pantalla. */
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) activar(laminaDelPaso[pasos.indexOf(entrada.target)]);
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    pasos.forEach(function (paso) { observador.observe(paso); });
  })();

  /* ---------- Mascota: gestos y entradas ---------- */
  (function () {
    var CALMA_BRAZO = 'M155 115.4C171 123.4 177 139.4 167 149.4';
    var CALMA_BOCA = 'M84 119C93 126 107 126 116 119';
    var GESTOS = {
      calma: { brazo: CALMA_BRAZO, boca: CALMA_BOCA },
      hola: { brazo: 'M164 104C180 94 188 78 184 60', boca: CALMA_BOCA },
      descansa: { brazo: CALMA_BRAZO, boca: 'M92 121C97 124 103 124 108 121' }
    };
    var SALUDO = 1200;

    function poner(mascota, gesto) {
      var brazo = mascota.querySelector('.mascota__brazo');
      var boca = mascota.querySelector('.mascota__boca');
      mascota.setAttribute('data-gesto', gesto);
      if (brazo) brazo.setAttribute('d', GESTOS[gesto].brazo);
      if (boca) boca.setAttribute('d', GESTOS[gesto].boca);
    }

    /* Al tocarla (o al pasar el cursor) saluda 1,2 s y vuelve a su gesto.
       Es un personaje, no un botón: sin foco ni rol. */
    function conSaludo(mascota) {
      var base = mascota.getAttribute('data-gesto') || 'calma';
      var reloj = 0;
      function saludar() {
        window.clearTimeout(reloj);
        poner(mascota, 'hola');
        reloj = window.setTimeout(function () { poner(mascota, base); }, SALUDO);
      }
      mascota.addEventListener('pointerenter', saludar);
      mascota.addEventListener('pointerdown', saludar);
    }

    var deLaHoja = document.querySelector('.hoja__mascota');
    var delCierre = document.querySelector('.cierre__mascota');
    if (reducido || !('IntersectionObserver' in window)) return;

    if (deLaHoja) conSaludo(deLaHoja);
    if (delCierre) conSaludo(delCierre);

    /* Entradas, una vez cada una. */
    function alLlegar(elemento, margen) {
      if (!elemento) return;
      elemento.classList.add('en-espera');
      var observador = new IntersectionObserver(function (entradas) {
        if (!entradas[0].isIntersecting) return;
        elemento.classList.remove('en-espera');
        observador.disconnect();
      }, { rootMargin: margen });
      observador.observe(elemento);
    }

    var envoltura = document.querySelector('.hoja-envoltura');
    if (envoltura && deLaHoja) alLlegar(envoltura, '0px');          /* el borde de arriba de la hoja entra */
    alLlegar(document.querySelector('.cierre'), '0px 0px -20% 0px'); /* la silueta del cierre */

    /* Nunca dos mascotas a la vista: si coinciden, la de la hoja se oculta. */
    if (deLaHoja && delCierre) {
      var aLaVista = { hoja: false, cierre: false };
      var vigia = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
          aLaVista[entrada.target === deLaHoja ? 'hoja' : 'cierre'] = entrada.isIntersecting;
        });
        deLaHoja.classList.toggle('es-relevada', aLaVista.hoja && aLaVista.cierre);
      });
      vigia.observe(deLaHoja);
      vigia.observe(delCierre);
    }
  })();

  /* ---------- Arranque ---------- */
  window.addEventListener('scroll', pedirCuadro, { passive: true });
  window.addEventListener('resize', medir);
  window.addEventListener('load', medir);
  if ('ResizeObserver' in window) new ResizeObserver(medir).observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
  medir();
})();
