# Handoff · Landing de Taremi

Una entrada por brief, la más reciente arriba: qué cambió, en qué archivos, qué se quitó y qué quedó pendiente.

## Ajuste de Lida · nota de privacidad bajo el comentario (7 dic 2026)

Pedido en el chat, sin brief. Antes, el 7 dic, se unieron las 9 subidas del 30 nov hechas desde la web de GitHub (código igual al commit «cambios de Lida del 30 nov»; solo sumaron `vista-previa.png` en la raíz) y se hizo push a `main`.

- `index.html`: la nota «Solo lo lee Lida. No escribas datos de salud.» sale del pie del formulario y pasa debajo de «Tu comentario», dentro del pliegue (`#comentario-nota`, `.entrada__nota`). El `textarea` la anuncia con `aria-describedby`. Texto igual.
- `styles.css`: se quita `.form__priv`. «Enviar respuestas» queda solo en el pie, a todo el ancho, en todas las alturas. Se quita la fila nota + botón del corte `max-height: 800px`; ahí solo queda el `margin-top: 16` del pie.
- Medida a 1366 × 650: la tarjeta sigue en 626 (el pie mide 68, igual que antes), así que siguen faltando 52 px a 650 y sobrando 28 a 730.
- Pendiente: lo mismo que el Brief 07. No se hizo push de este ajuste.

## Brief 07 · Pantallas bajas de computador (6 dic 2026)

Antes de empezar se hizo un commit con los cambios pendientes de Lida (`index.html` con `og:image` → `vista-previa.jpg` de 2400 × 1254, `CLAUDE.md` v6.4, el brief y las dos vistas previas). `Claude outputs/` quedó sin commit.

**Corte de alto:** `@media (min-width: 1024px) and (max-height: 800px)`. Solo lo usa la parte 3; a 1440 × 900 no entra.

**Qué cambió, por parte** (medidas en el navegador del panel, con script; «bajo la barra» = alto − 76)
- **Parte 1 · Sección 2** (`styles.css`): en computador, `.problema__pap` va `position: sticky`, `top: calc(var(--alto-barra) + var(--e-24))` (100 px) y `align-self: start`, en todas las alturas. Mide 381, así que cabe a 650 (100 → 481) y no se tocó su espacio de arriba. `ORDENA` (64), `CIERRA` (128) y `LINEA_COMPUTADOR` (.6) no cambian. Los pasos dependen solo de la posición, así que el orden es el mismo bajando y subiendo.
  - Borde de arriba de las piezas al entrar la burbuja: 1440 × 730, antes 89 → ahora 115; 1366 × 650, antes 33 (bajo la barra) → ahora 82; 1440 × 900, 183 → 100 (fija).
  - Ojo, a 1366 × 650: la columna se suelta 24 px de scroll antes de que entre la burbuja, así que las filas quedan 6 px por debajo de la barra. Cumple, pero justo. Si hace falta más aire, bajar `CIERRA` a 96 adelanta la burbuja.
- **Parte 2 · Sección 3** (`styles.css`, desde 1024): `.tarjeta` sin `min-height`, `.tarjeta__fr` con relleno `--s-32` y `.fr` en el flujo (`position: static`, centrado con `margin: 0 auto`, máx. 358). En el lienzo ningún fragmento está recortado a propósito y ninguno queda recortado.
  - Filas: antes 600 y 600 → ahora 542 (498 y 542 de contenido; diferencia 44) y 502 (502 y 501). Vacío bajo el fragmento: antes 134 · 90 · 130 · 131 → ahora 76 (la que iguala a su pareja) · 32 · 32 · 33. Igual en las tres ventanas. A 1440 × 730 la fila más alta (542) cabe en los 654 bajo la barra.
- **Parte 3 · Sección 5** (`styles.css`, `index.html`), solo en alturas bajas:
  - Los tres pasos del brief: relleno de la tarjeta `--e-24`, `.pregunta` con margen `--e-16` y `.form__pie` con margen `--e-16`. Ahorran 40 px, que no bastaban (a 1440 × 730 faltaban 36).
  - Por decisión de Lida, el pie va en una fila: la nota a la izquierda y «Enviar respuestas» a la derecha (ancho automático), alineados abajo, con 16 de separación. `#envio-aviso` va debajo, a todo el ancho (probado con un envío fallido falso).
  - `.prueba__izq` baja su relleno de abajo de 32 a 24, igual que la tarjeta, para que «O ábrelo aquí» siga alineado con «Enviar respuestas».
  - QR: el mínimo pasa a 160 (`.qr__img` y el `clamp` del `img`).
  - **Texto nuevo de la nota** (`.form__priv`, en todas las pantallas, pedido de Lida): «Solo lo lee Lida. No escribas datos de salud.» Ocupa 2 líneas en la fila (48 px), y la fila mide lo mismo que el botón (52).
  - Tarjeta del formulario: antes 730 en todas. Ahora: 1440 × 730, **626, sobran 28** (se ven los dos botones, con el pliegue cerrado); 1366 × 650, **626, faltan 52**; 1440 × 900, 706 (solo cambia por la nota más corta, que también afecta a esta altura).
  - Después de enviar: el formulario se oculta, así que la fila no participa. El resumen y el botón «Probar el prototipo» se ven bien (envío falso, no se mandó nada a la hoja).

**Revisión (parte 4)**
- 1440 × 730, 1366 × 650, 1440 × 900 y 390 × 844: sin desborde horizontal y sin errores en la consola. En celular no cambia nada: el carrusel sigue con tarjetas de 600, `.problema__pap` sigue estático y el pie en bloque.
- **Sección 4 (no se corrigió):** `.tramite__lista`, fija a `top: 96`, va de 96 a 660 (564 de alto). A 1366 × 650 se cortan **10 px** abajo; a 730, cabe.
- **Portada (no se corrigió):** la caja del chat (`.portada__chat`) va de 266 a 696. A 1366 × 650 pasa **46 px** del borde de abajo; a 730, cabe. El botón «Probar el prototipo» (542–594) y la nota «No se descarga» (hasta 634) se ven en las dos. No se pudo comprobar si el contenido del chat llega hasta el fondo de la caja mientras anima: el panel estaba oculto y la animación no corría.
- No se probó: Brave real a 1420 × 730, el recorrido con teclado ni el regreso real desde el prototipo.

