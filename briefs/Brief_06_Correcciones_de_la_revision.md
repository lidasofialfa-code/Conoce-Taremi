Versión 2 · 30 nov 2026, 3:30 p. m.

# Brief 06 · Correcciones de la revisión

**Objetivo:** cerrar la landing antes de publicarla. Este brief junta tres cosas: lo que salió de la revisión de Lida con sus amigas, las fechas que se corren con el prototipo (que ahora vive en diciembre) y lo que encontraron dos auditorías. Al terminar, la landing queda lista para el Brief 07 (vista previa y publicar).

**Antes de empezar, lee:** `CLAUDE.md` v6.3 (cambió: el dominio, seis pasos en la sección 4, el «+»/«✓» de las píldoras, el foco, el `aria-live` de la portada, la barra al volver, la fecha de la cirugía y «en un mes» en los plazos) y la entrada del Brief 05 en `docs/Handoff_Landing.md`. Este brief no usa referencias de `docs/lienzo/`.

**Cómo se trabaja este brief:**
- Verifica que la primera línea de este archivo diga «Versión 2 · 30 nov 2026, 3:30 p. m.» y que la de `CLAUDE.md` diga «Versión 6.3». Si no, dilo y no sigas.
- Son cuatro partes. Responde primero con un plan de 10 líneas o menos para todo el brief y espera el OK de Lida. Al terminar cada parte, haz commit y sigue sin esperar.
- **Los textos van tal cual.** Cada cambio dice el texto de hoy y el nuevo. Si un texto de hoy no aparece igual en el código, detente y pregunta.

**No se toca:** la conexión a la hoja de Google, los `value` de las píldoras, la lógica de envío, el orden de las secciones ni las animaciones (fuera del `aria-live` de la portada).

---

## Parte 1 · Enlaces y fechas

### 1.1 · El dominio
En `index.html`, `og:url` y `og:image` dicen `conoce-taremi.vercel.app`, un dominio que no existe. Los dos pasan a `conocetaremi.vercel.app`:
- `og:url` → `https://conocetaremi.vercel.app/`
- `og:image` → `https://conocetaremi.vercel.app/img/marca/vista-previa.png`

`vista-previa.png` todavía no existe: la hace Lida en el lienzo. No crees un archivo de reemplazo; déjalo anotado en el Handoff como pendiente del Brief 07.

### 1.2 · Favicon y logo
- En el `<head>`: `<link rel="icon" href="img/marca/taremi-mascota.svg" type="image/svg+xml">`.
- El logo de la barra lleva `width="125"` junto a `height="28"` (el SVG mide 3422 × 769), para que no salte al cargar.

### 1.3 · Fechas: la historia pasa a diciembre
El prototipo corrió su historia 28 días: hoy es el vie 4 de diciembre de 2026, la aprobación llega el mié 9 y la cirugía es el jue 17 a las 7:00 a. m. La landing tiene que coincidir.

| Dónde | Hoy dice | Queda |
|---|---|---|
| Sección 2, mensaje de texto | «Sofía puede recibir la vacuna de 12 meses desde 24/11.» | «…desde 22/12.» |
| Sección 2, orden de laboratorio | «Fecha: 09/10/2026» | «Fecha: 06/11/2026» |
| Sección 3, tarjeta del Calendario | Cuadrícula del lun 2 al dom 22 de noviembre; hoy el dom 8, cita el lun 9 | Ver abajo |
| Sección 4, paso 3, separador (solo computador) | «4 días después» | «5 días después» |
| Sección 4, paso 4, primera fecha | «Miércoles · 7:00 a. m.» | «Jueves · 7:00 a. m.» («Viernes · 9:30 a. m.» se queda) |

**La tarjeta del Calendario.** Diciembre de 2026 empieza en martes, así que la primera celda del lunes va vacía, como en el prototipo: sin número, sin estilo de día y con `aria-hidden`. Quedan tres filas:
- Fila 1: vacía · 1 · 2 · 3 · 4 · 5 en gris (pasados) · 6, hoy (domingo).
- Fila 2: 7, con la cita (borde y punto de Sofía) · 8 a 13.
- Fila 3: 14 a 20.

