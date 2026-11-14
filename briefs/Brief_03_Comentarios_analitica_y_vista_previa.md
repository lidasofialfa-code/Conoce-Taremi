Versión 1 · 14 nov 2026, 10:55 a. m.

# Brief 03 · Comentarios, analítica de Vercel y vista previa de LinkedIn

Objetivo: cerrar lo funcional de la landing. Las respuestas del bloque de comentarios se guardan en la hoja de Google de Lida, la mascota del cierre celebra cuando se guardan, la página cuenta visitas con Vercel y el enlace se ve bien al pegarlo en LinkedIn.
Referencias: `docs/Guia_Google_Sheets.md` (v1), sobre todo la «Parte 2 · Contrato con la landing». `docs/Script_Respuestas.txt` (v1) es el código que corre en Google: **no se modifica**, solo se lee para entender qué recibe.
Alcance: `index.html`, `styles.css` y `main.js`.
**NO entra:** publicar en Vercel ni subir a GitHub (va después de la revisión de Lida), el caso de estudio, otros textos de la página.

## Parte A · Prueba de envío (antes de todo lo demás)

La landing manda cada respuesta a esta dirección:

```
https://script.google.com/macros/s/AKfycbxWdf-zGiNa1okkiRjsCPnXp3obcW_nfy1-6hBl4OdXNf9zZEVZqxCHlq4zverc0xK-AA/exec
```

1. Levanta el servidor local de siempre y, desde la página abierta en el navegador, haz **un** envío de prueba con `fetch(URL, { method: 'POST', body: JSON.stringify(datos) })`, **sin encabezados**, con `datos = { para: ['Para mí'], complica: ['Otra cosa'], comentario: 'PRUEBA · Brief 03 · borrar', correo: '', sitio: '' }`.
2. **Pasa** si la respuesta se puede leer y es `{ "ok": true }`.
3. **Si no se puede leer** (error de CORS, respuesta opaca o un HTML en lugar de JSON): **detente** y cuéntale a Lida qué pasó, con el error exacto de la consola. No busques otra forma de enviar ni cambies de proveedor.
4. Si pasa, sigue con la Parte B sin esperar.

**Toda prueba escribe una fila real en la hoja de Lida.** Cada comentario de prueba empieza por «PRUEBA», para que ella los borre. Haz las menos posibles: una en la Parte A y una al final de la Parte B.

## Parte B · El bloque de comentarios

Los dos bloques de hoy («Una pregunta, un toque» y «Antes de irte») se vuelven **un solo formulario**, con un solo botón **Enviar** al final. Va en el mismo lugar: después de las acciones de «Pruébalo» y antes de la línea «Lo siguiente…».

### Textos (tal cual)

- **Etiqueta:** Antes de irte
- **Pregunta 1** (`<fieldset>`, título en Título 3 dentro del `<legend>`): ¿Para quién haces trámites de salud?
  - `Para mí` · `Para mi familia` · `Por ahora, para nadie`
- **Pregunta 2** (`<fieldset>`, mismo estilo): ¿Qué se te complica más?
  - Debajo del título, en Secundario y `--texto-2`: Puedes elegir varias.
  - `Conseguir la cita` · `Las autorizaciones` · `Reclamar los medicamentos` · `Que se venza una orden` · `Acordarme de todo` · `Los papeles y las carpetas` · `Filas, llamadas y chats` · `Otra cosa`
- **Campo de texto:** etiqueta «¿Quieres contarme más? (opcional)». Texto de ayuda dentro del campo: «Lo que se te complica, o lo que le cambiarías a Taremi si ya lo probaste». Si «Otra cosa» está marcada, el texto de ayuda cambia a «Cuéntame qué otra cosa se te complica». La etiqueta no cambia.
- **Correo:** «Tu correo (opcional, solo si quieres respuesta)», como hoy.
- **Aviso** (Secundario, `--texto-2`), como hoy: «Lo que escribas solo lo lee Lida para mejorar el proyecto. No escribas datos de salud.»
- **Botón:** Enviar

### Cómo se comporta

