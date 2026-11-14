# Handoff · Landing de Taremi

Una entrada por brief, la más reciente arriba: qué cambió, en qué archivos, qué se quitó y qué quedó pendiente.

## Brief 02b · Correcciones de la revisión (13 nov 2026)

**Qué cambió**
- `index.html`: los pasos de la sección 5 van dentro de `<div class="tramite__recorrido">`; la franja oscura queda fuera, debajo. Un `<noscript>` en el `<head>` deja la barra sólida cuando no hay JS.
- `styles.css`:
  - Sección 5 (≥ 1024): la retícula de 12 columnas pasó de `.tramite__columna` a `.tramite__recorrido`, que termina con el paso 7. Ahí el marco deja de estar fijo.
  - Papeles: el arreglo de dos filas de dos vale ahora hasta 1023 (antes hasta 767). Cada papel mide el 54 % del ancho.
  - Barra: transparente desde el CSS. Se quitó la clase `barra-viva`.
- `main.js`: el marco fijo se inserta dentro de `.tramite__recorrido`; la barra pasa a sólida apenas corre el script si la página no está arriba.

**Decisiones que no estaban en el brief**
- Papeles: no se bajó el de la derecha hasta tapar solo la parte de abajo del de la izquierda, como sugería el brief, porque así los cuatro no caben en 320 px. En su lugar, los de la derecha van encima y 12 px más abajo, y los de la izquierda dejan libre con relleno la franja que les tapan: su texto nunca llega hasta ahí. La segunda fila sube 32 px y tapa solo los renglones de la primera.
- A 390, la etiqueta «PDF por WhatsApp» queda en dos líneas, porque el papel de la izquierda tiene menos ancho para el texto.
- El `<noscript>` de la barra: sin él, sin JS la barra quedaría transparente con el texto pasando por debajo.

**Revisión (una pasada, a 390, 800 y 1280)**
- 1280 × 800: bajando toda la sección 5 de 40 en 40 px, el marco nunca toca la franja; quedan 48 px o más entre los dos.
- 390: los papeles miden 293 px; origen y contenido completos en los cuatro (captura revisada). Sin desborde horizontal.
- 800: los papeles miden 230 px, en dos filas de dos, con el contenido en una línea. Sin desborde horizontal. Se midió, pero no se revisó con captura.
- Barra transparente al cargar arriba, en los tres anchos. Sin errores en la consola.
- No se probó recargar a mitad de página, ni la página sin JS, ni en un celular real.

**Pendiente**
- Nada nuevo de este brief. Sigue lo de la sesión 3.

## Brief 02 · Movimiento, mascota y correcciones (12 nov 2026)

**Qué cambió**
- `styles.css`
  - Parte A: barra con `--fondo` al 100 %; papeles de la portada en dos filas de dos por debajo de 768 (60 % del ancho, montados, 277 px de alto a 390); zona de cierre de 70 vh (mínimo 480 px) con el pie arriba a la izquierda.
  - Parte B: capas de fondo y sombra de la barra (se funden con `opacity`), barra que se esconde, entrada de la silueta de la portada (animación CSS de 700 ms), papeles de la sección 3 (`.vuelo`) y fundido de los otros tres celulares en escritorio.
  - Parte C: aparición de la línea de cierre y el botón de la sección 2; celular fijo de la sección 5 (`.visor`, solo ≥ 1024).
  - Parte D: gestos de la mascota (`data-gesto`), su entrada en la hoja y la entrada de la silueta del cierre.
  - Token nuevo `--dur-700` (solo la silueta).
- `main.js`: un solo listener de scroll `passive` con `requestAnimationFrame`. Las medidas se leen al cargar y al cambiar de tamaño y se guardan; cada cuadro solo usa esos números. Bloques: barra, papeles de la sección 3, resaltador, celular fijo, mascota. Las pestañas de la sección 3 siguen igual.
- `index.html`: las dos mascotas pasan de `<img>` a SVG en línea (la de la hoja en calma, la del cierre descansando). Nada más cambia en el HTML: los papeles de la sección 3 y el celular fijo los crea `main.js`.

**Decisiones que no estaban en el brief ni en `CLAUDE.md`**
- **Barra (acordado con Lida):** es transparente solo con la página arriba del todo y se vuelve sólida al bajar más de 8 px, no al salir de la portada. Si no, el título y los papeles se leían por debajo. Sigue sin esconderse mientras se ve la portada.
- **Movimiento reducido (acordado con Lida):** la barra cambia de transparente a sólida sin fundido y nunca se esconde.
- Con movimiento reducido la mascota no saluda al tocarla («nada se mueve»). Es una lectura estricta del criterio; se cambia quitando una condición en `main.js`.
- La silueta de la portada entra con una animación CSS, sin JS, para que no parpadee al cargar. El estado final es el del Brief 01.
- La línea «Todo eso cabe en una lista…» y el botón de la sección 2 aparecen una vez y se quedan (no se vuelven a ocultar al subir). También aparecen si reciben el foco del teclado antes.
- Papeles de la sección 3: salen montados sobre el celular de Inicio (66 % de su ancho, con pocos píxeles por fuera), no a los lados, porque a 390 no hay sitio y a 320 desbordaban la pantalla.
- Celular fijo: mide 390 de ancho y hasta 760 de alto (o el alto de la pantalla menos la barra y 16 px, arriba y abajo). Las capturas van con 16 px de relleno y 12 px entre ellas. El paso 6 muestra el mismo recorte de la mitad de arriba que en celular.
- Valores fuera de la escala de espacios: relleno de 12 en los papeles de la portada en celular (era 16), y los 280 px de abajo del cierre en celular, que reservan el sitio de la silueta y la mascota (vienen del Brief 01).
- Las «z» de la mascota van en (150, 48) y (174, 26) del viewBox; el brief solo da tamaños.
- `.claude/launch.json` (servidor local para revisar) está excluido en `.git/info/exclude` y no entra al repositorio.