**Pendiente**
- A 1366 × 650 faltan 52 px para ver la tarjeta del formulario completa. Lida decide (ver el brief).
- Sección 4 y portada a 650 (arriba), para su propio brief.
- Publicar en Vercel, en su propio brief.

## Brief 06 · Correcciones de la revisión (30 nov 2026)

**Qué cambió, por parte**
- **Parte 1 · Enlaces y fechas** (`index.html`): `og:url` y `og:image` pasan a `conocetaremi.vercel.app`. Se agregó el favicon (`taremi-mascota.svg`) y el logo de la barra lleva `width="125"`. Las fechas pasan a diciembre: «desde 22/12», «Fecha: 06/11/2026», «5 días después» y «Jueves · 7:00 a. m.». El Calendario va del lunes vacío (sin número, sin clase y con `aria-hidden`) al 20: hoy es el 6 y la cita el 7. El grep de `nov`, `/11/`, `/10/` y `noviembre` solo encontró `novalidate` y «renovarla».
- **Parte 2 · Textos** (`index.html`, `main.js`, `styles.css`): están todos los textos del brief, tal cual. La frase de calma cambió en los dos sitios: `#habla-frase` y `FRASES.calma`. Las de hola y celebra no repiten la instrucción, así que no se tocaron. Las ayudas de las dos preguntas (`.pregunta__ayuda`) y la nota del correo (`.entrada__nota`, `#correo-nota`) van en Figtree 16/24 y `--texto-2`. El `aria-describedby` está en cada `fieldset` y en el correo.
  - El «+»/«✓» de las píldoras es un `<span class="pildora__i" aria-hidden="true">` cuyo signo lo pone el CSS según `aria-pressed`. Así, cuando «Por ahora, para nadie» desmarca a las otras, su ícono vuelve a «+» sin código nuevo. Los `value` no cambian.
- **Parte 3 · Accesibilidad y comportamiento** (`index.html`, `main.js`, `styles.css`)
  - Foco: `--foco` nuevo y `--foco-dentro`. Las pestañas y el carril usan `--foco-dentro`, y las dos reglas de `.pildora:focus-visible` van después de las de la píldora.
  - Portada: `#portada-chat` arranca con `aria-live="off"` y pasa a `"polite"` al tocar un punto. Los puntos subieron a `.portada__cab`, en la línea de «Por hacer · 1 de 3», y los inactivos van al 50 %.
  - Carrusel: el `aria-label` suma «Usa las flechas para recorrerlas.» solo cuando el carril se puede deslizar.
  - Vuelta del prototipo: si la tarjeta no está a la vista, `alVolver()` pone `.volvio` en la barra, que cambia el botón por `#barra-volver`. Al tocarlo, la página baja con `scrollIntoView` y el foco va a `#habla`. El ancla no se deja correr sola porque se llevaba el foco. `.volvio` se quita cuando un `IntersectionObserver` ve la tarjeta o cuando se envía el formulario. No tiene transición.
  - Después de enviar: hay un bloque `#despues` debajo de «Esto le pasé». Muestra «Probar el prototipo» a todo el ancho (en computador, ancho automático) o «Ver el LinkedIn de Lida», según `tocoPrototipo`. Esa variable se pone en `true` en el mismo clic que guarda la marca.
  - «Revisar documentos», «Ahora no», «Ver qué se envió» y «No me sirve ninguna» pasaron a `<span data-boton>`. Se quitó `button.msj__btn--borde.toca`; `button.msj__link` se queda porque «Esperar dos días más» sigue siendo botón.
  - La tarjeta del formulario tiene un `h3.oculto` («Cuéntame qué te pareció»). Se borraron `.seccion` y `.pildora.marcada`.
- **Parte 4:** revisión y esta entrada.
- **Cambio de Lida después de la parte 4** (commit aparte; `index.html`, `styles.css`). La frase bajo «Ahora hazlo tú.» vuelve a «Entras como Sonia, con su familia ya cargada. Toca una fila de Inicio y llévala hasta el final.». La instrucción para entrar pasa a donde se usa:
  - Computador: debajo de «Escanéalo con tu celular», en la tarjeta del QR, va `.qr__nota` (Figtree 16/24, `--texto-2`, centrada, 4 de separación): «Entra con «Iniciar sesión» y el código 123456.».
  - Celular: la nota bajo el botón queda «Entra con «Iniciar sesión» y el código 123456. Cuando termines, vuelve con «atrás»: aquí te espero.».
  - El alto máximo de `.qr` suma la nota con `--nota-alto`: 24 px, o 48 px cuando la caja mide menos de 373 px (`@container`), porque ahí la línea se parte. Así el QR sigue en 266 a 1024 y en 320 a 1440. Ese corte depende de Figtree: si la fuente no carga, la línea puede partirse en otro ancho y el QR achicarse unos píxeles.

- **Segundo cambio de Lida** (commit aparte; `styles.css`): el «+» hacía crecer la tarjeta del formulario, y en computador «O ábrelo aquí» quedaba debajo del borde de la pantalla. Ese botón va al fondo de la columna para alinearse con «Enviar respuestas», así que achicar el QR no lo subía. Se achicó el «+»: separación de 4 con el texto y el símbolo en 14 px (solo el símbolo, no la píldora), en una caja de 14 px de ancho.
  - Resultado medido: a 1440 y a 1600, «¿Para quién…?» vuelve a una fila y «¿Qué se te complica?» pasa de 5 a 4 filas, las mismas que sin el ícono. La tarjeta queda 88 px más baja, el botón sube lo mismo y el QR pasa de 320 a 308. A 390, las filas son las mismas con y sin ícono. Al marcar, el texto no se mueve.
  - Si en pantallas bajas el botón sigue sin verse, queda la opción de ponerlo justo debajo del QR, sin alinearlo con «Enviar respuestas». Eso cambia una decisión del Brief 05 y lo decide Lida.

