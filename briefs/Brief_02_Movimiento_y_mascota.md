Versión 1 · 12 nov 2026, 1:30 p. m.

# Brief 02 · Movimiento, mascota y correcciones de la revisión

Objetivo: que la página cuente la historia al bajar (desorden → Sonia → orden) sin pedir un solo clic. Además, tres correcciones de la revisión del Brief 01.

Alcance: `index.html`, `styles.css` y `main.js`.
**NO entra** (sesión 3): enviar los comentarios, que la mascota celebre al responder la pregunta (depende del envío), la analítica, la vista previa de LinkedIn y publicar. **No se tocan** los textos ni las capturas.

## Reglas de movimiento (valen para todo el brief)

- Solo `transform` y `opacity`. Duraciones 100 · 200 · 300 ms y la entrada de la silueta de 700; curva normal `cubic-bezier(.2,0,0,1)` y enfática `cubic-bezier(.23,1,.32,1)`.
- **Lo que sigue al scroll se deshace si la persona sube.** Lo que pasa «al llegar» ocurre una vez y queda quieto.
- El scroll se escucha con un solo listener `passive` y `requestAnimationFrame`. Sin librerías. Sin `animation-timeline` (todavía no funciona en todos los navegadores).
- **Con `prefers-reduced-motion: reduce`:** cada pieza en su estado final, que es el que dejó el Brief 01; la barra no se esconde; los cambios de captura son instantáneos.
- Sin JS, la página se ve como en el Brief 01. El JS solo agrega movimiento: no esconde contenido de entrada.

## Parte A · Correcciones (antes del movimiento)

1. **Barra opaca.** El fondo al 92 % deja leer el texto que pasa por debajo. En su estado sólido va con `--fondo` al 100 % (sin transparencia ni desenfoque).
2. **Portada más corta en celular.** Los cuatro papeles hoy ocupan unos 560 px uno debajo del otro. Por debajo de 768: en dos filas de dos, cada papel a unos 60 % del ancho, montados entre sí (márgenes negativos) y girados como ahora, con un alto total de **320 px o menos**. Que no tapen texto ni botones.
3. **Cierre.** Hoy la hoja termina, viene un tramo casi blanco y el degradado sale solo en el último borde. Debe quedar así:
   - Después de la hoja, una zona de cierre de unos 70 vh (mínimo 480 px) con el degradado de fondo **invertido**: `--fondo` arriba y `#BAF1F6` abajo, con la esquina azul abajo a la derecha.
   - La silueta grande abajo a la derecha, recortada por el borde, del mismo tamaño que la de la portada.
   - La mascota descansando sobre la silueta (ver Parte D).
   - El pie (texto y enlaces) arriba a la izquierda de esa zona, sobre el degradado. Sin el tramo blanco vacío entre la hoja y el pie.

**Detente aquí** y pídele a Lida que revise las tres correcciones. Sigue con la Parte B después de su OK.

## Parte B · Barra, portada y sección 3

**Barra.**
- Mientras se ve la portada: fondo transparente, sin sombra.
- Cuando la portada sale de la vista (el borde de abajo de la portada pasa por debajo de la barra): fondo `--fondo` y sombra flotante, con fundido de 200 ms.
- **Solo por debajo de 1024:** al bajar más de 8 px seguidos se esconde (`translateY(-100%)`, 200 ms); al subir 8 px vuelve. Nunca se esconde si tiene el foco dentro, ni mientras se ve la portada.

**Silueta de la portada (al cargar, una vez).** Entra con `opacity` 0 → 1, `scale(.92)` → 1 y `rotate(-24deg)` → `-18deg`, en 700 ms enfática. El título y los botones están visibles desde el primer cuadro: no se animan.

**Los papeles entran al celular (sección 3, sigue al scroll).**
- El tramo va desde que el celular de Inicio asoma por abajo de la pantalla hasta que su centro llega a la mitad de la pantalla.
- Al empezar ese tramo aparecen cuatro papeles **iguales a los de la portada** (mismo componente, misma pastilla de origen y mismo texto), regados alrededor del celular. La captura de Inicio está casi transparente (`opacity` .15).
- Mientras se baja, cada papel viaja hacia el centro del celular, se achica hasta `scale(.3)` y se desvanece, uno detrás de otro (desfase de un 15 % del tramo entre papeles). Al final del tramo la captura de Inicio queda en `opacity` 1 y no queda ningún papel.
- En celular pasa sobre el único celular. En escritorio, sobre el primero (Inicio); los otros tres celulares entran con un fundido simple al llegar a la sección.
- Los papeles de esta animación son decorativos: `aria-hidden="true"` y fuera del orden del teclado.

## Parte C · Sección 2 y sección 5