La fila «Control pediátrico · Mañana» no cambia.

**Lo que ya cuadra y no se toca:**
- «vence en 4 semanas» (perfil lipídico)
- «vence en 6 semanas» (terapias)
- «Se puede agendar en 3 semanas» (vacuna)
- «Tienen que responder en 1 semana» (este texto sí cambia, pero por copy: ver 2.3)
- «En 3 días · 3:00 p. m.» de «Esto entendí»
- «Hay que radicarla a más tardar mañana.»
- «Puedes reclamar la tercera en un mes.» (Losartán, en la portada: la tercera entrega es el sáb 2 ene)
- Los horarios del lunes del control de Sofía

Después busca con grep `nov`, `/11/`, `/10/` y `noviembre` en `index.html` y `main.js`. Si aparece otra fecha que no esté en esta tabla, detente y pregunta.

Commit `Landing · Brief 06 · parte 1: dominio, favicon y fechas de diciembre`.

---

## Parte 2 · Textos

### 2.1 · Portada
- Etiqueta: «Prototipo · proyecto de diseño UX/UI» → «Prototipo UX/UI de Lida Alfonso».
- Nota bajo los botones: «Prototipo para probar en el navegador. No se descarga.» → «Se abre en el navegador. No se descarga.»

### 2.2 · Sección 3
- Tarjeta 1, frase: «Cada cita queda en el Calendario. El día antes, la subo a Inicio.» → «Cada cita queda en el Calendario. El día antes, te la recuerdo.»
- Tarjeta 2, título: «Todo queda guardado, por consulta.» → «Todo queda en la Bóveda, por consulta.»
- Tarjeta 4, frase: «Si algo no está claro, te pregunto. Nunca asigno nada en silencio.» → «Si algo no está claro, te pregunto.»

### 2.3 · Sección 4
- Entrada: «Sonia tocó «Prepárala conmigo». Esto es lo que hago después, hasta que Marta se opera.» → «Sonia me pidió preparar la autorización. Esto hago hasta que Marta se opera.»
- Paso 2, mensaje: «Radicado #45892 · Orden, historia clínica y exámenes previos» → «Radicado #45892». Los adjuntos ya salen en el paso 1.
- Paso 2, mensaje: «Tienen que responder en 1 semana.» → «Tu EPS tiene que responder en 1 semana.» La segunda línea («Si no responden, te digo qué hacer.») pasa a «Si no responde, te digo qué hacer.»
- Paso 3, rótulo de la rama: «¿Y si tu EPS dice que no?» → «¿Y si tu EPS dice que no, o no responde?»

### 2.4 · Sección 5: cómo entrar al prototipo
El prototipo abre en la Bienvenida y su botón principal es «Crear cuenta». Para entrar como Sonia, hay que tocar «Iniciar sesión», luego «Enviarme el código» y escribir un código de 6 números (cualquiera menos 000000).
- Frase bajo «Ahora hazlo tú.»: «Entras como Sonia, con su familia ya cargada. Toca una fila de Inicio y llévala hasta el final.» → «Toca «Iniciar sesión» y usa el código 123456. Entras como Sonia, con su familia ya cargada. Toca una fila de Inicio y llévala hasta el final.»