**Valores que no estaban en el brief**
- El «+»/«✓» va en 14 px (el tamaño de la etiqueta en computador; no está en la escala de cuerpo), con 4 de separación y una caja de 14 px para que el texto no salte al cambiar.
- La nota del correo lleva 4 de separación arriba, como las ayudas.
- Puntos de la portada: margen `-11px -18px -11px 0` para que la línea siga midiendo 22 px y el punto visible del último quede al borde. El último lleva `justify-items: end` y 18 px de relleno, así queda al borde tanto marcado (28 px) como sin marcar (8 px).
- Separación de 24 sobre el bloque `#despues`. El enlace al LinkedIn usa el estilo del botón del pliegue (teal, 700, subrayado, 44 de alto).
- Los `span` de la sección 4 llevan `line-height: 20px`, y los de enlace, relleno `0 8px`, para verse igual que los botones que reemplazan.

**Foco revisado (todo lo enfocable con `box-shadow` propio):** `.boton--borde` («O ábrelo aquí»), `.portada__ver` («Ver cómo funciona» en computador), `.llevar__i` («Qué llevar») y las píldoras repiten su borde antes del foco. Las pestañas de la rama y el carril usan `--foco-dentro`. Los campos (`.entrada input` y `textarea`) usan borde, no sombra, así que el foco general se ve. El botón del pliegue, los puntos, los botones sólidos, el enlace de la barra y el del LinkedIn no tienen sombra propia.

**Revisión (en local, en el navegador del panel)**
- A 390 × 844 y a 1440 × 900: sin desborde horizontal y sin errores en la consola. La línea de los puntos mide 22 px y el último punto queda al borde de la lista en los dos anchos.
- Probado con script: el `aria-live` cambia al elegir un punto; el «+»/«✓» funciona, también con «Por ahora, para nadie»; y el `aria-label` del carril cambia con el ancho. Al volver (también arriba, en computador), la barra muestra «¿Me cuentas qué te pareció?». Ese enlace baja a la tarjeta con el foco en `#habla` y se va al ver la tarjeta. Después de enviar sale el botón o el enlace que corresponde. **El envío se probó con un `fetch` falso: no se mandó nada a la hoja.**
- No se probó: el recorrido real con Tab ni con lector de pantalla, el regreso desde otra pestaña real del prototipo, ni el modo de movimiento reducido.

**Pendiente**
- `img/marca/vista-previa.png` (1200 × 627): la hace Lida en el lienzo. `og:image` ya apunta a ella (Brief 07).
- Fuera de este brief: publicar (Brief 07), y el prototipo tiene que subir con sus Briefs 11 y 11b, porque taremi.vercel.app sigue en noviembre. También quedan la pasada de animaciones, la lista de pasos clicable de la sección 4 en computador, una sección 4 más corta en celular y la validación del envío en Apps Script.

## Brief 05 · Construir la página nueva, parte 2: secciones 4 y 5 (30 nov 2026)

**Qué cambió, por parte**
- **Parte 1 · Sección 4** (`index.html`, `styles.css`, `main.js`): hay un solo hilo (`ol.tramite__pasos`) para los dos anchos. En celular es la línea de tiempo: cada paso lleva su número, su título (`h3`), su frase y sus mensajes sobre el fondo. En computador el mismo hilo va en la columna derecha, continuo. Los títulos quedan ocultos a la vista pero los lee el lector de pantalla, y la lista fija de la izquierda (`sticky`) es solo visual (`aria-hidden`). Así no hay hilo duplicado ni dos juegos de pestañas.
  - El paso actual se calcula por scroll: es el último cuya parte cruzó la mitad de la pantalla. Lleva `aria-current="step"` y vuelve atrás al subir. El tramo oscuro de la línea crece con `transform` y el halo aparece con `opacity`.
  - Rama del «no»: `tablist` con flechas, Inicio y Fin, foco itinerante y `aria-selected`. Arranca en «La aprueba».
  - Íconos y mascota que celebra quedan como `<symbol>` en los `defs` del final.
  - Vigía de mascotas: un `IntersectionObserver` sobre todas las `[data-mascota]` (las dos de la sección 4 y la de la burbuja de la sección 5). Si varias están a la vista, solo se ve la de más abajo. Las de la sección 4 saltan dos veces la primera vez que se ven.
- **Parte 2 · Sección 5:** en celular el orden es título → botón a todo el ancho → «vuelve con atrás» → tarjeta. En computador, dos columnas: QR en su caja con «Escanéalo con tu celular» debajo, «O ábrelo aquí» y la tarjeta.
  - Las píldoras son el componente `.pildora` del Brief 04 (botones con `aria-pressed`, `name` y `value`).
  - El comentario y el correo van plegados en celular y abiertos en computador.
  - El envío, la trampa, la validación, los avisos y las exclusiones se copiaron tal cual de `docs/version-anterior/main.js`. Solo cambia el texto del botón («Enviar respuestas»): el envío lee el valor de las píldoras desde `aria-pressed` en vez de casillas.
  - La burbuja mantiene el mismo `<svg>` (para que el vigía la siga) y cambia su dibujo. Al volver usa `visibilitychange` y `pageshow`: si existe la marca, la gasta (la borra de `sessionStorage`), saluda y abre el comentario. Pasa una vez por carga y nunca después de enviar.
  - Después de enviar, «Esto le pasé» usa el mismo componente `.campos` de la sección 4.
- **Parte 3:** revisión y esta entrada.

**Envío de prueba:** se hizo **un** envío real desde la página en local («Para mí» y el comentario «Prueba del Brief 05, borrar»). La hoja respondió `{"ok":true}` y salió «Esto le pasé» sin el correo. **Lida: borra esa fila de la hoja.**