- **Las dos preguntas usan casillas** (`checkbox`), no botones de radio: se puede marcar más de una.
- **En la pregunta 1, «Por ahora, para nadie» excluye a las otras dos:** al marcarla se desmarcan «Para mí» y «Para mi familia»; al marcar cualquiera de esas dos, se desmarca «Por ahora, para nadie». «Para mí» y «Para mi familia» se pueden marcar juntas.
- **Nada es obligatorio.** El botón **Enviar siempre está activo** (un botón desactivado no se entiende y a veces no se puede enfocar con el teclado). Si la persona envía sin haber marcado ni escrito nada, debajo del botón sale: «Marca una opción o escríbeme algo.» Sin enviar nada.
- **Correo mal escrito:** si el campo tiene texto y no es un correo válido (validación nativa de `type="email"`), debajo del campo sale «Revisa tu correo: parece que le falta algo.» y no se envía.
- **Trampa para robots:** un campo de texto `name="sitio"`, fuera de la pantalla (no con `display: none`), con `tabindex="-1"`, `autocomplete="off"` y `aria-hidden="true"`. Se manda siempre en `datos.sitio`.
- **Qué se manda:** el contrato de la guía. Los valores son **los textos tal como se ven** (ej.: `["Para mí", "Para mi familia"]`), para que la hoja se lea sin traducir códigos.

### Estados del envío

| Momento | Qué ve la persona |
| --- | --- |
| Enviando | El botón dice «Enviando…» y no responde a más toques (`aria-disabled="true"` y se ignora el clic). Los campos siguen como están. |
| Se guardó (`ok: true`) | El formulario se reemplaza por el mensaje «Listo, lo guardé. Gracias: lo leo todo.» El foco pasa a ese mensaje (`tabindex="-1"`) y se anuncia (`role="status"`). La mascota del cierre celebra (Parte C). |
| Falló | Debajo del botón, en `--rojo`: «No pude guardarlo. Revisa tu conexión y vuelve a enviar.» El botón vuelve a decir «Enviar». **Nada de lo que la persona marcó o escribió se borra.** |

- **Cuenta como falla:** que no haya red, que la respuesta no se pueda leer, que llegue con `ok: false`, o que pasen 15 segundos sin respuesta (`AbortController`).
- Los mensajes de «nada marcado», «correo» y «falló» se anuncian con `role="status"` (o `aria-live="polite"`) y se borran al volver a enviar.
- **Sin JS:** el formulario se ve, pero no puede enviar. Debajo del botón, un `<noscript>` dice «Para enviar tu respuesta, activa JavaScript.»

### Cómo se ve

- **Un solo contenedor** con el estilo de la tarjeta `.comentario` de hoy (borde, radio 24, fondo blanco).
- En celular, todo en una columna en el orden de arriba.
- Desde 1024, **dos columnas dentro de la tarjeta:** a la izquierda las dos preguntas; a la derecha el campo de texto, el correo, el aviso y el botón.
- **Corrección de color en las píldoras:** hoy la píldora marcada se rellena de `--tinta`, pero `CLAUDE.md` reserva la tinta para acciones, y lo elegido va en `--seleccion`. Marcada: fondo `--seleccion`, borde de 1,5 px en `--tinta`, texto `--tinta`, y una ✓ pequeña antes del texto (decorativa, `aria-hidden`), que ayuda a leer que se pueden marcar varias. Sin marcar: como hoy.
- Las píldoras mantienen el área táctil de 44 px y el anillo de foco.

## Parte C · La mascota del cierre celebra

Celebra la mascota del cierre: estaba descansando y se despierta. No se agrega ninguna mascota nueva, y sigue valiendo que nunca hay dos a la vista.

**Gesto «celebra»** (se suma a los de `GESTOS` en `main.js`, viewBox 0 0 200 200):

| Pieza | Valor |
| --- | --- |
| Brazo derecho | `M164 104C180 94 188 78 184 60` (el de «hola») |
| Brazo izquierdo | `M36 104C20 94 12 78 16 60` (el mismo, en espejo). Hoy ese trazo no tiene clase: agrégale `mascota__brazo-izq` en las dos mascotas, y que `poner()` lo devuelva a `M34 118C18 126 14 142 24 150` en los demás gestos. |
| Ojos | Felices, en arco hacia arriba: `M72 101C77 95 85 95 90 101` y `M110 101C115 95 123 95 128 101`, con el trazo de los ojos cerrados (tinta, 4, sin relleno) |
| Boca | `M80 117C90 130 110 130 120 117` |
| Zetas | Ocultas |