**Revisión (una pasada por parte)**
- Parte A, con medidas a 390 y 1280: portada de 924 px (1,09 veces una pantalla de 844), sin desborde horizontal, el pie no se cruza con la mascota.
- Partes B a D, a 390 y 1280, sin errores en la consola. Se comprobó con un temporizador en lugar de `requestAnimationFrame`, porque el panel del navegador estaba oculto: la barra (sólida, se esconde, vuelve, no se esconde con el foco dentro ni sobre la portada), los papeles y el resaltador (avanzan y se deshacen al subir), el celular fijo (`sticky`, pasos de 70 vh, capturas escaladas en los pasos 5 y 7) y los gestos de la mascota.
- **No se pudo comprobar** (dependen de `IntersectionObserver`, que no corre con el panel oculto): el cambio de captura del celular fijo al pasar de un paso a otro, el fundido de los otros tres celulares, la entrada de la mascota de la hoja y la de la silueta del cierre, y la regla de las dos mascotas.
- No se vio ninguna parte en pantalla: las capturas del navegador no funcionaron. Falta la prueba de Lida en Chrome y en Safari de iPhone, y con movimiento reducido y con el JS desactivado.

**Pendiente**
- Sesión 3: envío de los comentarios, que la mascota celebre al responder, analítica de Vercel, vista previa de LinkedIn y publicación.
- Entre 768 y 1023 los papeles de la portada siguen uno debajo del otro (el brief solo pide el cambio por debajo de 768).
- La barra puede verse sólida un instante al cargar, antes de que corra `main.js`.

## Brief 01 · La página completa, sin movimiento (12 nov 2026)

**Qué cambió**
- `index.html` (nuevo): `<head>` del brief, barra fija, portada con los cuatro papeles y la silueta, la hoja con las secciones 2 a 7, y el cierre con la silueta, la mascota y el pie.
- `styles.css` (nuevo): tokens de `CLAUDE.md` en `:root`, tipografía, retícula (cortes en 768 y 1024) y los estilos de todas las secciones. Sin animaciones ni transiciones.
- `main.js` (nuevo): solo las pestañas de la sección 3 (toque, flechas izquierda y derecha, Inicio y Fin). Sin JS se ven las cuatro capturas una debajo de otra.
- Repositorio creado en `main` con el commit `Landing · Punto de partida`.

**Decisiones que no estaban en el brief ni en `CLAUDE.md`**
- Botón secundario, píldoras de la sección 7 y campos del formulario: borde de 1,5 px (en `--tinta` o `--texto-2`). El borde de reposo de 0,5 px al 12 % no se distingue en un control sin relleno.
- Margen lateral de 32 px entre 768 y 1024 (`CLAUDE.md` solo define 16 y 96).
- Papeles de la portada: dos renglones decorativos en `--superficie-suave` bajo la línea de contenido.
- «Cómo entran los documentos»: las cuatro frases van como lista, cada una con su ícono, sin los puntos «·» que las separan en el brief.
- El recuadro «¿Y si la EPS dice que no?» va dentro del paso 6, al final, para no partir la lista ordenada.
- Pasos con dos capturas (5 y 7): una debajo de otra.
- Cierre: el degradado de fondo va reflejado (sube desde abajo) con los mismos valores. La hoja termina recta abajo, porque el brief solo pide radio arriba.
- El `alt` de las capturas dice «la EPS» y no nombra fechas. El de Calendario es el del brief y menciona «noviembre».

**Revisión (una pasada, a 390 y a 1280)**
- Sin desborde horizontal. El título de la portada entra en tres líneas a 390.
- A 1280: portada en dos columnas, cuatro celulares en fila, tarjetas en 3 + 2, QR visible.
- Enlaces internos con destino; externos con `target="_blank" rel="noopener"`. Un solo `<h1>`; todas las imágenes con `alt`. Sin errores en la consola.
- No se midió el contraste con una herramienta: se calculó a mano para las combinaciones de la página.
- No se probó en un celular real ni con lector de pantalla.

**Pendiente**
- Sesión 2: la barra al bajar, la silueta que se acomoda, los papeles que entran al celular, el resaltador que avanza, el celular fijo de la sección 5 y los gestos de la mascota.
- Sesión 3: envío de los comentarios (hay un `<!-- Sesión 3: envío -->` junto al botón «Enviar»; las píldoras tampoco envían nada), analítica de Vercel, vista previa de LinkedIn y publicación.
- `img/capturas/p7_agendada.png`, `s3_tu_cuenta.png`, `s3_inicio_despues.png` y `s4_losartan.png` no se usan.