**Valores del lienzo pasados a la retícula y a los tokens**
- Sección 4: rellenos de 48/64 en celular y 96/128 en computador, como las secciones 2 y 3. Separación de 32 entre la frase y el hilo en celular (en el lienzo, 40). Separación de 48 entre pasos de la línea de tiempo (en el lienzo, 40).
- Mascotas de la sección 4: miden 56 (en el lienzo, 40), como pide `CLAUDE.md`. Por eso el hilo de computador tiene `padding-left` de 72 (en el lienzo, 56) y ancho máximo de 476 (en el lienzo, 460). La mascota va en `left: -72px; top: -8px` (en el lienzo, −52 y −6).
- Mascotas de la sección 4: se usó el dibujo «celebra» de `S5-D-gestos` (ojos y boca un poco distintos a los de `S4-D`), para que el gesto sea uno solo en toda la página.
- La lista fija va a `top: 96px`, como en el lienzo.
- Sección 5: la columna izquierda medía 439 px fijos. Ahora es `5fr` contra `7fr`, con separación de 64. El QR mide 320 con `max-width: 100%`: a 1280 mide 320, pero **a 1024 se achica a 266** para no desbordar. Caja del QR con relleno de 24 (en el lienzo, 20 20 24). Margen de 32 sobre el QR (en el lienzo, 40). Rellenos de la sección: 64/48 en celular y 96/64 en computador, como en el lienzo.
- «Esto le pasé» en computador: dos columnas `2fr` y `3fr` (en el lienzo, 200 px fijos). Usa los tamaños de `.campos` de la sección 4 (valor 15/20; en el lienzo, 16/24).
- Fragmentos de la sección 4 (separaciones de 10, 6 y 2, radio 12, letras de 13 y 15): se dejaron como en el lienzo, igual que en el Brief 04, porque son copias de los componentes de la app.

**Decisiones que no estaban en el brief ni en `CLAUDE.md`**
- Los paneles de la rama del «no» **no** van con `aria-hidden`: si las pestañas son de verdad, su contenido tiene que poder leerse. Los «botones» dibujados siguen siendo `span` y van ocultos; el estado aprobado también.
- Con movimiento reducido, la sección 4 sigue cambiando de paso con el scroll, pero sin transición (es lo que pide el brief), y las mascotas no saltan. La sección 5 cambia la frase y el dibujo, sin saludo ni saltos.
- Si al enviar el correo no es válido y el pliegue está cerrado, se abre para mostrar el aviso.

**Revisión (en local, con Chrome)**
- A 390, 768, 1024 y 1280: sin desborde horizontal, sin errores en la consola y las cinco secciones seguidas, sin huecos entre ellas.
- Sección 4: la lista (computador) y la línea (celular) avanzan al bajar y vuelven al subir. Las pestañas funcionan con clic, flechas, Inicio y Fin. Al cambiar de pestaña, la mascota de la aprobación se va con su panel.
- Sección 5: las píldoras con exclusión, la ayuda de «Otra cosa» y los avisos «Marca una opción o escríbeme algo.» y «Revisa tu correo…» funcionan. Mientras envía, el botón dice «Enviando…» con `aria-disabled`. El aviso «No pude guardarlo…» no se forzó: su código es el mismo de la versión anterior.
- Regreso del prototipo: se tocó «Probar el prototipo» de verdad y se abrió la pestaña del prototipo. **En Chrome manejado por la extensión, la landing nunca pasó a «oculta»**, así que `visibilitychange` no se pudo probar ahí. Se probaron los otros dos caminos reales:
  - En celular, recargando: la burbuja pasa a «¿Ya volviste?», saluda y abre el comentario.
  - En computador, saliendo al prototipo en la misma pestaña y volviendo con «atrás»: la burbuja pasa a «¿Ya volviste?» y saluda.
  - **Falta probar a mano** el caso de otra pestaña en un celular real.
- Movimiento reducido: se probó forzándolo en una copia de la página, a 390 y 1280: transiciones en 0 s, mascotas sin `salta` ni `saluda`, y «Listo, se lo pasé a Lida…» sin saltos. En esa copia la respuesta `ok: true` fue simulada; no salió nada a la hoja.
- No se probó con lector de pantalla ni con movimiento reducido activado en el sistema.

**Pendiente**
- **Borrar la fila de prueba** de la hoja (Lida).
- «Ya se la hicieron» llega sin la pregunta que la antecede en la app. Se usó lo que trae el lienzo.
- A 768, la sección 4 y la tarjeta del formulario usan la maqueta de celular a todo el ancho: los mensajes llegan a ~690 px. Conviene mirarlo en el Brief 06 (en la sección 2 se limitó a 374).
- ~~A 1024 el QR mide 266 px en vez de 320.~~ Resuelto: el QR ahora mide 240 (ver los cambios de Lida, abajo).
- La pasada de animaciones (Brief 06) y la vista previa y la publicación (Brief 07).

**Cambios de Lida después del cierre (fuera del brief; commit aparte)**
- **«Qué llevar» interactiva (sección 4, paso 4),** como el componente del prototipo:
  - Cada fila es un `<button>` con `aria-pressed`. Un toque la marca (casilla en `--verde` con chulo blanco) y otro la desmarca.
  - La barra se llena en `--turquesa` según las filas marcadas y pasa a `--verde` con todas. Se anima con `transform: scaleX` desde la izquierda, a partir de la variable `--lleno`, en 300 ms.
  - Con todas marcadas, el título pasa de «Qué llevar» a «Todo listo». El título va con `aria-live="polite"`, para que se anuncie el cambio.
  - No se guarda nada: al recargar, la lista vuelve vacía. Con movimiento reducido no hay transición ni escala al presionar.
