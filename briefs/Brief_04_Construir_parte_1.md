Versión 1 · 30 nov 2026, 10:40 a. m.

# Brief 04 · Construir la página nueva, parte 1: base, portada y secciones 2 y 3

**Objetivo:** empezar la landing nueva desde cero, con la base completa (tokens, barra y pie) y las tres primeras secciones. Las secciones 4 y 5 van en el Brief 05.

**Antes de empezar, lee:** `CLAUDE.md` v6.1 completo y `docs/lienzo/LEEME.md`. De `docs/lienzo/` lee solo los archivos que nombra cada parte.

**Cómo se trabaja este brief:** son cinco partes. Responde primero con un plan de 10 líneas o menos para todo el brief y espera el OK de Lida. Al terminar cada parte, haz commit y sigue con la siguiente sin esperar. Si la sesión se corta, se retoma desde la última parte con commit.

---

## Parte 0 · Guardar la versión anterior

1. Si `git status` muestra cambios sin commit, haz un commit con ellos primero.
2. Copia `index.html`, `styles.css` y `main.js` a `docs/version-anterior/`, sin cambiarlos. El Brief 05 saca de ahí la lógica del formulario.
3. Commit `Landing · Brief 04 · parte 0: se guarda la versión anterior`.

## Parte 1 · Base: archivos nuevos, barra y pie

`index.html`, `styles.css` y `main.js` se escriben **desde cero**. No se reutiliza nada de la página vieja, salvo lo que este brief diga.

**`index.html`**
- `<html lang="es">`, título «Taremi · Te ayudo con los trámites de salud de tu familia», Google Fonts (Outfit 700, Figtree 400 y 700, `display=swap`).
- La barra, y dentro de `<main>` cinco secciones en este orden: `#portada`, `#el-problema`, `#que-hago-contigo`, `#un-tramite`, `#pruebalo`. Las dos últimas quedan vacías con un comentario `<!-- Brief 05 -->`.
- El `<footer>`.
- Las etiquetas de la vista previa de LinkedIn (`og:…`) y la analítica de Vercel se copian **tal cual** del `<head>` de `docs/version-anterior/index.html`. La `og:image` ya apunta a `img/marca/vista-previa.png`, que llega después: no la borres. La analítica solo carga en el dominio publicado, como hoy.

**`styles.css`:** todos los tokens de CLAUDE.md v6.1 en `:root`, la tipografía, la retícula (390 primero; cortes en 768 y 1024; ancho máximo 1200; márgenes 16 y 96), el anillo de foco y el estado presionado de la sección «Componentes propios» de CLAUDE.md.

**La barra** (referencia: el `<header>` de `C.dc.html` y `C-celular.dc.html`)
- Logo a la izquierda (`img/marca/taremi-logo.svg`, 28 px de alto) y «Probar el prototipo» a la derecha, que abre `https://taremi.vercel.app` en otra pestaña.
- **En celular (< 1024):** el botón de la barra no se ve mientras el botón «Probar el prototipo» de la portada esté en pantalla. Cuando ese botón sale por arriba, aparece el de la barra; si la persona vuelve arriba, se va. Usa `IntersectionObserver` sobre el botón de la portada. Mientras está oculto, tampoco se alcanza con el teclado.
- **En computador:** el botón de la barra se ve siempre.
- Al bajar, la barra pasa de transparente a sólida, con la sombra de lo que flota.

**El pie** (referencia: el `<footer>` al final de `S5-E.dc.html` y de `S5-D-celular.dc.html`)
- Texto: «Taremi es un proyecto de diseño UX/UI de Lida Alfonso, construido con Claude Code · Bootcamp UX/UI 2026.»
- Enlaces: LinkedIn (`https://www.linkedin.com/in/lida-alfonso-ux-designer/`) y GitHub (`https://github.com/lidasofialfa-code/Taremi`), con su texto oculto «se abre en otra pestaña».
- Sin mascota. El fondo es el degradado de la portada invertido (de abajo hacia arriba).
- La bola del pie, recortada en la esquina de abajo a la derecha: en computador, 720 px con `right: -424px` y `bottom: -430px`; en celular, 380 px con `right: -230px` y `bottom: -230px`. Va detrás del texto.
- El pie es bajo: solo el relleno que trae el lienzo. Sin alto mínimo.

Commit `Landing · Brief 04 · parte 1: base, barra y pie`.

## Parte 2 · Sección 1: Portada

**Referencia:** `docs/lienzo/C.dc.html` y `docs/lienzo/C-celular.dc.html`. Los textos, los datos de las tres filas y los mensajes de cada momento están en su HTML y en `renderVals()`.

