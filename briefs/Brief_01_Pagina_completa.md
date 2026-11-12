Versión 2 · 12 nov 2026, 1:00 p. m. (radios con nombre en CLAUDE.md; píldoras como botones de opción)

# Brief 01 · La página completa, quieta y pensada primero para celular

Objetivo: las siete secciones de la landing con su contenido, sus capturas y su diagramación, primero a 390 px y luego abiertas a escritorio. **Sin animaciones todavía:** cada pieza se ve en su estado final, que es el mismo que verá quien tenga el movimiento reducido.

Alcance: `index.html`, `styles.css` y, solo para las pestañas de la sección 3, `main.js`.
**NO entra** (va a la sesión 2): la barra que se esconde y cambia de fondo al bajar, la silueta que se acomoda, los papeles que entran al celular, el resaltador que avanza, el celular fijo de la sección 5, la mascota que reacciona. **NO entra** (va a la sesión 3): enviar los comentarios, la analítica, la vista previa de LinkedIn y publicar.

## Cómo se trabaja este brief

1. Plan de 10 líneas o menos. Espera el OK.
2. **Parte A:** base (tokens, fuentes, retícula), barra y sección 1. **Detente** y pídele a Lida que la revise en el navegador a 390 y en escritorio.
3. **Parte B**, después de su OK: secciones 2 a 7 y el pie.

## Estructura general

- Fondo de la página: el degradado de fondo, con la silueta grande arriba a la derecha (820 px en escritorio, unos 420 en celular, recortada por el borde).
- **La hoja:** después de la portada sube **una sola hoja blanca** (`--blanco`, radio 32 arriba, sombra flotante) que contiene las secciones 2 a 7 sin cortarse. Al final, el cierre vuelve al degradado subiendo desde abajo, con la silueta abajo y la mascota descansando. Así la página nunca pasa del blanco al turquesa a mitad de camino.
- Dentro de la hoja, el turquesa vive solo en superficies chicas: los celulares y las tarjetas `--acento-suave`.
- Cada sección lleva su `id` para los enlaces internos: `portada`, `el-problema`, `todo-en-un-lugar`, `que-puedes-resolver`, `un-tramite`, `confianza`, `pruebalo`.

## Barra superior

- Logo `img/marca/taremi-logo.svg` a la izquierda (alto 28 en celular, 32 en escritorio), enlazado a `#portada`, con `alt="Taremi"`.
- A la derecha, botón compacto de 40 de alto (toque de 44) en `--tinta`: **«Probar el prototipo»**, que abre `https://taremi.vercel.app` en otra pestaña (`target="_blank" rel="noopener"`).
- Sin menú. En esta sesión va fija arriba con fondo `--fondo` al 92 % y sin sombra. El comportamiento al bajar es de la sesión 2.

## 1 · Portada (`#portada`)

| Elemento | Texto |
| --- | --- |
| Etiqueta | Prototipo · proyecto de diseño UX/UI |
| Título (`<h1>`, Display) | Te ayudo con los trámites de salud de tu familia. |
| Subtítulo (cuerpo) | Órdenes, citas, autorizaciones y medicamentos. Los reúno, te aviso qué toca primero y hago el trámite contigo. |
| Botón principal (52 de alto, `--tinta`) | Probar el prototipo → `https://taremi.vercel.app` (otra pestaña) |
| Botón secundario (borde, sin relleno) | Ver cómo funciona → `#todo-en-un-lugar` |
| Línea pequeña bajo los botones (secundario, `--texto-2`) | Prototipo para probar en el navegador. No se descarga. |

**Los papeles sueltos.** Cuatro papeles blancos (radio 4, sombra flotante, girados entre −6° y 6°), cada uno con su origen arriba en una pastilla pequeña y una línea de contenido. No van ordenados: se ven regados. **En la portada no hay celular:** el celular, con todo en orden, aparece por primera vez en la sección 3.

| Origen (pastilla) | Contenido |
| --- | --- |
| Correo de la EPS | Autorización de servicios · Cirugía |
| Orden en papel | Orden de terapia de lenguaje |
| PDF por WhatsApp | Resultado · Perfil lipídico |
| Mensaje de texto | Recordatorio · Control pediátrico |

- Celular: los papeles van debajo de los botones, montados unos sobre otros sin tapar texto.
- Escritorio: título y botones a la izquierda (6 columnas); papeles regados a la derecha, delante de la silueta.

## 2 · El problema (`#el-problema`), ya dentro de la hoja