### 2.5 · Sección 5: el formulario
**Lo que ya decidió Lida (preguntas de opción múltiple):**
- Burbuja, al llegar (`FRASES.calma` en `main.js` y el texto inicial en `index.html`): «Dos preguntas rápidas: toca lo que aplique y envíalo al final.» → «Dos preguntas rápidas y me ayudas a mejorar.» Revisa también las frases de hola y celebra: ninguna debe repetir la instrucción de marcar.
- Pregunta 1: el `legend` sigue igual («¿Para quién haces trámites de salud?»). Debajo va la ayuda «Puedes marcar más de una.»
- Pregunta 2: «¿Qué se te complica más?» → «¿Qué se te complica?». Debajo va la ayuda «Marca todas las que te pasen.»
- Las ayudas van en Figtree 16/24, en `--texto-2`, entre el `legend` y las píldoras, con 4 de separación arriba. Cada `fieldset` las referencia con `aria-describedby`.
- Píldoras: un «+» antes del texto, que cambia a «✓» al marcarla. El ícono va `aria-hidden`; el estado lo sigue anunciando `aria-pressed`. Cuando «Por ahora, para nadie» desmarca a las otras, su ícono vuelve a «+». Los `value` no cambian.

**Textos nuevos:**
- Botón del pliegue: «Escribirme algo más (opcional)» → «Escríbeme algo más (opcional)».
- Etiqueta del comentario: «¿Quieres contarme más? (opcional)» → «Tu comentario».
- Etiqueta del correo: «Tu correo (opcional, solo si quieres respuesta)» → «Tu correo, si quieres que Lida te responda».
- Debajo del campo del correo, antes del aviso de error, una nota en Figtree 16/24 y `--texto-2`, con `id="correo-nota"`: «Lida solo lo usa para responderte. Puedes pedirle que lo borre.» El campo pasa a `aria-describedby="correo-nota correo-aviso"`.

Commit `Landing · Brief 06 · parte 2: textos`.

---

## Parte 3 · Accesibilidad y comportamiento

### 3.1 · El foco
- En `:root`: `--foco: 0 0 0 2px var(--fondo), 0 0 0 4px var(--teal);` y uno nuevo, `--foco-dentro: inset 0 0 0 2px var(--teal);`.
- `.rama__tabs button:focus-visible` y `.carril:focus-visible` usan `--foco-dentro`.
- **Las píldoras no muestran el foco:** `.pildora` declara su `box-shadow` después de `:focus-visible`, con la misma especificidad, y lo pisa. Después de las reglas de `.pildora` agrega:
  - `.pildora:focus-visible { box-shadow: inset 0 0 0 .5px rgba(2,23,28,.5), var(--foco); }`
  - `.pildora[aria-pressed="true"]:focus-visible { box-shadow: var(--foco); }`
- Busca con grep todo lo que se puede enfocar y tiene su propio `box-shadow` (botón con borde, «Ver cómo funciona» en computador, «Qué llevar», campos) y comprueba que el foco se vea en todos. Lista en el Handoff los que revisaste.

### 3.2 · La portada que rota
- `#portada-chat` arranca con `aria-live="off"`. Cuando alguien elige un punto (donde hoy se pone `automatico = false`), pasa a `aria-live="polite"`.
- **Los puntos:** suben a la misma línea que «Por hacer · 1 de 3», alineados a la derecha, en los dos anchos. Siguen midiendo 44 × 44 al toque (el margen negativo que hoy los alinea se ajusta para que el punto visible quede al borde del contenedor). Los inactivos pasan de `rgba(2,23,28,.3)` a `rgba(2,23,28,.5)` (contraste 3,5:1). El `min-height` del chat se queda, para que la página no salte.

### 3.3 · El carrusel
- El `aria-label` del carril queda en «Cuatro cosas que hago contigo.».
- Desde `ajustar()`, cuando el carril se puede deslizar, se le suma «Usa las flechas para recorrerlas.»; cuando no (computador), se quita.

### 3.4 · La vuelta del prototipo
Hoy, al volver, la burbuja cambia en la sección 5 aunque la persona esté en otra parte. Casi todos abren el prototipo desde la portada o la barra, así que no lo ven.
- En `alVolver()`, si la tarjeta de comentarios (`#comentarios`) no está a la vista, la barra cambia «Probar el prototipo» por un enlace con el mismo estilo de botón: «¿Me cuentas qué te pareció?», `href="#comentarios"`, en la misma pestaña, sin flecha y sin `data-prototipo`. Sale aunque la persona esté arriba (en celular, aunque el botón de la portada esté a la vista).
- Al tocarlo, la página baja a la tarjeta y el foco va a `#habla`.
- El enlace se va (y vuelve «Probar el prototipo» con sus reglas de siempre) cuando la tarjeta se ve en pantalla o cuando se envía el formulario.
- Con movimiento reducido, sin transición.