- Es la única excepción a «los fragmentos van con `aria-hidden`»: en el paso 4, `aria-hidden` ya no va en el contenedor del hilo sino en cada uno de los otros mensajes. Las filas van en tres `role="group"`, nombrados por «En tu celular», «Llévalo en físico» y «Preparación». La barra sigue oculta para el lector de pantalla.
- Estado presionado: como un botón claro (`--acento-suave` y escala .97), y fondo al pasar el cursor solo con mouse.
- Revisión en local, a 1280: el foco llega a las filas con Tab, el anillo se ve y los estados cambian bien (25 % en turquesa, 100 % en verde con «Todo listo», y de vuelta al desmarcar). Sin errores en la consola. No se probó con lector de pantalla.
- Archivos: `index.html`, `styles.css` y `main.js`.
- **Botones del hilo de la sección 4, como en la app** (commit aparte):
  - Pasaron de `span` a `<button tabindex="-1">` con `data-boton`. Son solo para dedo y mouse: siguen dentro de `aria-hidden` (o con su propio `aria-hidden` en los paneles de la rama) y no toman el foco al tocarlos. «Ver la autorización» no estaba en la lista y sigue siendo un dibujo.
  - **Camino principal** (`data-boton="baja"`: «Confirmar y enviar», «Buscar fechas» y «Confirmar fecha»): se encoge con la onda de la portada (`.toca`). A los 250 ms la página baja con scroll suave hasta el mensaje siguiente y lo deja al 40 % del alto de la pantalla, así que cruza la mitad.
  - **Bloqueo:** se calcula en la misma función de scroll que ilumina los pasos. Un mensaje con botones se bloquea (sus botones llevan `.usado`, el estilo de la portada) cuando el siguiente mensaje visible cruza la mitad de la pantalla, y se desbloquea al subir. Cuenta como mensaje cualquier burbuja del hilo, incluidas las de la persona. Las pestañas ocultas no cuentan.
  - **Secundarios** («Revisar documentos», «Ahora no», «Ver qué se envió», «No me sirve ninguna»): no hacen nada y se bloquean con su mensaje.
  - **Ramas del «no»** (`data-boton="rama"`): se encogen y quedan bloqueadas para el resto de la visita, aunque se suba. No bajan.
  - Con movimiento reducido no hay onda ni escala, y el salto va sin animación.
  - La onda de «Esperar dos días más» y de los botones con borde es oscura, como la de las filas de la portada. Los enlaces-botón tienen relleno lateral de 8 y radio 8, para recortar la onda.
  - Revisión en local, a 1280 y 390: los tres botones principales bajan (entre 166 y 276 px) y bloquean su mensaje con los secundarios. Al subir, el mensaje se desbloquea. «Pedir que reconsideren» queda bloqueado sin bajar, también después de subir. El foco no se mueve, no hay desborde ni errores en la consola. No se probó con movimiento reducido activado.
- **Seis pasos en la sección 4** (commit aparte): «Qué llevar» tiene su propio paso.
  - Paso 4: «Agendamos la cirugía · Te muestro las fechas de tu EPS». Va de «Tu EPS tiene estas fechas» a «Agendé la cirugía de cataratas».
  - Paso 5: «Te recuerdo qué llevar · El día antes, con lo que pide la orden». Empieza en el separador «1 semana después» y abarca «Mañana es la cirugía…» y la lista «Qué llevar».
  - Paso 6: «Cierro el trámite». Empieza en «Al día siguiente».
  - Se cambiaron la lista de computador, la línea de celular y los títulos del lector. La lógica que ilumina los pasos y la de los botones del hilo no cambió: cuentan los pasos que hay.
  - Ahora el paso 4 vuelve a tener `aria-hidden` en todo su hilo, y la excepción por mensaje pasó al paso 5, donde está «Qué llevar».
  - La lista fija de computador mide 564 px de alto con seis pasos y cabe bajo la barra.
- **Sección 5 más compacta en computador** (mismo commit), para que quepa en una pantalla de 800 px de alto:
  - El QR mide 240 (antes 320) y la caja se ajusta a él. Con eso, a 1024 ya no se achica.
  - El comentario y el correo van plegados bajo «Escribirme algo más (opcional)» también en computador, y se quitó la regla que los abría. Al volver del prototipo se abren solos en los dos anchos (la lógica ya era la misma).
  - El comentario tiene `rows="3"`. Es un atributo del HTML, así que **también cambió en celular** (antes, 4). Lida lo confirmó: 3 líneas en los dos anchos.
  - No cambiaron los tamaños de letra ni de las píldoras.
  - Medido a 1280 × 800, con la sección arriba de la pantalla: la etiqueta queda en y = 96, bajo la barra, y la tarjeta termina en y = 796. Con el comentario abierto ya no cabe (termina en 1018).
- Revisión en local, a 390, 1024 y 1280: los pasos 1 → 6 se iluminan en orden, sin desborde ni errores en la consola.
- **QR que llena la columna y botones alineados, en computador** (commit aparte). Esto reemplaza el QR fijo de 240 del punto anterior:
  - Las dos columnas miden lo mismo: se quitó `align-items: start` de la cuadrícula, así que manda el alto de la tarjeta.
  - La columna izquierda es flex: textos arriba, la caja del QR en medio (`flex: 1`, `min-height: 0`) y «O ábrelo aquí» abajo con `margin-top: auto`. La columna lleva el mismo relleno de abajo que la tarjeta (32), y así los dos botones quedan alineados.
  - El QR va en un envoltorio `.qr__img` con `container-type: size` y mide `clamp(240px, min(100cqw, 100cqh), 320px)`: cuadrado, llena la caja, entre 240 y 320.
  - La caja crece solo hasta que el QR llega a su tope. Ese tope es 320, o el ancho útil de la caja si es menor: `.prueba__qr` es contenedor de ancho y la caja tiene `max-height` con `100cqw`. Lo que sobra va entre la caja y el botón.
  - «Escanéalo con tu celular» sigue debajo, dentro de la caja. No cambiaron la tarjeta ni el alto de la sección.
  - Medido con el comentario cerrado y abierto:

    | Ancho | Cerrado | Abierto |
    | --- | --- | --- |
    | 1024 | 266 (lo limita el ancho de la columna) | 266 |
    | 1100 | 260 | 297 |
    | 1280 y 1440 | 306 | 320 |

    En los cuatro anchos, «O ábrelo aquí» y «Enviar respuestas» terminan a la misma altura, no queda espacio vacío dentro de la caja y no hay desborde. A 1280 la sección sigue midiendo 860.
  - Usa consultas de contenedor (Chrome 105+, Safari 16+). En un navegador más viejo el QR no se dimensiona bien.