- La mascota `img/marca/taremi-mascota.svg` (unos 96 px) va asomada sobre el borde superior de la hoja, a la izquierda. Es decorativa: `alt=""`.

| Elemento | Texto |
| --- | --- |
| Etiqueta | El problema |
| Título 1 | Hoy cada cosa está en un sitio distinto. |
| Texto | La orden en papel, la autorización en el correo, la cita en un mensaje y la fecha en que vence, en tu memoria. Nadie te lo entrega junto: te toca armarlo a ti. |
| Sonia (secundario) | Sonia tiene 36 años. Lleva los trámites de sus dos hijos y de su mamá. |

**El monólogo de Sonia.** Un solo párrafo sin aire, en Outfit 700 (24/36 en celular, 28/42 en escritorio), en un `<blockquote>`. Las frases de cada persona llevan el resaltador de su color, ya pintado en esta sesión (`background-image` con el color, al 42 % de alto, pegado abajo, `box-decoration-break: clone`):

> ¿Ya radicaron la autorización de **[la cirugía de mi mamá]Marta**? ¿Y **[el resultado del perfil lipídico]Marta**, dónde quedó? Tengo que reclamar **[el Losartán]Marta**… ¿esta semana o la otra? ¿Cuántas **[terapias le quedan a Mateo]Mateo**? Y **[la vacuna de los 12 meses de Sofía]Sofía**, ¿desde cuándo era?

(Los corchetes marcan el texto resaltado y el nombre, el color. No se escriben en la página.)

**Cierre de la sección:** una línea en `--teal`, negrilla: «Todo eso cabe en una lista. La armo yo.» y debajo un botón secundario **«Ver dónde queda»** → `#todo-en-un-lugar`.

## 3 · Todo en un lugar (`#todo-en-un-lugar`)

| Elemento | Texto |
| --- | --- |
| Etiqueta | Todo en un lugar |
| Título 1 | Aquí queda todo junto. |
| Texto | Una sola cuenta para toda la familia. Cada persona tiene su color, y puedes ver a todos o a uno solo. |

Las cuatro pestañas, cada una con su captura (ver `img/capturas/LEEME.md`):

| Pestaña | Frase (título 3) | Captura | `alt` |
| --- | --- | --- | --- |
| Inicio | Lo que toca primero. | `s3_inicio.png` | Inicio de Taremi con tres pendientes; arriba, la cirugía de Marta marcada como urgente. |
| Calendario | Tus citas y lo que falta agendar. | `s3_calendario.png` | Calendario de noviembre con la próxima cita y dos trámites sin agendar. |
| Bóveda | Todos los documentos, por persona y por consulta. | `s3_boveda.png` | Bóveda con carpetas de órdenes, resultados, medicamentos y todos los documentos. |
| Tu cuenta | Tu familia, tus notificaciones y tus datos. | `s3_familia.png` | La familia de Sonia: ella, Sofía, Mateo y Marta. |

- **Celular:** un solo celular y, debajo, las cuatro pestañas como botones (`role="tablist"`, 44 de alto, la elegida en `--seleccion`). Al tocar una cambia la captura y su frase. Se maneja con teclado (flechas izquierda y derecha). Es el único JS de esta sesión.
- **Escritorio (≥ 1024):** los cuatro celulares en fila, cada uno con su frase debajo. Sin pestañas.
- **El estado inicial** es el final de la animación de la sesión 2: el celular con Inicio, sin papeles alrededor.

**Cómo entran los documentos.** Una línea debajo, con cuatro íconos de trazo (24 px, `--teal`; correo, cámara, archivo y mensaje, dibujados en SVG en línea): «Busco en tu correo · Le tomas una foto al papel · Subes un PDF · Pegas el mensaje de WhatsApp».

## 4 · Qué puedes resolver (`#que-puedes-resolver`)

| Elemento | Texto |
| --- | --- |
| Etiqueta | Qué puedes resolver |
| Título 1 | Esto es lo que hago contigo. |

Cinco tarjetas con el tinte de la persona del ejemplo (radio 24, borde 0,5, sin sombra). Título 3, texto y una línea de ejemplo en secundario que empieza por «En el prototipo:».