**Cuándo y cómo:**
- Solo después de un envío con `ok: true`. Nunca antes ni con una falla.
- Si en ese momento la mascota del cierre está en pantalla, celebra de inmediato. Si no, **celebra cuando aparezca** (un `IntersectionObserver` que mira que al menos el 60 % de la mascota esté visible). Una sola vez.
- Celebrando: el gesto «celebra» y dos saltos pequeños (`translateY` de 0 a −12 px y de vuelta, 300 ms cada uno, curva enfática). Después de 2 s queda en **«calma»** (despierta) por el resto de la visita. Al tocarla, saluda y vuelve a calma, no a descansar.
- **Con movimiento reducido:** sin saltos. El gesto «celebra» se muestra quieto 2 s y pasa a «calma» sin transición.

## Parte D · Analítica de Vercel y vista previa de LinkedIn

**Analítica.** En el `<head>`, la misma carga que el prototipo, para que en local no salga un 404 en la consola:

```html
<!-- Brief 03: analítica de Vercel. Solo en el dominio publicado -->
<script>
if (location.hostname.endsWith('vercel.app')) {
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var va = document.createElement('script');
  va.defer = true;
  va.src = '/_vercel/insights/script.js';
  document.head.appendChild(va);
}
</script>
```

Sin eventos personalizados: no existen en el plan gratis de Vercel. Los envíos se cuentan en la hoja.

**Vista previa de LinkedIn.** En el `<head>`, después de la descripción:

```html
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:url" content="https://conoce-taremi.vercel.app/">
<meta property="og:title" content="Taremi · Te ayudo con los trámites de salud de tu familia">
<meta property="og:description" content="Prototipo de diseño UX/UI de Lida Alfonso. Pruébalo en tu celular.">
<meta property="og:image" content="https://conoce-taremi.vercel.app/img/marca/vista-previa.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="627">
<meta property="og:image:alt" content="Taremi, asistente para los trámites de salud de la familia. Prototipo de diseño UX/UI.">
<meta name="twitter:card" content="summary_large_image">
```

- La imagen **la diseña Lida** en Figma: `img/marca/vista-previa.png`, de 1200 × 627. **No la crees ni pongas una provisional.** Si al terminar no está en la carpeta, deja las etiquetas como arriba y anótalo como pendiente en el Handoff.
- La dirección de la imagen tiene que ser completa (`https://…`): LinkedIn no lee direcciones relativas.

## Criterios de aceptación

- [ ] La prueba de la Parte A devolvió `{ "ok": true }` leído desde la página.
- [ ] Un envío real desde el formulario (comentario «PRUEBA · Brief 03 · formulario») llega a la hoja con las opciones marcadas como texto, y la página muestra «Listo, lo guardé…».
- [ ] Con la red cortada (modo sin conexión del navegador), sale el mensaje de falla y no se borra nada de lo marcado o escrito.
- [ ] Enviar sin nada muestra «Marca una opción o escríbeme algo.» y no manda nada.
- [ ] «Por ahora, para nadie» desmarca a las otras dos y al revés.
- [ ] Todo el formulario se usa con teclado, con foco visible, y cada mensaje se anuncia.
- [ ] La mascota del cierre celebra solo después de un envío exitoso, también si aparece en pantalla un rato después, y queda despierta en calma.
- [ ] Con movimiento reducido, la mascota no salta.
- [ ] En local no carga la analítica y no hay errores en la consola.
- [ ] Las etiquetas `og:` están en el `<head>` con direcciones completas.
- [ ] Sin desborde horizontal a 390 ni a 1280.

## Al terminar

- Entrada en `docs/Handoff_Landing.md`. Incluye las filas de prueba que quedaron en la hoja, para que Lida las borre.
- Commit `Landing · Brief 03: comentarios, analítica y vista previa`. El commit incluye `CLAUDE.md` v4, `docs/Guia_Google_Sheets.md` y `docs/Script_Respuestas.txt`, que cambiaron fuera de la sesión.
- Resumen de 5 líneas o menos.
