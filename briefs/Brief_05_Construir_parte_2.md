Versión 1 · 30 nov 2026, 11:05 a. m.

# Brief 05 · Construir la página nueva, parte 2: secciones 4 y 5

**Objetivo:** terminar la página con la sección 4 (la autorización de Marta) y la sección 5 (probar y el formulario conectado a la hoja de Google). Con este brief la landing queda completa para la revisión a fondo de Lida (Brief 06).

**Antes de empezar, lee:** `CLAUDE.md` v6.1 y la entrada del Brief 04 en `docs/Handoff_Landing.md` (lo que ya existe: tokens, clases de botón y píldora, la marca `taremi-fue-al-prototipo` en `sessionStorage`). De `docs/lienzo/` lee solo los archivos que nombra cada parte.

**Cómo se trabaja este brief:** son tres partes. Responde primero con un plan de 10 líneas o menos para todo el brief y espera el OK de Lida. Al terminar cada parte, haz commit y sigue sin esperar. Si la sesión se corta, se retoma desde la última parte con commit.

**No se toca lo que ya está:** portada, secciones 2 y 3, barra y pie quedan como los dejó el Brief 04, con los ajustes de Lida. Si algo de este brief obliga a cambiarlos, detente y pregunta.

---

## Parte 1 · Sección 4: Un trámite completo

**Referencia:** `docs/lienzo/S4-D.dc.html` (computador) y `docs/lienzo/S4-D-celular.dc.html` (celular). Todos los mensajes, campos, botones y separadores están en su HTML: se rehacen tal cual, en HTML y CSS de la página.

- **Texto:** etiqueta «Un trámite completo» · título «La autorización de Marta, de principio a fin.» · «Sonia tocó «Prepárala conmigo». Esto es lo que hago después, hasta que Marta se opera.»
- **Los cinco pasos:**
  1. Te muestro qué voy a enviar · Nada sale sin tu sí.
  2. La radico en tu EPS · Y te digo cuánto tiene para responder.
  3. Tu EPS responde · Si dice que no, te digo qué hacer.
  4. Agendamos la cirugía · El día antes, te digo qué llevar.
  5. Cierro el trámite · Todo queda en la Bóveda.
- **Fondo de la sección:** `--hilo`.
- **Computador (≥ 1024):** dos columnas.
  - A la izquierda, la lista de los cinco pasos, fija mientras baja el hilo (`position: sticky`) y unida por una línea. Los pasos hechos llevan número oscuro con chulo y tramo de línea oscuro. El paso actual lleva un halo turquesa y el título en negrilla. Los que faltan van en blanco y gris.
  - A la derecha, el hilo con todos los mensajes y los separadores «4 días después», «1 semana después» y «Al día siguiente».
- **Celular:** una línea de tiempo con los mismos estados. Debajo de cada paso van sus mensajes completos sobre el fondo, sin tarjeta ni recorte. En celular no hay mascota, porque el margen lo ocupa la línea.
- **La línea se ilumina por scroll, no por tiempo:** un paso se vuelve el actual cuando su parte del hilo (en computador) o su bloque (en celular) llega a la mitad de la pantalla. Los anteriores quedan como hechos. Es reversible al subir. Con movimiento reducido, los cambios de estado van sin transición.
- **La rama del «no»** va dentro del paso 3, sin número: «¿Y si tu EPS dice que no?» y tres pestañas de texto, «La aprueba», «La niega» y «No responde».
  - Son pestañas de verdad (`role="tablist"`, `tab`, `tabpanel`, flechas del teclado, la elegida con `aria-selected`).
  - La elegida lleva una raya de 3 px en tinta debajo.
  - Arranca en «La aprueba».
  - Las respuestas negativas usan el estilo de error de la app: burbuja blanca con borde y título rojos, sin fondo rojo.
- **Fechas:** las de la cirugía van con el día de la semana y la hora («Miércoles · 7:00 a. m.»). Todo lo demás, en plazos.
- **Mascotas:**
  - En computador celebran dos: la de la aprobación y la del cierre.
  - **Nunca deben verse dos a la vez:** si las dos están en pantalla, solo se ve la de más abajo. Usa `IntersectionObserver`, como el vigía de la versión anterior (`docs/version-anterior/main.js`, «Nunca dos mascotas a la vista»).