### 3.5 · Después de enviar
Debajo de «Esto le pasé», un paso más:
- Si la persona no tocó ningún «Probar el prototipo» en esta visita: el botón sólido «Probar el prototipo», a todo el ancho en celular, que abre otra pestaña y guarda la marca como los demás (con su flecha y su texto oculto).
- Si ya lo tocó: el enlace «Ver el LinkedIn de Lida» a `https://www.linkedin.com/in/lida-alfonso-ux-designer/`, en otra pestaña, con su flecha y su texto oculto.
- Para saberlo, usa una variable que se pone en `true` en el mismo clic que guarda la marca en `sessionStorage` (la marca se borra al volver, así que no sirve para esto).

### 3.6 · Botones que no hacen nada
En los fragmentos de la sección 4, «Revisar documentos», «Ahora no», «Ver qué se envió» y «No me sirve ninguna» son `<button>` que no responden. Pasan a `<span>`, como «Ver la autorización», con el mismo aspecto y su `data-boton` vacío, para que se sigan apagando cuando el hilo pasa de largo. Quita las reglas de `button.msj__link` que ya no use nada.

### 3.7 · Detalles
- La tarjeta del formulario lleva al inicio un título oculto (`class="oculto"`) de nivel 3: «Cuéntame qué te pareció».
- Borra el CSS sin uso: `.seccion` y `.pildora.marcada` (compruébalo con grep).

Commit `Landing · Brief 06 · parte 3: foco, portada, vuelta del prototipo y después de enviar`.

---

## Parte 4 · Revisión y Handoff

- Una revisión en el navegador a 390 × 844 y a 1440 × 900, sin capturas en bucle.
- Entrada en `docs/Handoff_Landing.md`: qué cambió, en qué archivos, qué quedó pendiente (la imagen de vista previa y lo de «Fuera de este brief»).
- Commit `Landing · Brief 06 · parte 4: revisión y Handoff`. Incluye este brief.

## Fuera de este brief

- La imagen de vista previa y publicar (Brief 07). Al publicar, el prototipo tiene que subir con sus Briefs 11 y 11b: hoy taremi.vercel.app sigue en noviembre.
- La pasada de animaciones.
- Hacer clicable la lista de pasos de la sección 4 en computador y acortar la sección 4 en celular.
- Validar el envío en Apps Script (`docs/Script_Respuestas.txt` no se toca).

## Criterios de aceptación

- [ ] `og:url` y `og:image` apuntan a `conocetaremi.vercel.app`; la pestaña muestra la mascota.
- [ ] Ninguna fecha de noviembre fuera de la orden de laboratorio («06/11/2026»). La tarjeta del Calendario empieza con el lunes vacío y marca hoy el 6 y la cita el 7.
- [ ] Todos los textos de la parte 2 aparecen tal cual.
- [ ] Con Tab, el foco se ve en todo: píldoras, botones, enlaces, pestañas, carrusel, «Qué llevar», campos y el enlace de la barra.
- [ ] La portada no se anuncia sola; al elegir un punto, el lector lee el momento.
- [ ] Al volver del prototipo desde la portada, la barra ofrece «¿Me cuentas qué te pareció?» y lleva a la tarjeta con el foco en la burbuja.
- [ ] Después de enviar, sale el botón o el enlace que corresponde.
- [ ] En celular, «+» y «✓» en las píldoras, y «Por ahora, para nadie» vuelve a «+» a las otras.
- [ ] Con movimiento reducido, todo en su estado final. Sin errores en la consola.

## Al terminar

- Resumen de 5 líneas o menos, más lo que no probaste.