| Tarjeta | Qué hago | En el prototipo | Persona |
| --- | --- | --- | --- |
| Citas | Busco horarios en tu EPS, agendo y te digo qué llevar. | El control pediátrico de Sofía: la orden vence en 4 días. | Sofía |
| Autorizaciones | Preparo la solicitud, la revisas, la radico y le sigo el rastro. | La cirugía de cataratas de Marta. + enlace «Ver el paso a paso» → `#un-tramite` | Marta |
| Medicamentos | Llevo la cuenta de las entregas y te aviso cuándo reclamar y cuándo renovar la fórmula. | El Losartán de Marta: entrega 2 de 3. | Marta |
| Exámenes | Agendo la toma, te recuerdo cómo prepararte y guardo el resultado. | El perfil lipídico de Marta: 12 horas de ayuno. | Marta |
| Terapias y vacunas | Vigilo hasta cuándo vale la orden y desde cuándo se puede agendar. | Las terapias de lenguaje de Mateo: la orden vale seis semanas más. | Mateo |

Celular: una debajo de otra. Escritorio: cuadrícula de 3 + 2. Sin capturas en esta sección.

## 5 · Un trámite de principio a fin (`#un-tramite`)

| Elemento | Texto |
| --- | --- |
| Etiqueta | Un trámite completo |
| Título 1 | Así autorizamos la cirugía de cataratas de Marta. |
| Texto | Es el trámite más difícil de la historia: tiene plazo, pide documentos y depende de la respuesta de la EPS. |

Siete pasos en una lista ordenada. Cada paso: número en un círculo de 32 (`--tinta`, texto blanco), título 3, texto y su captura recortada debajo (radio 16, borde 0,5, ancho máximo 390). Las capturas de esta sección ya vienen recortadas: no se recortan con CSS.

| Paso | Título | Texto | Captura(s) |
| --- | --- | --- | --- |
| 1 | Leo la orden. | Antes de agendar, la EPS tiene que autorizarla. | `p1-2_orden_y_plazo_recorte.png` (una sola para los pasos 1 y 2, después del paso 2) |
| 2 | Te digo el plazo. | La EPS solo recibe órdenes de menos de un mes: hay que radicar a más tardar mañana. | (la de arriba) |
| 3 | Reúno los documentos. | La orden de cirugía, la historia clínica de oftalmología y los exámenes previos. Ya estaban en la Bóveda. | `p3_documentos.png` |
| 4 | Revisas y confirmas. | Te muestro qué voy a enviar. Nunca envío nada sin que lo revises. | `p4_revisas_y_confirmas.png` |
| 5 | Le sigo el rastro. | Radicada, en revisión, aprobada. No tienes que entrar a buscar. | `p5_radicada.png` y `p5_aprobada.png` |
| 6 | Te aviso. | Cuando la EPS responde, te llega una notificación con el siguiente paso. | `p6_notificaciones.png`, recortada a la mitad de arriba con `object-fit: cover; object-position: top` en un marco de 390 × 420 |
| 7 | Agendamos. | Eliges la fecha de la cirugía y te digo qué llevar: la autorización, la cédula de Marta, ir en ayunas y con acompañante. | `p7_fechas.png` y `p7_que_llevar.png` |

**Y si la EPS dice que no.** Un recuadro aparte después del paso 6 (fondo `--rojo-suave`, borde 1,5 `--rojo`, radio 24):
- Título 3: «¿Y si la EPS dice que no?»
- Texto: «Te digo por qué la negó y que no fue tu culpa. Te ayudo a pedir que la reconsideren.»
- Captura: `neg_negada_recorte.png`.

**Franja de cierre**, en la franja oscura, como tarjeta dentro de la hoja (radio 24, relleno 48 en escritorio y 24 en celular), texto blanco en Título 2: «La EPS sigue siendo compleja. Ahora esa complejidad la cargo yo.»

En esta sesión, la sección se ve igual en celular y escritorio: una columna centrada de ancho máximo 720. El celular fijo a un lado es de la sesión 2.

`alt` de las capturas de esta sección: describe lo que dice el mensaje en una frase (por ejemplo, «Taremi muestra los tres documentos que va a enviar a la EPS, cada uno con su chulo»).

## 6 · Confianza (`#confianza`)

Una franja de tres frases, no una sección completa. Fondo `--acento-suave`, radio 24.

| Elemento | Texto |
| --- | --- |
| Título 2 | Te muestro lo que entendí antes de hacer nada. |
| Frase 1 | Te pido permiso antes de leer tu correo. Solo busco lo que es de salud. |
| Frase 2 | Nunca envío nada sin que confirmes. Cada comprobante dice qué se envió y por dónde. |
| Frase 3 | Soy una IA. No reemplazo a tu médico. |
| Línea pequeña | Esto es un prototipo con datos de ejemplo. |