- Los mensajes son fragmentos de interfaz: van con `aria-hidden="true"` y no son interactivos (sus botones son dibujos, no `<button>`), salvo las pestañas de la rama. Para el lector de pantalla, cada paso lleva su título y su frase como texto.
- **Pendiente conocido:** «Ya se la hicieron» llega sin la pregunta que la antecede en la app. Usa lo que trae el lienzo y no inventes la pregunta; anótalo en el Handoff.

Commit `Landing · Brief 05 · parte 1: sección 4`.

## Parte 2 · Sección 5: Pruébalo y comentarios

**Referencia:**
- Computador: `docs/lienzo/S5-E.dc.html` (antes de enviar) y `S5-E-enviado.dc.html` (después).
- Celular: `S5-D-celular.dc.html` (al llegar), `S5-D-volver.dc.html` (al volver del prototipo) y `S5-D-enviado.dc.html` (después de enviar).
- Los gestos de la mascota: `S5-D-gestos.dc.html`. El estado presionado: `S5-estados.dc.html`.
- En los marcos de celular, el control «orden» del lienzo va en «botón primero».

**Texto:** etiqueta «Pruébalo» · título «Ahora hazlo tú.» · «Entras como Sonia, con su familia ya cargada. Toca una fila de Inicio y llévala hasta el final.»

**Celular (< 1024)**, en este orden:
1. Título y frase.
2. «Probar el prototipo» a todo el ancho (abre otra pestaña y guarda la marca, como los demás).
3. Debajo, «Cuando termines, vuelve con «atrás»: aquí te espero.»
4. La tarjeta del formulario.

**Computador (≥ 1024)**, dos columnas:
- **Izquierda:** título, frase, el QR (`img/marca/qr-prototipo.svg`) de 320 px dentro de una caja blanca con «Escanéalo con tu celular» adentro, centrado debajo del QR, y el botón secundario con borde «O ábrelo aquí».
- **Derecha:** la misma tarjeta del celular.
- Sin «vuelve con atrás»: en computador la landing sigue abierta mientras se prueba en el celular.
- En el lienzo la columna izquierda mide 439 px fijos: pásalo a la retícula. Nada puede desbordar a 1024.

**La tarjeta del formulario**, de arriba abajo:
1. **La burbuja de Taremi** con la mascota de 56 px (ver «La mascota»).
2. **Las dos preguntas**, con el componente de píldora que ya existe (`.pildora`), en `<fieldset>` con `<legend>`:
   - «¿Para quién haces trámites de salud?»: Para mí · Para mi familia · Por ahora, para nadie.
   - «¿Qué se te complica más?»: Conseguir la cita · Las autorizaciones · Reclamar los medicamentos · Que se venza una orden · Acordarme de todo · Los papeles y las carpetas · Perder tiempo en filas y llamadas · Otra cosa.
3. **El comentario y el correo:**
   - En celular, plegados bajo un botón «Escribirme algo más (opcional)» con chevron y `aria-expanded`.
   - En computador, abiertos y sin ese botón.
   - Campos: «¿Quieres contarme más? (opcional)», con el texto de ayuda «Lo que le cambiarías a Taremi, o lo que se te complica», y «Tu correo (opcional, solo si quieres respuesta)».
4. **Debajo de una línea fina:** «Lo que escribas solo lo lee Lida para mejorar el proyecto. No escribas datos de salud.» y el botón «Enviar respuestas», sólido y a todo el ancho de la tarjeta.

**La mascota:** una sola, en la burbuja. La burbuja no se mueve de sitio: cambian el gesto y la frase. Los trazos de cada gesto están en `S5-D-gestos.dc.html`.

| Momento | Gesto | Frase |
| --- | --- | --- |
| Al llegar | Calma | «Dos preguntas rápidas: toca lo que aplique y envíalo al final.» |
| Al volver del prototipo | Hola, una vez (1,2 s) | «¿Ya volviste? Cuéntame qué te pareció.» En celular, el comentario se abre solo |
| Al enviar | Celebra, con dos saltos | «Listo, se lo pasé a Lida. Gracias por contarme.» |

