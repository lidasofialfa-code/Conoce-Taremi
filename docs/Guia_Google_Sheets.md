Versión 1 · 14 nov 2026, 10:40 a. m.

# Guía · Hoja de respuestas de la landing

Las respuestas del bloque de comentarios llegan a una hoja de Google de la cuenta **personal** de Lida, una fila por envío. Un script pegado a esa hoja las recibe y las escribe. El código está en `docs/Script_Respuestas.txt`.

Los nombres de los menús pueden cambiar un poco. Si no ves uno exacto, busca el que diga algo parecido.

## Parte 1 · Lo que hace Lida en Google (unos 15 minutos, en el computador)

**1. Crea la hoja**
- Entra a Google Sheets con tu cuenta **personal** (revisa la foto de arriba a la derecha) y crea una hoja en blanco.
- Ponle de nombre «Taremi · Respuestas de la landing».
- En **Archivo → Configuración**, revisa que la zona horaria sea **(GMT-05:00) Bogotá**. Así la columna Fecha queda en tu hora.

**2. Abre el editor del script**
- En el menú de la hoja: **Extensiones → Apps Script**. Se abre otra pestaña con un poco de código de ejemplo.
- Arriba a la izquierda dice «Proyecto sin título». Haz clic y llámalo «Taremi · respuestas».

**3. Pega el código**
- Abre `docs/Script_Respuestas.txt` con doble clic (se abre en el Bloc de notas).
- Selecciona todo (Ctrl + A) y cópialo (Ctrl + C).
- En el editor de Apps Script, borra todo lo que hay, pega (Ctrl + V) y guarda (Ctrl + S o el ícono del disquete).
- La primera línea del editor debe decir `// Versión 1 · 14 nov 2026…`.

**4. Publícalo como aplicación web**
- Arriba a la derecha: **Implementar → Nueva implementación**.
- Junto a «Seleccionar tipo», haz clic en el engranaje y elige **Aplicación web**.
- Descripción: «Versión 1».
- **Ejecutar como:** Yo (tu correo).
- **Quién tiene acceso:** Cualquier usuario. Solo significa que la landing puede *enviar* respuestas; la hoja sigue siendo privada y solo tuya.
- Haz clic en **Implementar**.

**5. Autoriza el script**
- Google pide **Autorizar acceso**. Elige tu cuenta personal.
- Aparece «Google no ha verificado esta aplicación». Es normal: es tu propio código y nadie lo ha revisado. Haz clic en **Configuración avanzada** y luego en **Ir a Taremi · respuestas (no seguro)**.
- El permiso que pide es para ver y editar **solo esta hoja de cálculo**. Si pide acceso a todas tus hojas o a todo tu Drive, detente: la línea `@OnlyCurrentDoc` no quedó bien pegada.
- Haz clic en **Permitir**.

**6. Copia la dirección**
- Al terminar aparece la **URL de la aplicación web**, que termina en `/exec`. Cópiala y pásasela a Claude en el chat.

**7. Pruébala**
- Abre esa dirección en una **ventana de incógnito** (Ctrl + Shift + N). Debe decir: «La dirección de Taremi funciona.»
- Se usa incógnito porque, si tienes varias cuentas de Google abiertas, la dirección a veces muestra un error que no tiene que ver con el script.
- La pestaña «Respuestas» todavía no existe en la hoja: se crea sola con la primera respuesta.

## Cuidados para después

- **Si el script cambia,** no hagas una «Nueva implementación»: la dirección cambiaría y la landing dejaría de guardar. Entra a **Implementar → Gestionar implementaciones**, haz clic en el lápiz, elige **Versión: nueva versión** y luego **Implementar**. La dirección sigue igual.
- **No compartas la hoja.** Ahí van comentarios y correos de personas reales.
- **Si alguien pide que borres lo que escribió,** borras su fila. Eso es todo.
- **Si llega basura,** se borra la fila. El script ya descarta lo que mandan los robots que caen en la trampa y los envíos vacíos.

## Parte 2 · Contrato con la landing (para Claude Code)

- **Dirección:** la URL `/exec` que pase Lida. Va en `main.js` como constante.
- **Envío:** `fetch(URL, { method: 'POST', body: JSON.stringify(datos) })`, **sin encabezados**. Así viaja como texto simple y el navegador no hace la consulta previa (CORS) que Apps Script no responde.
- **Campos de `datos`** (con los textos tal como se ven en la página, para que la hoja se lea sola):
  - `para`: lista de textos. Ej.: `["Para mí", "Para mi familia"]`.
  - `complica`: lista de textos. Ej.: `["Conseguir la cita", "Otra cosa"]`.
  - `comentario`: texto, o vacío.
  - `correo`: texto, o vacío.
  - `sitio`: el campo oculto de la trampa. Siempre vacío en un envío real.
- **Respuesta:** JSON. `{ "ok": true }` cuando se guardó; `{ "ok": false, "error": "vacio" | "servidor" }` si no.
- **La mascota celebra solo con `ok: true`.** Si la respuesta no se puede leer, o llega con `ok: false`, o la red falla, la persona ve un error y puede volver a enviar.
- **Antes de construir el bloque**, se comprueba que la página puede leer esa respuesta: un envío de prueba desde la landing en local que llegue a la hoja y devuelva `ok: true`. Si no se puede leer, se detiene la sesión y se avisa a Lida.