Celular: las tres frases una debajo de otra. Escritorio: en tres columnas.

## 7 · Pruébalo, comentarios y pie (`#pruebalo`)

**Probar.**
| Elemento | Texto |
| --- | --- |
| Título 1 | Pruébalo con la historia de Sonia. |
| Texto | Entras con «Iniciar sesión» y ya tienes su familia cargada. Está hecho para celular: ábrelo desde el tuyo. |
| Botón principal | Probar el prototipo → `https://taremi.vercel.app` (otra pestaña) |
| Solo en escritorio (≥ 1024) | `img/marca/qr-prototipo.svg` a 140 px junto al botón, con la leyenda «Escanéalo para abrirlo en tu celular» y `alt="Código QR que abre el prototipo de Taremi"` |

**Comentarios**, después del botón. Dos tarjetas blancas con borde (en escritorio, lado a lado).
- *Una pregunta, un toque* (etiqueta) · Título 3: «¿Qué te preocupa cuando piensas en los trámites de tu familia?» · cinco opciones en píldoras de 44: «Que se venza una orden», «Olvidar qué llevar», «Que la EPS no responda», «Tener todo en la cabeza», «Otra cosa». Son **botones de opción nativos** (`<fieldset>` con `<legend>` y `<input type="radio">`), con el círculo oculto de forma accesible y la etiqueta con forma de píldora; la elegida (`:checked`) va con relleno `--tinta` y texto blanco. Sin JS. **No se envía nada en esta sesión.**
- *Antes de irte* (etiqueta) · Título 3: «¿Qué le falta a Taremi?» · campo «Tu comentario» (área de texto, 3 líneas, marcador «Lo que cambiarías, lo que te sirvió, lo que no entendiste») · campo «Tu correo (opcional, solo si quieres respuesta)» · nota: «Lo que escribas solo lo lee Lida para mejorar el proyecto. No escribas datos de salud.» · botón «Enviar». **El botón no hace nada todavía;** deja un comentario `<!-- Sesión 3: envío -->`. Sin el selector «Persona que cuida / Diseño o reclutamiento».

**Lo que sigue.** Una sola línea en secundario: «Lo siguiente: un grupo familiar para repartir los trámites entre quienes cuidan.»

**Cierre.** El degradado sube desde abajo y la hoja termina. Aparecen la silueta grande abajo y la mascota a un lado (unos 120 px). Es la segunda y última vez que salen.

**Pie** (secundario, sobre el degradado):
- «Taremi es un proyecto de diseño UX/UI de Lida Alfonso · Bootcamp UX/UI 2026. Diseñado por mí y construido con Claude Code bajo mi dirección.»
- Enlaces: «LinkedIn» → `https://www.linkedin.com/in/lida-alfonso-ux-designer/` y «GitHub» → `https://github.com/lidasofialfa-code/Taremi`, los dos en otra pestaña.

## `<head>`

- `<title>Taremi · Te ayudo con los trámites de salud de tu familia</title>`
- `<meta name="description" content="Prototipo de diseño UX/UI: un asistente que reúne las órdenes, citas y autorizaciones de tu familia y hace el trámite contigo.">`
- `viewport` con `width=device-width, initial-scale=1`. Fuentes de Google con `preconnect`.
- Sin etiquetas de vista previa social ni analítica: son de la sesión 3.

## Criterios de aceptación

- [ ] A 390 de ancho no hay desbordes horizontales ni texto cortado, y el título de la portada entra en tres líneas o menos.
- [ ] A 1280 de ancho la portada respeta la retícula (contenido a la izquierda, papeles y silueta a la derecha) y la sección 3 muestra los cuatro celulares en fila.
- [ ] Todos los enlaces internos llegan a su sección; los externos abren en otra pestaña.
- [ ] Las pestañas de la sección 3 funcionan con toque y con teclado.
- [ ] Cada captura tiene `alt`; hay un solo `<h1>`; contraste AA en todo el texto, incluido el de las tarjetas con tinte y las etiquetas en `--teal`.
- [ ] No aparecen «Compensar», fechas de calendario ni la palabra «Simular» en el texto de la página (dentro de las capturas sí, y está bien).
- [ ] Sin errores en la consola.

## Al terminar

- Entrada en `docs/Handoff_Landing.md`.
- Commit `Landing · Brief 01: página completa sin movimiento`.
- Resumen de 5 líneas o menos.
