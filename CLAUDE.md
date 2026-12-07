Versión 6.4 · 6 dic 2026, 11:30 p. m.

# CLAUDE.md · Landing de Taremi

**Idioma: responde siempre en español** (conversación, planes, resúmenes, Handoff y mensajes de commit). Solo el código y los nombres de funciones van como están.

Landing de **Taremi** para compartir en LinkedIn: `conocetaremi.vercel.app` (sin guion; `conoce-taremi` no existe). Taremi es un prototipo de diseño UX/UI de Lida: un asistente que ayuda a quien cuida a su familia con los trámites de salud en Colombia (EPS). La landing lleva a probar el prototipo (`https://taremi.vercel.app`).

- **Dos objetivos del mismo peso:** que la gente quiera abrir el prototipo, y que la landing muestre que Lida diseña y construye landings (es su primer paso antes del portafolio). El oficio visual cuenta, sin quitarle claridad al lector.
- **Lector principal:** gente del común que llega desde LinkedIn, casi siempre en el celular (Chrome de Android y el navegador de LinkedIn). Muchos han hecho un trámite de salud por alguien de su familia.
- **Lector secundario:** reclutadores y colegas de diseño, muchas veces en computador.
- **Criterio para todo:** solo entra lo que ayuda a querer abrir el prototipo y a saber qué buscar en él.

## Qué manda

1. **El brief abierto**, en contenido, textos y orden.
2. **`docs/lienzo/`**: la copia de los diseños elegidos (la página «La landing» del lienzo de Lida), en computador y en celular. Su `LEEME.md` dice qué archivo es de qué sección.
3. **Este archivo**: reglas, tokens y voz.

Las decisiones de cada sección viven en el doc «Taremi · estado de la landing», en claude.ai; tú no lo puedes abrir, así que el brief trae lo que necesitas de él.

El lienzo es referencia de **diseño**, no de código: sus marcos están hechos en otro formato (componentes con `renderVals`, `sc-if`, estilos en línea y controles de Tweaks). Se traduce a `index.html`, `styles.css` y `main.js`; no se copia. Los valores sueltos que salen del lienzo (un ancho en px, una posición) se pasan a la retícula y a los tokens, y se anotan en el Handoff. Los datos de ejemplo del lienzo (por ejemplo, el contenido de «Esto le pasé») no se copian: son lo que la página arma con datos reales.

Si el brief, el lienzo, el doc o este archivo se contradicen, o algo no está en ninguno, **detente y pregunta**.

## Cómo se trabaja aquí

- **Una sesión = un brief.** Los briefs están en `briefs/`. Ejecuta solo el brief que Lida abra; lo que quede fuera de su alcance va al Handoff, no al código.
- **Versiones:** cada brief y este archivo llevan su versión en la primera línea. Antes de leer, comprueba que coincida con la que dice el mensaje de Lida; si no coincide, dilo y no sigas.
- **Antes de escribir código,** responde con un plan de 10 líneas o menos y espera el OK de Lida.
- **Cuida el presupuesto:** no verifiques con capturas en bucle; Lida prueba a mano. Una revisión al final de cada parte basta.
- **Al terminar cada brief:**
  1. Agrega una entrada en `docs/Handoff_Landing.md`: qué cambió, en qué archivos, qué quedó pendiente.
  2. Haz commit (ver «Control de versiones»).
  3. Responde con un resumen de 5 líneas o menos.

## Control de versiones

- La carpeta es un repositorio (rama `main`). **Al cerrar un brief:** `git add -A` y commit `Landing · <nombre del brief>: <qué cambió en una línea>`.
- **No hagas push, ni crees ramas, ni conectes remotos** salvo que el brief lo pida. La publicación en Vercel va en su propio brief, después de la revisión de Lida.

## Archivos

- `index.html`: una sola página, con una `<section id=…>` por sección y el `<footer>`.
- `styles.css`: tokens en `:root` y todos los estilos.
- `main.js`: solo lo que necesite comportamiento. Sin frameworks, sin librerías, sin paso de compilación: la página se abre con doble clic y se publica tal cual.
- `img/marca/`: `taremi-logo.svg`, `taremi-mascota.svg` (también es el favicon), `qr-prototipo.svg` y, cuando Lida la entregue, `vista-previa.png` (1200 × 627, para LinkedIn; se hace en el lienzo).
- `img/capturas/`: capturas de la versión anterior. **La página nueva no las usa:** los fragmentos de interfaz se hacen en HTML (ver «Fragmentos de interfaz»).
- `docs/lienzo/`: la referencia visual (ver «Qué manda»).
- `docs/version-anterior/`: el `index.html`, `styles.css` y `main.js` de la página vieja, guardados en el Brief 04 para consultar (la lógica del formulario sale de ahí). No se enlazan desde la página.
- `briefs/` y `docs/`. En `docs/` están `Guia_Google_Sheets.md` (cómo se guardan los comentarios y el contrato con la landing), `Script_Respuestas.txt` (el código que corre en la cuenta de Google de Lida) y `Handoff_Landing.md`.