## Brief 04 · Construir la página nueva, parte 1: base, portada y secciones 2 y 3 (30 nov 2026)

**Qué cambió, por parte**
- **Parte 0:** `docs/version-anterior/` guarda el `index.html`, el `styles.css` y el `main.js` viejos sin cambios. Por decisión de Lida, este commit incluyó también `CLAUDE.md` v6.1, el Brief 04 y `docs/lienzo/`.
- **Parte 1:** `index.html`, `styles.css` y `main.js` se escribieron desde cero. Las etiquetas `og:` y la analítica de Vercel se copiaron tal cual. `styles.css` tiene todos los tokens en `:root`, la tipografía, la retícula, el anillo de foco, el estado presionado (`.boton--solido`, `.boton--borde` y `.pildora`) y la píldora de opción, que se deja lista para el Brief 05. La barra es `fixed` y su fondo sólido es un `::before`, así solo anima la opacidad. En celular, el botón de la barra se muestra con un `IntersectionObserver` sobre `#portada-cta`; mientras está oculto lleva `visibility: hidden`, así tampoco recibe el foco del teclado. El pie tiene la bola del brief y sus enlaces dicen que abren otra pestaña. Se agregaron un enlace «Saltar al contenido» y un `<noscript>` que deja la barra sólida y la sección 2 en su estado final.
- **Parte 2 · Portada:** las tres filas están apiladas en una sola celda y se funden en 0,8 s. `main.js` arma el chat de cada momento con los tiempos de `irA()` del lienzo: 450, 800, 2000, 2350, 2800, 3600 y 6800 ms, y el cambio de momento a los 7400. Losartán es una sola tarjeta que pasa a `.reclamada` a los 2350 ms: cambian el título y la frase, el punto se vuelve verde con chulo y el botón se recoge en 200 ms. La rotación se detiene al elegir un punto o cuando entra el foco en la portada. Si la portada está fuera de la pantalla, tampoco cambia de momento. Con movimiento reducido se ve el momento completo, quieto.
- **Parte 3 · Sección 2:** `data-paso` (de 0 a 5) cambia con el scroll y es reversible. Cada frase se resalta cuando su borde superior pasa la mitad de la pantalla. Las filas se ordenan 64 px después de la tercera frase y el cierre entra a los 128 px. Si ya no se puede bajar más, se completa. Los papeles y las filas comparten una celda de la cuadrícula y se funden entre sí en 300 ms.
- **Parte 4 · Sección 3:** cuatro tarjetas en `<ul>` con fragmentos en HTML marcados `aria-hidden`. En celular, el carrusel usa `scroll-snap`. El carril recibe el foco solo cuando se puede deslizar, y entonces las flechas avanzan una tarjeta. La pista de puntos sigue a la tarjeta visible.

**Valores del lienzo pasados a la retícula y a los tokens**
- Bola de la portada: en el lienzo se mide con `left`. Aquí se pasó a `right`, para que quede pegada al borde derecho en cualquier ancho. En celular: 420 × 409, `right: -180px`, `top: -100px` (sale de `left` 150 a 390 px). En computador: 990 × 963, `right: -370px`, `top: -230px` (sale de `left` 660 a 1280 px). Entre 390 y 1023 queda la posición de celular.
- Rellenos verticales de las secciones: portada 32/64 en celular y 64/96 en computador (en el lienzo eran 40/56 y 64/96), más el alto de la barra (76). Secciones 2 y 3: 48/64 en celular y 96/128 en computador.
- Columnas de la portada: separación de 64 (en el lienzo era 56).
- Tarjetas de la sección 3: relleno de 24 en celular y 32 en computador (en el lienzo, 20 y 40). Separación de 64 sobre la cuadrícula en computador (en el lienzo, 56).
- Duraciones: las entradas de mensajes, la salida del chat, el resaltador y el desvanecido cruzado de la sección 2 van en 300 ms, sin `filter: blur`. En el lienzo duraban entre 0,7 y 1 s y usaban desenfoque, que `CLAUDE.md` no permite. Quedaron como en el lienzo, porque el brief lo pide: la fusión de filas (0,8 s), el toque y la onda (0,5 y 0,7 s), el «pop» del chulo y los puntos de «escribiendo».
- Se dejaron como en el lienzo, fuera de la escala: el pie (relleno 40/32 en celular y 48/40 en computador, porque el brief pide el del lienzo), el margen de 28 sobre los botones de la portada, el de 20 bajo la bajada y entre la lista y el chat, y el `padding-left` de 68 del chat.

**Decisiones que no estaban en el brief ni en `CLAUDE.md`**
- Todos los «Probar el prototipo» abren otra pestaña, con ↗ y el texto oculto. Al tocarlos se guarda `taremi-fue-al-prototipo` en `sessionStorage`, que es la marca que usará la sección 5 (Brief 05).
- Mascota de la portada: 56 px, como dice `CLAUDE.md` (en el lienzo medía 64). Saluda solo la primera vez que aparece en la carga de la página; en los siguientes momentos entra con el mismo dibujo, sin agitar el brazo.
- Mascota del cierre de la sección 2: el dibujo del lienzo, con el brazo arriba y quieto.
- Mascota de la tarjeta 3: 36 px y gesto «atenta», como en el lienzo, porque es parte del fragmento de interfaz.
- Las filas de la portada no son botones: los que eligen el momento son los puntos. Así no hay controles ocultos apilados.
- Los puntos de «escribiendo» van con `aria-hidden`, para que el lector de pantalla no los anuncie en cada momento.
- Títulos de las tarjetas de la sección 3: se usó Título 3 (Figtree 700 20/26 y 24/30). El lienzo usaba Outfit 22/28 y 28/34.
- Fragmentos de interfaz (filas, burbujas, calendario, documentos, papeles): llevan los tamaños de letra del prototipo que trae el lienzo (17/22, 15/20, 14, 13, 12, 11 y 10 px). No se pasaron a la escala de la landing, porque son copias de los componentes de la app.
- El ícono de advertencia de «Esto entendí» usa `#F5B301`, que viene del lienzo y no está en los tokens. Va escrito en el SVG.
- No se copió la «hoja» blanca con radio 32 y sombra que en el lienzo envuelve las secciones 2 y 3: la sombra solo va en lo que flota. Las secciones van sobre `--fondo`.
- Pie: se usó el degradado de la portada invertido, como dice `CLAUDE.md` (en px en celular y en % en computador). El lienzo usa otras paradas (0 / 20 / 46 %) y un brillo radial en la esquina.

