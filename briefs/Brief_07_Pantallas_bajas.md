Versión 1 · 6 dic 2026, 11:30 p. m.

# Brief 07 · Pantallas bajas de computador

**Objetivo:** que la landing se vea completa en portátiles con poca altura. Lida la revisó en un portátil de 2880 × 1800 con la escala de Windows al 200 % y la barra de marcadores de Brave: a la página le quedan unos **1420 × 730 px**. En su pantalla todo se ve bien; en esa se rompen tres cosas. Las tres son de computador (desde 1024 px). En celular no se toca nada.

**Antes de empezar, lee:** `CLAUDE.md` v6.4 (cambió: la regla nueva «Alto de la pantalla», debajo de «Retícula») y la entrada del Brief 06 en `docs/Handoff_Landing.md`, sobre todo el «Segundo cambio de Lida». Este brief no usa referencias nuevas; para la parte 2, mira cómo va la sección 3 en `docs/lienzo/S3-B2.dc.html`.

**Cómo se trabaja este brief:**
- Verifica que la primera línea de este archivo diga «Versión 1 · 6 dic 2026, 11:30 p. m.» y que la de `CLAUDE.md` diga «Versión 6.4». Si no, dilo y no sigas.
- **Antes de tocar nada:** `git status`. `index.html` tiene cambios de Lida del 30 nov en la noche que no tienen commit. Si los hay, haz un commit solo con ellos: `Landing · cambios de Lida del 30 nov (antes del Brief 07)`. No los revises ni los cambies.
- **Primero mide.** En el navegador del panel (`.claude/launch.json`), a **1440 × 730** y a **1366 × 650**, toma las medidas que pide cada parte y escríbelas en el plan. Las cifras de este brief salen de una captura y son aproximadas: mandan las tuyas.
- Luego responde con un plan de 10 líneas o menos para todo el brief y espera el OK de Lida. Al terminar cada parte, haz commit y sigue sin esperar.
- **Las pantallas altas no cambian.** A 1440 × 900 y más, la página tiene que verse igual que hoy, salvo la parte 2. Todo lo que dependa del alto va dentro de `@media (min-width: 1024px) and (max-height: …)`. El corte de alto lo eliges tú según lo que midas, y lo anotas en el Handoff.

**No se toca:** el celular (por debajo de 1024), los textos, la conexión a la hoja de Google, los `value` de las píldoras, la lógica de envío ni el orden de las secciones.

---

## Parte 1 · Sección 2: las filas no se pueden cortar

**Qué pasa:** a 1420 × 730, cuando aparece la burbuja «Ahora esas preguntas las respondo yo.», la primera fila de «Por hacer» (Perfil lipídico) ya quedó debajo de la barra. La columna de la derecha (`.problema__pap`) va centrada en el alto de toda la sección (`align-self: center`), y los pasos 4 y 5 dependen de dónde está la tercera frase del monólogo (`pasoComputador()`, línea al 60 % del alto). En una ventana baja, cuando la frase llega a esa línea, la columna de la derecha ya subió de más.

**Qué se hace:** en computador, la columna de la derecha **se queda fija mientras se lee el monólogo**, como la lista de pasos de la sección 4 (`.tramite__lista`):
- `.problema__pap` pasa a `position: sticky`, con `top` igual al alto de la barra más un respiro (usa `var(--alto-barra)` y un espacio de la escala; anota cuál), y `align-self: start` en vez de `center`.
- Esto vale para todas las alturas de computador, no solo las bajas: es el comportamiento correcto también en pantallas altas, donde casi no cambia nada porque la sección cabe.
- **Comprueba** que `.problema__pap` (los papeles y las filas, lo que mida más) quepa en el alto visible bajo la barra a 1366 × 650. Si no cabe, achica en alturas bajas el espacio de arriba de `.problema__pap`; no escales los papeles ni las filas.
- **Comprueba** que los disparadores sigan funcionando con la columna fija: las tres frases se resaltan, los papeles se ordenan en filas y entra el cierre, en ese orden, bajando y subiendo. Si hace falta, ajusta `ORDENA`, `CIERRA` o `LINEA_COMPUTADOR` y anota los valores nuevos. El cierre debe entrar mientras las tres filas se ven completas.
- Movimiento reducido: no cambia (todo en su estado final).

**Criterio de aceptación:** a 1440 × 730 y a 1366 × 650, desde que se resalta la primera frase hasta que entra la burbuja, ninguna fila ni ningún papel queda debajo de la barra ni fuera de la pantalla.

---

## Parte 2 · Sección 3: tarjetas ajustadas a su contenido

**Qué pasa:** las cuatro tarjetas de «Qué hago contigo» miden como mínimo 600 px (`.tarjeta { min-height: 600px }`) y el fragmento va con `position: absolute` (`.fr`), así que la tarjeta no puede medir según lo que lleva. Queda mucho espacio vacío abajo; en la tarjeta del Calendario se ven unos 130 px sin nada. Esto pasa en todas las pantallas de computador, no solo en las bajas.