## La página: cinco secciones y el pie

1. **Portada:** título y Taremi conversando, con una fila real de Inicio que rota entre tres momentos (cirugía de Marta, Losartán, control de Sofía).
2. **El problema:** el monólogo de Sonia y los papeles que llegan por medios distintos y se ordenan en filas de Inicio.
3. **Qué hago contigo:** cuatro tarjetas con fragmentos de interfaz (2 × 2 en computador, carrusel en celular).
4. **Un trámite completo:** la autorización de Marta en seis pasos (hilo con lista en computador, línea de tiempo en celular).
5. **Pruébalo y comentarios:** el botón y el QR para probar, y el formulario con la mascota.
6. **Pie:** créditos, LinkedIn y GitHub.

Las secciones 4 y 5 tienen **dos maquetas según el ancho** (computador desde 1024 px y celular por debajo); el lienzo trae las dos.

## Reglas visuales (tokens)

Los valores salen del Sistema de diseño de la fase 12 del prototipo. **No inventes valores:** si falta uno, usa el más cercano de esta lista y anótalo en el Handoff.

**Color**
| Token | Valor | Uso |
| --- | --- | --- |
| `--tinta` | `#02171C` | Texto, acciones (botones sólidos, sin degradado) y la píldora de opción marcada, con texto blanco en negrilla |
| `--teal` | `#0B5C64` | Enlaces, etiquetas, trazos y el estado presionado de lo sólido |
| `--turquesa` | `#53DBE8` | Mascota, selección |
| `--seleccion` | `#BAF1F6` | Burbujas de la persona en los hilos y piezas grandes elegidas. Las píldoras de opción no lo usan |
| `--acento-suave` | `#E3F9FB` | Tarjetas turquesa y el estado presionado de lo claro |
| `--hilo` | `#EDF3F6` | Fondo de los hilos de la app: tarjetas de la sección 3 y franja de la sección 4 |
| `--fondo` | `#FAFBFC` | Fondo |
| `--blanco` | `#FFFFFF` | Tarjetas y burbujas de Taremi |
| `--superficie-suave` | `#EEF2F3` | Avisos |
| `--texto-2` | `#3F5357` | Texto secundario |
| `--rojo` · `--rojo-suave` | `#99090E` · `#FBE9EA` | Solo errores, la etiqueta «Urgente» y las respuestas negativas de la EPS |
| `--verde` · `--verde-suave` | `#04781B` · `#DAEBDD` | Éxito |
| `--pendiente` · `--pendiente-texto` | `#FCEFC7` · `#5C4300` | Etiqueta «Pendiente» de las filas de Inicio |
| Personas | Sonia `#B69CFF`/`#F7F4FF` · Sofía `#FFB054`/`#FFF7EC` · Mateo `#7DB8FF`/`#F1F7FF` · Marta `#FF94B8`/`#FFECF2` | Color y tinte de cada persona |
| Resaltador | Sofía `rgba(255,176,84,.55)` · Mateo `rgba(125,184,255,.55)` · Marta `rgba(255,148,184,.55)` | Solo el monólogo de la sección 2 |

- **Sin morado en la marca:** el lila es de Sonia, no de Taremi.
- **Degradado de fondo de la portada:** en computador, `linear-gradient(180deg,#BAF1F6 0%,#D6F6F9 30%,#FAFBFC 75%)`; **en celular se mide en px**, para que la pantalla no quede toda azul: `#BAF1F6 0px, #D6F6F9 140px, #FAFBFC 420px`. El pie usa el mismo degradado invertido (de abajo hacia arriba).
- **La bola:** el camino `M100 26C130 24 166 48 170 86C174 130 148 172 104 178C60 184 26 154 20 110C15 64 52 30 100 26Z` (viewBox 0 0 200 200), solo su lado claro (degradado horizontal `#53DBE8 → #8FC8F5`, sin el tramo teal), girada −25°, opacidad .55, grande y recortada por el borde, detrás de todo. **Sale solo dos veces: portada y pie.** Su posición y tamaño en cada ancho salen del lienzo.
- **Tinte de fila o tarjeta por persona:** `linear-gradient(120deg, <tinte> 0%, <tinte> 18%, #FFFFFF 72%)`.