- **Texto:** etiqueta «Prototipo · proyecto de diseño UX/UI» · `<h1>` «Te ayudo con los trámites de salud de tu familia.» · «Órdenes, citas, autorizaciones y medicamentos. Los reúno, te aviso qué toca primero y hago el trámite contigo.» · debajo de los botones, «Prototipo para probar en el navegador. No se descarga.»
- **Botones:**
  - En celular, «Probar el prototipo» va a todo el ancho y «Ver cómo funciona» es un enlace teal subrayado, centrado debajo, con una flecha hacia abajo. Lleva a `#el-problema`.
  - En computador, los dos van lado a lado: el principal sólido y el secundario con borde.
- **A la derecha** (debajo en celular): «Por hacer · 1 de 3», con una sola fila de Inicio (avatar con iniciales, título, línea de acción y etiqueta «Urgente» o «Pendiente»), y su conversación debajo. Rotan juntas en tres momentos: cirugía de Marta, Losartán y control de Sofía.
- **La secuencia de cada momento** (velocidad 1; tiempos en `irA()` del lienzo), unos 7,4 s en total:
  1. La fila queda sola 0,45 s y se toca.
  2. Entra el primer mensaje de Taremi (a los 0,8 s).
  3. Se toca el botón (a los 2 s) y entra la respuesta de la persona.
  4. Salen los puntos de «escribiendo» y después la respuesta de Taremi (a los 3,6 s).

  Los puntos de «escribiendo» salen solo antes de una respuesta de Taremi.
- **El cambio de momento:** la fila no desaparece, se funde con la siguiente en 0,8 s. El chat sale hacia arriba y entra el siguiente.
- **Los puntos que indican los tres momentos** van **fuera** del chat y se ven siempre, también mientras el chat cambia. Cada punto es un botón de 44 × 44 que salta a su momento; el activo es más largo.
- **Losartán:** una sola tarjeta que se actualiza en su sitio. Al tocar «Marcar como reclamada», en ese mismo instante cambian el título y la frase, el segundo punto pasa a verde con chulo y el botón se recoge en 200 ms. No hay estado atenuado, igual que en el prototipo. Después Taremi ofrece pedir el control para renovar la fórmula.
- **Cirugía y control:** el botón tocado («Prepárala conmigo», «Confirmar cita») sí queda atenuado, porque en la app ese botón se queda desactivado en el hilo.
- **Mascota:** pequeña, al lado del primer mensaje. Entra junto con él y saluda una vez.
- **Las burbujas de la persona** llevan la sombra de lo que flota, para no fundirse con la bola.
- **Fondo:** el degradado de CLAUDE.md (en px en celular) y la bola detrás de todo, recortada arriba a la derecha. Posición y tamaño: computador `left` 660, `top` −230, 990 px; celular `left` 150, `top` −100, 420 px. El alto de la bola es 1051/1080 de su ancho.
- **Toques:** la fila y el botón se encogen un poco y sueltan una onda, como en el lienzo. Esta animación se revisa en el Brief 06; aquí se hace como está.
- **Accesibilidad:** la conversación va en `aria-live="polite"`. La rotación se detiene cuando la persona elige un momento con los puntos, cuando el foco entra en la portada y con movimiento reducido. Con movimiento reducido se ve el primer momento completo, quieto, y los puntos siguen funcionando.

Commit `Landing · Brief 04 · parte 2: portada`.

## Parte 3 · Sección 2: El problema

**Referencia:** `docs/lienzo/S2-2.dc.html`, `docs/lienzo/S2-2-celular.dc.html` y `docs/lienzo/Papeles-1.dc.html`.

- **Texto:** etiqueta «El problema» · título «Hoy cada cosa está en un sitio distinto.» · «Sonia lleva los trámites de su mamá, Marta, y de sus hijos, Mateo y Sofía.» · monólogo «¿La orden del examen de mi mamá todavía sirve? ¿Cuántas terapias le quedan a Mateo? ¿Cuándo le toca la vacuna a Sofía?»
- **El resaltador:** orden Marta → Mateo → Sofía, en rosado, azul y naranja, una frase por persona.
- **El desorden:** cada cosa con la forma del medio por el que llega, como en `Papeles-1.dc.html`.
  - La orden de Marta es una hoja impresa con encabezado de laboratorio, firma, doblez, «Fecha: 09/10/2026 · Vigencia: 60 días» y «Ayuno de 12 h».
  - La de Mateo es una burbuja de chat genérica, sin marca de WhatsApp, con el PDF «orden_terapia_lenguaje.pdf» y «Le envío la orden. Son 12 sesiones.».
  - La de Sofía es una notificación de mensaje de texto: «IPS: Sofía puede recibir la vacuna de 12 meses desde 24/11. Agende su cita.».

  Aquí sí van fechas, como en un documento real.
- **Después de la tercera frase,** los papeles se enderezan y se vuelven tres filas de Inicio bajo «Por hacer · 3», todas con «Pendiente»:
  - Perfil lipídico · Agendar la toma · vence en 4 semanas
  - Terapias de lenguaje · Quedan 12 sesiones · vence en 6 semanas
  - Vacuna de los 12 meses · Se puede agendar en 3 semanas