**Qué se hace (solo desde 1024):**
- La tarjeta mide lo que mide su contenido: el texto, el fragmento y un relleno de abajo de `var(--s-32)`, igual al de arriba y a los lados. Sin `min-height` fijo.
- El fragmento pasa a ocupar su lugar en el flujo (sin `position: absolute`), centrado como hoy.
- Las dos tarjetas de cada fila siguen midiendo lo mismo (manda la más alta), como hoy en la cuadrícula. Si en una fila la diferencia entre las dos queda en más de 64 px, dilo en el plan con las medidas; no la corrijas por tu cuenta.
- **Antes de cambiarlo, mira el lienzo** (`docs/lienzo/S3-B2.dc.html`): si algún fragmento está recortado a propósito por el borde de abajo de su tarjeta (la regla de `CLAUDE.md`: «Se recortan por el borde de su tarjeta»), ese se queda recortado, con un alto máximo, y lo dices en el plan.
- El celular (el carrusel) no cambia.

**Criterio de aceptación:** a 1440 × 900, ninguna tarjeta tiene más de 32 px de relleno debajo de su fragmento, salvo la más baja de cada fila, que iguala a su pareja. A 1440 × 730, una fila de tarjetas cabe completa en el alto visible bajo la barra. Si no cabe, dilo en el Handoff con la medida.

---

## Parte 3 · Sección 5: los botones tienen que verse

**Qué pasa:** a 1420 × 730, con la tarjeta del formulario arriba de la pantalla (justo debajo de la barra, que es donde la deja el enlace «¿Me cuentas qué te pareció?»), «Enviar respuestas» queda fuera de la pantalla. «O ábrelo aquí» va al fondo de la columna izquierda para alinearse con «Enviar respuestas» (decisión de Lida del Brief 05), así que también queda afuera. La tarjeta mide más o menos 700 px y a esa ventana le quedan unos 650 bajo la barra.

**Qué se hace (solo en alturas bajas de computador):**
1. **Compactar la tarjeta del formulario** hasta que quepa entera bajo la barra a 1440 × 730, con el pliegue cerrado. Solo con medidas de la escala y en este orden; te detienes en cuanto cabe:
   - el relleno de la tarjeta, de `--s-32` a `--e-24`;
   - el espacio sobre cada pregunta (`.pregunta`), de `--e-24` a `--e-16`;
   - el espacio sobre `.form__pie`, de `--e-24` a `--e-16`.
   No se tocan los tamaños de letra, el alto de las píldoras (44 al toque), el botón ni la mascota (56 px al lado de la burbuja, regla de `CLAUDE.md`).
2. **El QR se achica con el alto:** hoy `.qr__img` tiene `min-height: 240px` y el QR no baja de 240. En alturas bajas, el mínimo pasa a 160 px (se escanea sin problema desde un celular). La caja del QR sigue llenando el espacio que deja la columna, como hoy.
3. «O ábrelo aquí» **sigue alineado** con «Enviar respuestas». Si la tarjeta cabe, los dos se ven.

**Si a 1366 × 650 no cabe** ni con los tres pasos: no sigas achicando. Mide cuánto falta y anótalo en el Handoff. Lida decide ahí entre dos opciones: subir «O ábrelo aquí» justo debajo del QR (sin alinearlo) o dejar que en esa altura «Enviar respuestas» se alcance bajando.

**Criterio de aceptación:** a 1440 × 730, al tocar «¿Me cuentas qué te pareció?» (después de volver del prototipo) o al bajar hasta que la tarjeta queda bajo la barra, se ven completos «Enviar respuestas» y «O ábrelo aquí», con el pliegue cerrado. Con el pliegue abierto se vale bajar.

---

## Parte 4 · Revisión y Handoff

- Recorre toda la página a **1440 × 730**, **1366 × 650** y **1440 × 900**: que no haya desborde horizontal ni errores en la consola, y que las pantallas altas se vean como antes (salvo la sección 3).
- La sección 4 (`.tramite__lista`, fija a `top: var(--s-96)`) y la portada no son de este brief. Si a 730 o a 650 algo se corta ahí, **anótalo en el Handoff con la medida y no lo corrijas.**
- Entrada en `docs/Handoff_Landing.md` con: las medidas de antes y después de cada parte en las tres ventanas, el corte de alto que elegiste, los valores nuevos y lo que quedó pendiente.
- Commit: `Landing · Brief 07 · parte 4: revisión y Handoff`. **No hagas push:** Lida revisa y publica.

**Para la revisión de Lida:** en Chrome o Brave, F12 → el ícono de celular y tableta (Ctrl + Shift + M) → arriba, «Dimensiones: Adaptable» → escribe 1440 y 730. Después, 1366 y 650.