**Tipografía:** Outfit 700 solo en títulos; Figtree 400 y 700 en todo lo demás (Google Fonts, `display=swap`).
| Estilo | Celular (base) | Escritorio (≥ 1024) |
| --- | --- | --- |
| Display (título de la portada) | Outfit 40/44 | Outfit 64/68 |
| Título 1 | Outfit 32/38 | Outfit 56/62 |
| Monólogo de la sección 2 | Outfit 24/36 | Outfit 36/48 |
| Título 3 | Figtree 700 20/26 | Figtree 700 24/30 |
| Cuerpo | Figtree 18/28 | Figtree 18/28 |
| Secundario | Figtree 16/24 | Figtree 16/24 |
| Etiqueta | Figtree 700 13/18, mayúsculas, espaciado .08em, en `--teal` | 14/20 |

**Medidas:** espacios 4 · 8 · 12 · 16 · 24 dentro de los componentes; 32 · 48 · 64 · 96 · 128 entre secciones. Radios 8 · 16 · 24 y píldora; las tarjetas de la sección 3 van a 32 en computador y 24 en celular. Burbujas de Taremi: radio `16 16 16 4`; de la persona: `16 16 4 16`. Bordes 0,5 px `rgba(2,23,28,.12)` en reposo y 1,5 px al elegir. **Sombra solo en lo que flota** (filas de Inicio, burbujas de los hilos, papeles, la barra al bajar): `0 12px 28px rgba(3,14,27,.10)`. Todo lo demás, borde sin sombra.

**Retícula:** se diseña primero a 390 px. Ancho máximo 1200, márgenes 16 en celular y 96 en escritorio. Cortes en 768 y 1024. Ningún ancho fijo en px que no quepa en 390.

**Alto de la pantalla:** en computador, la página también se prueba en ventanas bajas: **1440 × 730** (portátil 16:10 con la escala de Windows al 200 % y barra de marcadores) y **1366 × 650** (portátil común de 1366 × 768). Ahí no puede quedar nada importante debajo de la barra ni fuera de la pantalla: ni un botón de acción ni lo que la animación está mostrando en ese momento. Lo que dependa del alto se ajusta con `@media (min-width: 1024px) and (max-height: …)` o con medidas en `svh`, no cambiando el diseño de las pantallas altas.

**Movimiento:** 100 · 200 · 300 ms; curva normal `cubic-bezier(.2,0,0,1)` y enfática `cubic-bezier(.23,1,.32,1)`. Solo `opacity` y `transform`, con dos excepciones: el resaltador del monólogo anima `background-size` (es texto que salta de línea) y un botón que se recoge puede animar su alto. Lo que dependa del scroll se dispara por scroll, no por tiempo. Con `prefers-reduced-motion`, cada pieza en su estado final, sin animar. La pasada de animaciones de toda la página va en su propio brief.

## Componentes propios de la landing

- **Estado presionado** (vale para toda la landing y se va a llevar a la app): mientras el dedo o el clic está encima, lo claro (píldora sin marcar, botón con borde) pasa a `--acento-suave` y lo sólido en tinta (botón, píldora marcada) pasa a `--teal`. Escala .96 en píldoras y .97 en botones, en 100 ms con la curva normal. Con movimiento reducido cambia solo el color. El fondo al pasar el cursor (`--acento-suave`) sale solo con mouse: `@media (hover: hover) and (pointer: fine)`.
- **Píldora de opción** (componente «Opción» del Sistema de diseño): 36 de alto a la vista y 44 al toque, relleno 0 16, borde 0,5 en tinta al 50 %, Figtree 400. Lleva un «+» antes del texto, que cambia a «✓» al marcarla (el ícono va `aria-hidden`; el estado lo anuncia `aria-pressed`); marcada, en tinta con texto blanco en 700. El «+» y el «✓» son solo de la landing: el componente «Opción» del prototipo no cambia.
- **Pestañas de texto con raya** (la rama «¿Y si tu EPS dice que no, o no responde?» de la sección 4): fuera del Sistema de diseño. Funcionan como pestañas de verdad: flechas del teclado, `role="tab"` y la elegida anunciada al lector de pantalla. Raya de 3 px en tinta bajo la elegida.
- **Barra superior:** en celular arranca solo con el logo; «Probar el prototipo» aparece en la barra cuando el botón de la portada sale de la pantalla, y se va al volver arriba. En computador el botón de la barra se ve desde el inicio. Al volver del prototipo, si la tarjeta de comentarios no está a la vista, el botón de la barra cambia por el enlace «¿Me cuentas qué te pareció?» (lleva a `#comentarios`); se va cuando la tarjeta se ve o cuando se envía el formulario.