- **Al volver:** si existe la marca `taremi-fue-al-prototipo` y la página vuelve a estar visible (`visibilitychange` o `pageshow`, también si la página se recargó), la burbuja pasa a ese momento. Pasa una sola vez por visita y no se repite después de enviar.
- La burbuja va con `aria-live="polite"`.
- Con movimiento reducido, cambian la frase y el dibujo, sin saludo ni saltos.

**Después de enviar:** las preguntas, los campos y el botón se reemplazan por:
- La burbuja celebrando.
- Debajo, la etiqueta «Esto le pasé» y los campos de solo lectura con lo que la persona mandó: «Para quién», «Qué se te complica» (las opciones separadas por coma) y «Tu comentario» (entre comillas latinas).
- Solo salen las filas que llenó. **El correo no se muestra.**
- Es el mismo componente de campos de la sección 4. En celular cada campo va con la etiqueta arriba y el valor debajo; en computador, en dos columnas.
- El foco va a la burbuja.

**El envío** se toma **tal cual** de `docs/version-anterior/main.js`:
- La constante `DESTINO` y la función `guardar()`: `fetch` POST sin encabezados, 15 s de espera y `ok: true` como única señal de éxito.
- La trampa `sitio`.
- La validación del correo y el aviso «Revisa tu correo: parece que le falta algo.».
- «Marca una opción o escríbeme algo.» cuando todo está vacío.
- «No pude guardarlo. Revisa tu conexión y vuelve a enviar.» si falla.
- «Por ahora, para nadie» excluye a las otras dos opciones, y al revés.
- Con «Otra cosa» marcada, el texto de ayuda del comentario pasa a «Cuéntame qué otra cosa se te complica».
- Mientras envía, el botón dice «Enviando…» y queda `aria-disabled`.
- Los avisos vacíos siguen en la página (sin `display: none`).
- Los campos de `datos` (`para`, `complica`, `comentario`, `correo`, `sitio`) y los `value` de las píldoras no cambian.
- **No toques `docs/Script_Respuestas.txt`.**

**Envío de prueba:** antes de cerrar la parte, haz **un** envío real desde la página en local, con «Para mí» marcado y el comentario «Prueba del Brief 05, borrar». Comprueba que la respuesta trae `ok: true` y que aparece «Esto le pasé». Dile a Lida que borre esa fila de la hoja. Si la respuesta no se puede leer, detente y avísale.

Commit `Landing · Brief 05 · parte 2: sección 5 y formulario`.

## Parte 3 · Revisión y cierre

- Una pasada a 390, 768, 1024 y 1280 por toda la página, de la portada al pie: sin desbordes ni errores en la consola, y las cinco secciones seguidas sin huecos raros entre ellas.
- Repasa con el teclado la sección 4 (pestañas) y la 5 (píldoras, pliegue, envío).
- Entrada en `docs/Handoff_Landing.md`, con lo que se pasó del lienzo a la retícula y lo pendiente.

Commit `Landing · Brief 05 · parte 3: revisión y Handoff`. Incluye este brief.

---

## Fuera de este brief

- La pasada de animaciones, el toque de la portada y todo lo que salga de la revisión de Lida (Brief 06).
- La imagen de la vista previa y publicar (Brief 07).

## Criterios de aceptación

- [ ] Sección 4: la lista (computador) y la línea (celular) se iluminan al bajar y se devuelven al subir.
- [ ] Sección 4: las pestañas de la rama funcionan con clic y con las flechas, y el lector anuncia la elegida.
- [ ] Sección 4: nunca se ven dos mascotas a la vez.
- [ ] Sección 5: en celular el botón va primero; en computador, el QR y la tarjeta lado a lado, sin desbordar a 1024.
- [ ] Sección 5: la burbuja cambia al volver del prototipo (probado tocando «Probar el prototipo» y regresando a la pestaña).
- [ ] Sección 5: el envío de prueba llega a la hoja con `ok: true` y muestra «Esto le pasé» sin el correo.
- [ ] Los tres avisos de error se muestran y el lector de pantalla los anuncia.
- [ ] Con movimiento reducido, todo en su estado final.
- [ ] Sin errores en la consola.

## Al terminar

- Resumen de 5 líneas o menos, que incluya si Lida tiene que borrar la fila de prueba.