- **Cierre:** burbuja de Taremi «Esas preguntas las respondo yo.» con la mascota de 56 px al lado. Entra cuando las filas ya se ordenaron y no saluda.
- **Todo se controla por scroll, por umbrales:** cada frase del monólogo se resalta cuando llega a la mitad de la pantalla, y su papel se levanta en ese momento. Cuando la tercera frase ya se resaltó y la sección sigue bajando, los papeles se ordenan en filas y después entra el cierre. Nada se dispara por tiempo y la sección no se fija en pantalla. **No hay botón «Repetir»:** es solo del lienzo.
- El paso de tres objetos distintos (hoja, chat y notificación) a tres filas iguales hoy cambia de golpe en el lienzo. Haz un desvanecido cruzado simple; la versión fina va en el Brief 06.
- Con movimiento reducido se ven las tres frases resaltadas, las tres filas ya ordenadas y el cierre, sin el desorden.

Commit `Landing · Brief 04 · parte 3: sección 2`.

## Parte 4 · Sección 3: Qué hago contigo

**Referencia:** `docs/lienzo/S3-B2.dc.html` y `docs/lienzo/S3-B2-celular.dc.html`. Los fragmentos de interfaz de cada tarjeta están en su HTML: se rehacen igual, en HTML y CSS de la página.

- **Texto:** etiqueta «Qué hago contigo» · título «Yo me acuerdo de todo. Tú solo confirmas.»
- **Composición:**
  - En computador, una cuadrícula pareja de 2 × 2.
  - En celular, un carrusel de lado a lado, una tarjeta a la vez con la siguiente asomada, y «Desliza para ver las 4». Usa `scroll-snap`, sin librerías, y se puede recorrer con el teclado.
  - Fondo de tarjeta `--hilo`, radio 32 en computador y 24 en celular. El fragmento se recorta por el borde de la tarjeta.
- **Tarjeta 1 · «Lo agendado, a la vista.»** · «Cada cita queda en el Calendario. El día antes, la subo a Inicio.» Fragmento: la cuadrícula del Calendario con hoy en el 8 y el punto naranja de Sofía en el 9; debajo, «Por hacer» y la fila «Control pediátrico · Mañana · Ver qué llevar».
- **Tarjeta 2 · «Todo queda guardado, por consulta.»** · «Cada documento va con la consulta de la que salió.» Fragmento: la tarjeta de Marta en «Todos los documentos» con «Lesión de muñeca · Urgencias · 3 documentos» abierto.
- **Tarjeta 3 · «Tráemelo como te llegue.»** · «Una foto, un PDF, un mensaje o tu correo. Si falta una hoja, te aviso.» Fragmento: el menú del + y la mascota atenta con el mensaje de la hoja que falta. Es la única mascota de la sección.
- **Tarjeta 4 · «Antes de guardar, te digo qué entendí.»** · «Si algo no está claro, te pregunto. Nunca asigno nada en silencio.» Fragmento: «Esto entendí» con «Cuándo», «Para quién», la pregunta y las cuatro opciones.
- Los fragmentos van con `aria-hidden="true"`: la frase de cada tarjeta lleva el sentido.
- Sin comprobar: el número «8 documentos» de Marta podría ser 9. Usa el del lienzo y anótalo en el Handoff.

Commit `Landing · Brief 04 · parte 4: sección 3`.

---

## Fuera de este brief

- Las secciones 4 y 5 (Brief 05).
- La pasada de animaciones y las correcciones de la revisión de Lida (Brief 06).
- La imagen de la vista previa y publicar (Brief 07).
- No toques `docs/Script_Respuestas.txt` ni la carpeta del prototipo.

## Criterios de aceptación

- [ ] La página abre con doble clic y no hay errores en la consola.
- [ ] A 390, 768 y 1280 px: la portada y las secciones 2 y 3 se parecen a sus marcos de `docs/lienzo/`, sin desbordes horizontales.
- [ ] En celular, el botón de la barra aparece solo cuando el de la portada sale de la pantalla.
- [ ] Los puntos de la portada se ven siempre, también mientras cambia el chat.
- [ ] Losartán: al tocar «Marcar como reclamada» no se ve el botón atenuado.
- [ ] La sección 2 avanza solo bajando la página, y sin botón «Repetir».
- [ ] El carrusel de la sección 3 se recorre con el dedo y con el teclado.
- [ ] Con movimiento reducido, cada pieza en su estado final.
- [ ] Todo con foco visible y áreas de toque de 44 px.
- [ ] `docs/version-anterior/` tiene los tres archivos viejos sin cambios.

## Al terminar

- Entrada en `docs/Handoff_Landing.md`: qué se hizo en cada parte, los valores del lienzo que se pasaron a la retícula y lo que quedó pendiente.
- El commit de la parte 4 incluye el Handoff, `CLAUDE.md` v6.1, `docs/lienzo/` y este brief.
- Resumen de 5 líneas o menos.