## Fragmentos de interfaz

- Se hacen en **HTML**, no con capturas. Se simplifican, pero **no se inventan**: mismos componentes, estados y textos de botones que el prototipo.
- De cada mensaje quedan el dato (plazo o estado) y lo que hace Taremi. Salen las explicaciones, los nombres de médicos, sedes y farmacias, el nombre de la EPS, las fechas y los comprobantes.
- Se recortan por el borde de su tarjeta y no se escalan.
- Van ocultos para el lector de pantalla (`aria-hidden="true"`): la frase de cada tarjeta lleva el sentido.

## La mascota

- **Nunca dos mascotas a la vista.**
- Gestos: calma, hola (saluda una vez, 1,2 s), celebra (dos brazos arriba, ojos felices, dos saltos). La mascota es un personaje, no un botón: sin foco ni rol.
- Al lado de una burbuja de Taremi mide 56 px. En el pie no hay mascota.
- En la sección 5 hay una sola, en la burbuja del formulario, que cambia de gesto y de frase en su sitio: calma al llegar, hola al volver del prototipo, celebra al enviar.

## Formulario (sección 5)

- Las preguntas, los campos y la conexión a la hoja de Google **no cambian**: el contrato está en `docs/Guia_Google_Sheets.md`, y la dirección `/exec` y la lógica de envío se toman tal cual del `main.js` actual. El envío va sin encabezados y la mascota celebra solo con `ok: true`.
- Los `value` de las píldoras son el texto que llega a la hoja: no se cambian sin avisar a Lida.
- Los avisos vacíos siguen en la página (sin `display: none`) para que el lector de pantalla los anuncie.
- El regreso desde el prototipo se reconoce con una marca en `sessionStorage` que se guarda al tocar «Probar el prototipo». Funciona igual si el prototipo abrió en otra pestaña o en la misma.

## Accesibilidad (no negociable)

- Contraste WCAG AA en todo. Áreas táctiles de 44 px o más.
- `<html lang="es">`, un solo `<h1>`, títulos en orden.
- Todo se puede usar con teclado y con foco visible: `--foco: 0 0 0 2px var(--fondo), 0 0 0 4px var(--teal)` por fuera, y `--foco-dentro: inset 0 0 0 2px var(--teal)` en lo que no tiene espacio alrededor (pestañas y carrusel). Todo lo que tiene su propia sombra repite su sombra antes del foco, para que no lo pise.
- Lo que cambia solo se puede detener o elegir a mano. La portada que rota va con `aria-live="off"` mientras rota sola y pasa a `"polite"` cuando la persona elige un punto. La burbuja del formulario se anuncia con `aria-live="polite"`.
- Los enlaces que abren otra pestaña lo dicen (texto oculto «se abre en otra pestaña» y la flecha ↗).
- Nada de alturas fijas en texto: `min-height`, no `height`.

## Voz y copy

- **Toda la página habla con la voz de Taremi:** primera persona singular y de tú, sin marcas de género. Lida va en tercera persona («se lo pasé a Lida», «Diseñado por Lida»). Unas 12 palabras por frase; una idea por frase.
- **«Tu EPS», nunca el nombre de una EPS.**
- **Plazos, no fechas**, en todo lo que dice Taremi. Días solo para esta semana («mañana», «en 4 días»); de ahí en adelante, semanas; y si el plazo es de un mes, más o menos un par de días, «en un mes». Lo que vence se redondea hacia abajo y lo que «se puede desde», hacia arriba. Dos excepciones: los papeles del desorden de la sección 2 llevan fechas, como un documento real, y la cirugía de la sección 4 lleva el día de la semana y la hora («Jueves · 7:00 a. m.»).
- Nunca promete lo que el prototipo no hace. La palabra «Simular» no aparece en la landing.
- Se usan los textos del brief tal cual. Si uno no cabe o suena mal, se pregunta; no se reescribe.

## Prohibido

- Íconos de tiendas de apps, fotos de stock, pantallas de carga, marcos que imiten un teléfono real.
- Botones o chips de demostración.
- Otra analítica que no sea la de Vercel.
- Modificar `docs/Script_Respuestas.txt`: corre en la cuenta de Google de Lida y solo ella lo puede publicar. Si hace falta un cambio, se anota en el Handoff.
- Leer o modificar la carpeta del prototipo (`Taremi Fase 12`): lo que hace falta está en `docs/lienzo/` y en el brief.