**Revisión (una pasada por parte, en local, a 390, 768 y 1280)**
- Sin desborde horizontal ni errores en la consola.
- Botón de la barra en celular: aparece cuando el de la portada pasa bajo la barra y se va al volver arriba. La primera versión fallaba con el scroll suave; se corrigió.
- Portada: los puntos cambian el momento y detienen la rotación. En Losartán no se ve el botón atenuado.
- Sección 2: los pasos 0 → 5 avanzan y retroceden con el scroll.
- Carrusel: la flecha derecha avanza una tarjeta y la pista se actualiza. En computador el carril no recibe foco.
- No se probó con lector de pantalla, ni en un celular real, ni con movimiento reducido activado en el sistema (sí está el CSS y la rama de `main.js`).

**Cambios de Lida después del cierre (fuera del brief; commit aparte)**
- **Sección 2 en celular (< 1024):** el orden es título y frase → monólogo → papeles (que se vuelven filas) → cierre de Taremi. Así los papeles quedan debajo del monólogo y se ven cuando se levantan. El HTML sigue ese orden: `.problema__tx` (solo el monólogo), `.problema__pap` y `.problema__cierre`, que ahora es hermano y tiene su propia área en la cuadrícula. En computador se ve igual que antes: las áreas son `"cab pap" "tx pap" "cierre pap"` con filas `auto auto 1fr`. La copia `docs/lienzo/S2-2-celular.dc.html` tiene el orden viejo; manda este cambio.
- Por ese orden, en `main.js` el cierre (paso 5) entra solo si además ya está en pantalla, a 64 px o más del borde de abajo. En celular va debajo de los papeles y, sin esto, entraría sin verse.
- **Sección 2, arranque del scroll (pedido de Lida, solo en celular):** en celular el desorden se reemplazaba muy rápido. Ahora todo arranca cuando el título de la sección llega arriba, bajo la barra (76 + 16 px). Desde ahí, por px bajados: las frases se resaltan en 0, 110 y 220. Las filas y el cierre ya no van por px fijos: salen cuando el grupo («Por hacer», las filas y el cierre) queda centrado en lo visible bajo la barra. Las filas salen 20 px antes que el cierre, y siempre pasan al menos 60 px después de la tercera frase. Así funciona con cualquier alto de pantalla: a 800 px de alto el grupo queda entre 203 y 656, y a 680 px, entre 146 y 599. Antes eran 360 y 380 px fijos (al principio, 360 y 440); se cambió a pedido de Lida porque las filas quedaban pegadas arriba. Además, el margen sobre los papeles en celular subió de 32 a 64, para bajar el desorden y achicar el espacio en blanco de abajo. En celular, además, las filas se apoyan abajo de su celda (`align-self: end`), pegadas al cierre, para que filas y mensaje se vean juntos. En computador siguen centradas. Esto reemplaza en celular la regla del brief («cuando llega a la mitad de la pantalla»). **En computador:** cada frase se resalta al cruzar el 60 % del alto de la pantalla. Las filas se ordenan 64 px después de la tercera frase y el cierre entra 128 px después. Primero fue la mitad, como pedía el brief, pero Lida lo vio tarde: a 1920 × 1065 las filas se cortaban bajo la barra. Con el 60 %, a 1920 × 1065 la animación empieza cuando el título está a 440 px del borde de arriba, y las filas quedan enteras (351–649). A 1280 × 800 quedan entre 191 y 489. También se probó, y se descartó, el arranque de celular en computador (el título arriba): era aún más tarde. Los valores están en `TRAMOS`, `ORDENA`, `CIERRA` y `LINEA_COMPUTADOR` de `main.js`, para ajustarlos en el Brief 06.
- **Sección 2 entre 390 y 1023 (pedido de Lida):** los papeles se repartían hasta los bordes en anchos intermedios. Ahora el bloque de papeles y filas mide como máximo 374 px (358 de contenido, como a 390) y va centrado (primero iba a la izquierda, con el texto; Lida lo pidió centrado). Desde 1024 no hay límite: el bloque va en su columna.
- **Cierre de la sección 2 (pedido de Lida):** el texto cambió a «Ahora esas preguntas las respondo yo.» (el brief decía «Esas preguntas las respondo yo.»). Por debajo de 1024 el cierre va centrado, como los papeles. En computador sigue a la izquierda, bajo el monólogo.
- **Pie:** el texto dice ahora «Taremi es un proyecto de diseño UX/UI de Lida Alfonso, construido con Claude Code · Bootcamp UX/UI de BIT, 2026.» No lleva enlace a BIT.
- Revisión a 390 y 1280: los pasos 0 → 5 avanzan y retroceden con el scroll, sin desborde y sin errores en la consola.

**Pendiente**
- **Sin comprobar:** Marta tiene «8 documentos» en la tarjeta 2, como en el lienzo. Podría ser 9.
- A 768 la portada usa la maqueta de celular, como pide el lienzo: el botón principal ocupa todo el ancho (736 px). Conviene mirarlo en la revisión.
- En la tarjeta 3, en celular, las píldoras más largas del menú del + quedan recortadas por la izquierda. Es igual en el lienzo.
- Secciones 4 y 5 (Brief 05). La pasada de animaciones, entre ellas el toque con onda y el desvanecido de la sección 2 (Brief 06). La vista previa y la publicación (Brief 07).

## Brief 03b · Píldoras de opción, avisos y un texto del formulario (14 nov 2026)

