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

  /* ---------- Sección 7: el formulario de comentarios ----------
     Contrato en docs/Guia_Google_Sheets.md (Parte 2). Los valores son los textos tal como se ven. */
  var alGuardar = null; /* lo define el bloque de la mascota: celebra cuando una respuesta se guardó */

  (function () {
    var DESTINO = 'https://script.google.com/macros/s/AKfycbxWdf-zGiNa1okkiRjsCPnXp3obcW_nfy1-6hBl4OdXNf9zZEVZqxCHlq4zverc0xK-AA/exec';
    var ESPERA = 15000;
    var AYUDA_OTRA = 'Cuéntame qué otra cosa se te complica';

    var formulario = document.getElementById('formulario');
    var boton = document.getElementById('enviar');
    if (!formulario || !boton || !window.fetch) return;

    var comentario = formulario.elements.comentario;
    var correo = formulario.elements.correo;
    var sitio = formulario.elements.sitio;
    var avisoCorreo = document.getElementById('correo-aviso');
    var avisoEnvio = document.getElementById('envio-aviso');
    var listo = document.getElementById('envio-listo');
    var ayuda = comentario.getAttribute('placeholder');
    var enviando = false;

    function marcadas(nombre) {
      return Array.prototype.slice.call(formulario.querySelectorAll('input[name="' + nombre + '"]:checked'))
        .map(function (casilla) { return casilla.value; });
    }

    formulario.addEventListener('change', function (evento) {
      var casilla = evento.target;
      if (casilla.type !== 'checkbox') return;

      /* «Por ahora, para nadie» excluye a las otras dos, y al revés. */
      if (casilla.name === 'para' && casilla.checked) {
        var excluye = casilla.hasAttribute('data-excluye');
        Array.prototype.forEach.call(formulario.querySelectorAll('input[name="para"]'), function (otra) {
          if (otra !== casilla && otra.hasAttribute('data-excluye') !== excluye) otra.checked = false;
        });
      }

      if (casilla.hasAttribute('data-otra')) {
        comentario.setAttribute('placeholder', casilla.checked ? AYUDA_OTRA : ayuda);
      }
    });

    function ocupar(valor) {
      enviando = valor;
      boton.textContent = valor ? 'Enviando…' : 'Enviar';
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

    formulario.addEventListener('submit', function (evento) {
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
        formulario.hidden = true;
        listo.textContent = 'Listo, lo guardé. Gracias: lo leo todo.';
        listo.hidden = false;
        listo.focus();
        if (alGuardar) alGuardar();
      }, function () {
        ocupar(false);
        avisoEnvio.textContent = 'No pude guardarlo. Revisa tu conexión y vuelve a enviar.';
      });
    });

    /* En el HTML es «button» para que sin JS no recargue la página. */
    boton.setAttribute('type', 'submit');
  })();

  /* ---------- Mascota: gestos y entradas ---------- */
  (function () {
    var CALMA_BRAZO = 'M155 115.4C171 123.4 177 139.4 167 149.4';
    var CALMA_BOCA = 'M84 119C93 126 107 126 116 119';
    var CALMA_BRAZO_IZQ = 'M34 118C18 126 14 142 24 150';
    var OJOS_CERRADOS = ['M72 98C77 104 85 104 90 98', 'M110 98C115 104 123 104 128 98'];
    var GESTOS = {
      calma: { brazo: CALMA_BRAZO, boca: CALMA_BOCA },
      hola: { brazo: 'M164 104C180 94 188 78 184 60', boca: CALMA_BOCA },
      descansa: { brazo: CALMA_BRAZO, boca: 'M92 121C97 124 103 124 108 121' },
      celebra: {
        brazo: 'M164 104C180 94 188 78 184 60',
        brazoIzq: 'M36 104C20 94 12 78 16 60',
        ojos: ['M72 101C77 95 85 95 90 101', 'M110 101C115 95 123 95 128 101'],
        boca: 'M80 117C90 130 110 130 120 117'
      }
    };
    var SALUDO = 1200;
    var CELEBRA = 2000;

    function poner(mascota, gesto) {
      var brazo = mascota.querySelector('.mascota__brazo');
      var brazoIzq = mascota.querySelector('.mascota__brazo-izq');
      var boca = mascota.querySelector('.mascota__boca');
      var ojos = mascota.querySelectorAll('.mascota__ojos-cerrados path');
      var trazos = GESTOS[gesto].ojos || OJOS_CERRADOS;
      mascota.setAttribute('data-gesto', gesto);
      if (brazo) brazo.setAttribute('d', GESTOS[gesto].brazo);
      if (brazoIzq) brazoIzq.setAttribute('d', GESTOS[gesto].brazoIzq || CALMA_BRAZO_IZQ);
      if (boca) boca.setAttribute('d', GESTOS[gesto].boca);
      for (var i = 0; i < ojos.length && i < trazos.length; i++) ojos[i].setAttribute('d', trazos[i]);
    }

    /* Al tocarla (o al pasar el cursor) saluda 1,2 s y vuelve a su gesto base.
       La base se lee en cada saludo (data-base): después de celebrar pasa a «calma».
       Es un personaje, no un botón: sin foco ni rol. */
    function conSaludo(mascota) {
      var reloj = 0;
      mascota.setAttribute('data-base', mascota.getAttribute('data-gesto') || 'calma');
      function saludar() {
        if (mascota.classList.contains('es-celebrando')) return;
        window.clearTimeout(reloj);
        poner(mascota, 'hola');
        reloj = window.setTimeout(function () {
          if (mascota.classList.contains('es-celebrando')) return;
          poner(mascota, mascota.getAttribute('data-base') || 'calma');
        }, SALUDO);
      }
      mascota.addEventListener('pointerenter', saludar);
      mascota.addEventListener('pointerdown', saludar);
    }

    var deLaHoja = document.querySelector('.hoja__mascota');
    var delCierre = document.querySelector('.cierre__mascota');

    /* Brief 03: la mascota del cierre celebra una vez, solo cuando una respuesta se guardó.
       Va antes de la salida de abajo: con movimiento reducido también celebra (quieta). */
    var yaCelebro = false;
    function celebrar() {
      delCierre.setAttribute('data-base', 'calma'); /* despierta por el resto de la visita */
      delCierre.classList.add('es-celebrando');     /* los dos saltos (solo sin movimiento reducido) */
      poner(delCierre, 'celebra');
      window.setTimeout(function () {
        delCierre.classList.remove('es-celebrando');
        poner(delCierre, 'calma');
      }, CELEBRA);
    }

    alGuardar = function () {
      if (yaCelebro || !delCierre) return;
      yaCelebro = true;
      if (!('IntersectionObserver' in window)) { celebrar(); return; }
      /* Si no está en pantalla, espera a que se vea al menos el 60 %. */
      var espera = new IntersectionObserver(function (entradas) {
        var entrada = entradas[entradas.length - 1];
        if (!entrada.isIntersecting || entrada.intersectionRatio < 0.6) return;
        espera.disconnect();
        celebrar();
      }, { threshold: 0.6 });
      espera.observe(delCierre);
    };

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