**El resaltador avanza (sección 2, sigue al scroll).**
- El tramo va desde que el monólogo entra por abajo hasta que su última línea llega a un 40 % del alto de la pantalla.
- Los cinco resaltados se pintan en orden, de izquierda a derecha, cada uno en su quinta parte del tramo (`background-size` de 0 % a 100 % de ancho; el alto sigue en 42 %).
- La línea «Todo eso cabe en una lista. La armo yo.» y el botón «Ver dónde queda» aparecen con un fundido y 12 px de subida cuando termina el tramo.
- Sin JS o con movimiento reducido, los resaltados ya están pintados, como hoy.

**El celular fijo de la sección 5 (solo ≥ 1024).**
- Dos columnas: a la izquierda (5 columnas de la retícula) un marco de celular **fijo** (`position: sticky`, centrado en la pantalla); a la derecha (7 columnas) los siete pasos, cada uno con al menos 70 vh de alto para que se lean de a uno.
- El marco mide 390 de ancho como máximo, tiene el fondo del hilo del prototipo (el degradado de fondo) y muestra la captura del paso activo, centrada. Si un paso tiene dos capturas (5 y 7), van una sobre otra; si no caben en el alto del marco, se escalan juntas para caber.
- **Paso activo:** el que cruza la mitad de la pantalla (`IntersectionObserver`). Al cambiar, la captura nueva entra con un fundido de 200 ms.
- Los pasos 1 y 2 muestran la misma captura. El recuadro «¿Y si la EPS dice que no?» se queda con su captura dentro, como hoy, y el marco sigue mostrando el paso 6 mientras se lee.
- En escritorio, las capturas dentro de los pasos se ocultan (`display: none`) y solo se ven en el marco. El `alt` de la imagen del marco es el de la captura del paso activo. El marco no anuncia los cambios (sin `aria-live`).
- La franja oscura del cierre de la sección va a todo el ancho, debajo de las dos columnas.
- Por debajo de 1024 la sección queda exactamente como está.

## Parte D · Mascota

La mascota pasa de `<img>` a **SVG en línea** (copiar el contenido de `img/marca/taremi-mascota.svg`), para poder cambiarle la cara y los brazos. Los gestos cambian el atributo `d` de los trazos y muestran u ocultan piezas (viewBox 0 0 200 200):

| Gesto | Brazo derecho | Ojos | Boca | Extra |
| --- | --- | --- | --- | --- |
| Calma (base) | `M155 115.4C171 123.4 177 139.4 167 149.4` | abiertos (como el archivo) | `M84 119C93 126 107 126 116 119` | — |
| Hola | `M164 104C180 94 188 78 184 60` | abiertos | igual a calma | — |
| Descansa | igual a calma | cerrados: `M72 98C77 104 85 104 90 98` y `M110 98C115 104 123 104 128 98` (trazo de tinta de 4, sin relleno) | `M92 121C97 124 103 124 108 121` | dos «z» en `--teal`, Figtree 700, arriba a la derecha (tamaños 26 y 18) |

El brazo izquierdo no cambia: `M34 118C18 126 14 142 24 150`.

**Mascota de la hoja (en calma).**
- **Al llegar** (cuando el borde de arriba de la hoja entra a la pantalla), sube desde 24 px más abajo con un fundido de 300 ms enfática. Una vez.
- **Al tocarla** (o al pasar el cursor en computador) saluda: gesto «hola» durante 1,2 s y vuelve a calma. Es un personaje, no un botón: sin foco de teclado y sin rol, porque no se pierde nada si alguien no la usa.

**Mascota del cierre.**
- Con el gesto «descansa» desde el principio, sobre la silueta del cierre.
- Al tocarla abre los ojos y saluda («hola») durante 1,2 s, y vuelve a descansar.
- La silueta del cierre entra igual que la de la portada (700 ms, una vez) cuando la zona de cierre llega a la pantalla.

**Nunca hay dos mascotas a la vista.** Si en alguna pantalla coinciden, la de la hoja se oculta.

## Criterios de aceptación

- [ ] Partes A a D funcionan en Chrome y en Safari de iPhone (Lida prueba en el suyo), a 390 y a 1280.
- [ ] Al bajar y volver a subir, los papeles y el resaltador se deshacen sin saltos.
- [ ] Con movimiento reducido activado en el sistema, la página se ve como en el Brief 01, con las tres correcciones: nada se mueve y la barra no se esconde.
- [ ] Con el JS desactivado, todo el contenido se ve.
- [ ] La barra nunca deja leer el texto que pasa por debajo.
- [ ] En celular, la portada no mide más de 1,2 veces el alto de la pantalla.
- [ ] El celular fijo de la sección 5 muestra siempre la captura del paso que se está leyendo, y no tapa la franja oscura.
- [ ] Sin errores en la consola y sin tirones al bajar (el scroll no recalcula diseño: nada de leer `offsetTop` dentro del cuadro de animación sin cache).

## Al terminar

- Entrada en `docs/Handoff_Landing.md`.
- Commit `Landing · Brief 02: movimiento, mascota y correcciones`.
- Resumen de 5 líneas o menos.