**Qué cambió**
- `index.html`: se quitó la ✓ de las 10 píldoras. La opción «Filas, llamadas y chats» dice ahora «Perder tiempo en filas y llamadas», en la etiqueta y en el `value`.
- `styles.css`: la píldora sigue el componente «Opción» del Sistema de diseño. Sin marcar: 36 de alto, relleno 0 16, ancho mínimo 64, borde 0,5 en `rgba(2,23,28,.5)`, fondo blanco y Figtree 400. Marcada: fondo `--tinta`, texto blanco 700 y borde transparente. La `label` mide 44 (zona táctil) y centra la píldora de 36. En la lista hay 8 entre columnas y 0 entre filas, así se ven 8 y las zonas no se montan. Se quitaron `.pildora__chulo`, sus reglas y el comentario sobre `--seleccion`.
- `styles.css`: `.mensaje:empty { display: none; }` cambió por `.comentario .mensaje:empty { margin: 0; }`. Va después y con más peso que `.campo .mensaje` y `.comentario__escribe > * + *`. Vacíos, los avisos siguen en la página con alto 0 y sin margen. Con texto, se ven como antes.
- `CLAUDE.md` v5 entra en este commit.

**Decisiones que no estaban en el brief ni en `CLAUDE.md`**
- El margen de la lista de píldoras bajó de 16 a 12, para que la píldora visible quede a 16 de la pregunta (la zona táctil suma 4). Debajo de la última fila quedan 4 de más, que no se compensaron.
- El borde de 50 % (`rgba(2,23,28,.5)`) viene del brief y no está en la tabla de tokens: va escrito en la regla.

**Revisión (una pasada, en local, a 390 y 1280)**
- Píldora de 36 de alto, zona de 44, ninguna zona montada. Al marcarla, nada se mueve en vertical y solo cambia el ancho por la negrilla (267 → 275 px).
- Avisos vacíos: alto 0. Del campo del correo a «Lo que escribas…» hay 16 px, igual que antes del Brief 03. El botón Enviar queda al final de la columna. Con texto: el aviso del correo tiene 8 de margen y el del envío 16, como antes.
- Sin errores en la consola. No se hizo otro envío de prueba.

**Pendiente**
- Las respuestas que llegaron antes de este brief tienen el texto viejo, «Filas, llamadas y chats». Si se agrupan en la hoja, conviene unirlas a mano.

## Brief 03 · Comentarios, analítica y vista previa (14 nov 2026)

**Qué cambió**
- `index.html`: los bloques «Una pregunta, un toque» y «Antes de irte» son ahora un solo `<form id="formulario">` con las dos preguntas en casillas, el campo de texto, el correo, el aviso, la trampa `sitio` y el botón Enviar. Debajo, el mensaje de éxito (`#envio-listo`, oculto hasta que se guarda). En el `<head>`: las etiquetas `og:` y `twitter:card` después de la descripción, y la carga de la analítica de Vercel (solo en `vercel.app`). Las dos mascotas tienen la clase `mascota__brazo-izq` en el brazo izquierdo.
- `styles.css`: dos columnas dentro de la tarjeta desde 1024; píldora marcada en `--seleccion` con ✓; mensajes (`.mensaje`), trampa fuera de la pantalla, gesto «celebra» y los dos saltos (`mascota-salta`, solo sin movimiento reducido).
- `main.js`: bloque nuevo del formulario (exclusión de «Por ahora, para nadie», texto de ayuda con «Otra cosa», validación, envío con corte a los 15 s y estados). En la mascota: gesto `celebra`, `poner()` maneja brazo izquierdo y ojos, la base del saludo se lee de `data-base` (pasa a «calma» al celebrar) y la celebración queda antes de la salida por movimiento reducido. Sin `IntersectionObserver`, celebra de inmediato.

**Filas de prueba en la hoja (para borrar)**
- «PRUEBA · Brief 03 · borrar» (Parte A; Para mí · Otra cosa).
- «PRUEBA · Brief 03 · formulario» (Para mí, Para mi familia · Las autorizaciones, Otra cosa).

**Decisiones que no estaban en el brief ni en `CLAUDE.md`**
- Los tres mensajes («nada marcado», correo y falla) van en `--rojo`; el brief solo pide el color para la falla.
- El botón está en el HTML como `type="button"` y `main.js` lo vuelve `submit`: así, sin JS, no recarga la página ni pone el correo en la dirección.
- Con el correo mal escrito, el foco pasa al campo del correo.
- Un correo escrito sin nada más cuenta como «algo escrito» y se envía (el script también lo guarda).
- Durante los 2 s de la celebración, la mascota no responde al toque.
- El mensaje de éxito va en Título 3 dentro de una tarjeta igual a la del formulario.
- La ✓ aparece al marcar, así que la píldora se ensancha un poco y las de su fila se corren.

**Revisión (una pasada, en local)**
- Parte A: `{"ok":true}` leído desde la página. Envío real desde el formulario: se guardó y salió «Listo, lo guardé…» con el foco en el mensaje.
- Exclusión de «Por ahora, para nadie» en los dos sentidos; envío vacío y correo mal escrito muestran su mensaje y no mandan nada.
- Falla: se probó haciendo fallar `fetch` desde la consola, no con el modo sin conexión del navegador. Sale el mensaje, el botón vuelve a «Enviar» y no se borra nada.
- Mascota: celebra al entrar en pantalla después de guardar, a los 2 s queda en «calma» y al tocarla saluda y vuelve a «calma». Se comprobó por el estado del SVG, con un guardado simulado (sin fila nueva).
- Sin desborde a 375 ni a 1280; sin errores en la consola; la analítica no carga en local.
- **No se comprobó a la vista:** los dos saltos, el movimiento reducido, el recorrido con teclado y el lector de pantalla. No se probó el corte de los 15 s.

**Pendiente**
- `img/marca/vista-previa.png` (1200 × 627) no está en la carpeta: la diseña Lida. Las etiquetas `og:image` ya apuntan a ella.
- Publicación en Vercel y GitHub: va en su propio brief.
- `CLAUDE.md` dice que en `img/marca/` hay tres archivos: cuando llegue la vista previa serán cuatro.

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
