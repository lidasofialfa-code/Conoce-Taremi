Versión 2 · 14 nov 2026, 11:20 a. m.

# Brief 03b · Píldoras de opción, avisos y un texto del formulario

Objetivo: tres correcciones del formulario que dejó el Brief 03. Nada más: los otros comentarios de la revisión de Lida van en otro brief.
Alcance: `index.html` y `styles.css` (y `main.js` solo si hace falta para el punto 2). No cambian otros textos, ni el envío, ni la mascota.

## 1 · Las píldoras siguen el Sistema de diseño del prototipo

El Brief 03 pidió la píldora marcada en `--seleccion` con una ✓. **Era un error del brief:** el Sistema de diseño de Taremi (componente «Opción») dice otra cosa, y manda. `CLAUDE.md` v5 ya lo recoge.

| | Sin marcar | Marcada |
| --- | --- | --- |
| Alto visible | 36 px (`min-height`), relleno 0 16, ancho mínimo 64, radio píldora | igual |
| Borde | 0,5 px en tinta al 50 % (`rgba(2,23,28,.5)`) | sin borde visible (el borde queda transparente, para que nada se mueva) |
| Fondo | `--blanco` | `--tinta` |
| Texto | Figtree **400**, 16/24, `--tinta` | Figtree **700**, 16/24, `--blanco` |

- **Sin ✓.** Se quitan `.pildora__chulo` del HTML y sus reglas del CSS. «Puedes elegir varias» ya dice que se marcan varias.
- **Área táctil de 44 px** aunque el dibujo mida 36: la zona que se toca crece sin agrandar el dibujo. Entre píldoras se ven 8 px en las dos direcciones, y las zonas de toque de dos píldoras no se montan.
- El anillo de foco se queda como está.
- Se quita el comentario «Lo elegido va en --seleccion: la tinta es solo para acciones».
- Las pestañas de la sección 3 **no se tocan**: siguen como están.

## 2 · Los avisos del formulario se anuncian

Hoy `.mensaje:empty { display: none; }` saca los tres avisos («Marca una opción…», el del correo y el de falla) de la página mientras están vacíos. Un lector de pantalla solo anuncia un aviso que ya estaba en la página antes de recibir el texto, así que puede no leerlos.

- Vacíos, **siguen en la página** (sin `display: none` ni `hidden`), pero no ocupan alto ni suman margen.
- Con texto, se ven igual que hoy.

## 3 · Un texto de la pregunta 2

La opción `Filas, llamadas y chats` cambia a **`Perder tiempo en filas y llamadas`**, en la etiqueta y en su `value` (es el texto que llega a la hoja). Las demás opciones no cambian.

## Criterios de aceptación

- [ ] A 390 y a 1280, las píldoras miden 36 de alto, con texto regular; la marcada va en tinta con texto blanco en negrilla, y nada más se mueve al marcarla, salvo el ancho que cambia la negrilla.
- [ ] Cada píldora se puede tocar en una zona de 44 px de alto y sin montarse con la de al lado.
- [ ] Vacíos, los tres avisos no dejan espacio de más: el botón Enviar queda donde estaba.
- [ ] No queda `pildora__chulo` en ningún archivo.
- [ ] No queda «Filas, llamadas y chats» en ningún archivo; la opción dice «Perder tiempo en filas y llamadas».
- [ ] Sin errores en la consola. No hace falta otro envío de prueba.

## Al terminar

- Entrada en `docs/Handoff_Landing.md`.
- Commit `Landing · Brief 03b: píldoras de opción, avisos y un texto del formulario`. El commit incluye `CLAUDE.md` v5.
- Resumen de 5 líneas o menos.
