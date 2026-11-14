Versión 5 · 14 nov 2026, 11:15 a. m.

# CLAUDE.md · Landing de Taremi

**Idioma: responde siempre en español** (conversación, planes, resúmenes, Handoff y mensajes de commit). Solo el código y los nombres de funciones van como están.

Landing de **Taremi** para compartir en LinkedIn: `conoce-taremi.vercel.app`. Taremi es un prototipo de diseño UX/UI de Lida: un asistente que ayuda a quien cuida a su familia con los trámites de salud en Colombia (EPS). La landing explica qué es en un minuto y lleva a probar el prototipo (`https://taremi.vercel.app`).

- **Lector principal:** gente del común que llega desde LinkedIn, casi siempre en el celular. Muchos han hecho un trámite de salud por alguien de su familia.
- **Lector secundario:** reclutadores y colegas de diseño, muchas veces en computador.
- **Criterio para todo:** solo entra lo que ayuda a querer abrir el prototipo y a saber qué buscar en él.

## Cómo se trabaja aquí

- **Una sesión = un brief.** Los briefs están en `briefs/`. Ejecuta solo el brief que Lida abra; lo que quede fuera de su alcance va al Handoff, no al código.
- **El brief manda** en contenido, textos y orden. Si un brief contradice este archivo, o pide algo que no está ni aquí ni en el brief, **detente y pregunta**.
- **Antes de escribir código,** responde con un plan de 10 líneas o menos y espera el OK de Lida.
- **Cuida el presupuesto:** no verifiques con capturas en bucle; Lida prueba a mano. Una revisión al final de cada parte basta.
- **Al terminar cada brief:**
  1. Agrega una entrada en `docs/Handoff_Landing.md`: qué cambió, en qué archivos, qué quedó pendiente.
  2. Haz commit (ver «Control de versiones»).
  3. Responde con un resumen de 5 líneas o menos.

## Control de versiones

- **Primer brief:** si la carpeta no es un repositorio, `git init`, rama `main`, y un commit inicial `Landing · Punto de partida` con lo que hay.
- **Al cerrar un brief:** `git add -A` y commit `Landing · <nombre del brief>: <qué cambió en una línea>`.
- **No hagas push, ni crees ramas, ni conectes remotos** salvo que el brief lo pida. La publicación en Vercel va en su propio brief, después de la revisión de Lida.

## Archivos

- `index.html`: una sola página, con una `<section id=…>` por sección.
- `styles.css`: tokens en `:root` y todos los estilos.
- `main.js`: solo lo que necesite comportamiento. Sin frameworks, sin librerías, sin paso de compilación: la página se abre con doble clic y se publica tal cual.
- `img/capturas/`: capturas reales del prototipo a 780 px de ancho (doble de 390). Su `LEEME.md` dice cuál va en cada sección. **No se editan ni se recrean en HTML.**
- `img/marca/`: `taremi-logo.svg`, `taremi-mascota.svg`, `qr-prototipo.svg` y, cuando Lida la entregue, `vista-previa.png` (1200 × 627, para LinkedIn).
- `briefs/` y `docs/`. En `docs/` están `Guia_Google_Sheets.md` (cómo se guardan los comentarios y el contrato con la landing) y `Script_Respuestas.txt` (el código que corre en la cuenta de Google de Lida).

## Reglas visuales (tokens)

Los valores salen del Sistema de diseño de la fase 12 del prototipo. **No inventes valores:** si falta uno, usa el más cercano de esta lista y anótalo en el Handoff.

**Color**
| Token | Valor | Uso |
| --- | --- | --- |
| `--tinta` | `#02171C` | Texto, acciones (botones sólidos, sin degradado) y la píldora de opción marcada, con texto blanco en negrilla (componente «Opción» del Sistema de diseño) |
| `--teal` | `#0B5C64` | Enlaces, etiquetas, trazos |
| `--turquesa` | `#53DBE8` | Mascota, selección |
| `--seleccion` | `#BAF1F6` | Elegido en piezas grandes (las pestañas de la sección 3). Las píldoras de opción no lo usan |
| `--acento-suave` | `#E3F9FB` | Tarjetas turquesa dentro de la hoja |
| `--fondo` | `#FAFBFC` | Fondo |
| `--blanco` | `#FFFFFF` | Hoja y tarjetas |
| `--superficie-suave` | `#EEF2F3` | Avisos |
| `--texto-2` | `#3F5357` | Texto secundario |
| `--rojo` · `--rojo-suave` | `#99090E` · `#FBE9EA` | Solo errores y el recuadro «la EPS dice que no» |
| `--verde` · `--verde-suave` | `#04781B` · `#DAEBDD` | Éxito |
| Personas | Sonia `#B69CFF`/`#F7F4FF` · Sofía `#FFB054`/`#FFF7EC` · Mateo `#7DB8FF`/`#F1F7FF` · Marta `#FF94B8`/`#FFECF2` | Color y tinte de cada persona |
| Resaltador | Sofía `rgba(255,176,84,.55)` · Mateo `rgba(125,184,255,.55)` · Marta `rgba(255,148,184,.55)` | Solo el monólogo de la sección 2 |

- **Sin morado en la marca:** el lila es de Sonia, no de Taremi.
- **Degradado de fondo:** `radial-gradient(90% 38% at 100% 0%, rgba(143,200,245,.32) 0%, rgba(143,200,245,0) 70%), linear-gradient(180deg,#BAF1F6 0%,#D6F6F9 20%,#FAFBFC 46%)`.
- **Silueta:** el camino `M100 26C130 24 166 48 170 86C174 130 148 172 104 178C60 184 26 154 20 110C15 64 52 30 100 26Z` (viewBox 0 0 200 200), con degradado horizontal `#53DBE8 0 % → #8FC8F5 60 % → #0B5C64 100 %` y opacidad .7, girada −18°. Sale solo dos veces: portada y cierre.
- **Tinte de tarjeta:** `linear-gradient(120deg, <tinte> 0%, <tinte> 18%, #FFFFFF 72%)`.
- **Franja oscura:** `linear-gradient(135deg,#0B5C64 0%,#02171C 100%)`, una sola vez en la página, como tarjeta dentro de la hoja.

**Tipografía:** Outfit 700 solo en títulos; Figtree 400 y 700 en todo lo demás (Google Fonts, `display=swap`).
| Estilo | Celular (base) | Escritorio (≥ 1024) |
| --- | --- | --- |
| Display (título de la portada) | Outfit 40/44 | Outfit 72/76 |
| Título 1 | Outfit 32/38 | Outfit 56/62 |
| Título 2 | Outfit 28/34 | Outfit 40/46 |
| Título 3 | Figtree 700 20/26 | Figtree 700 24/30 |
| Cuerpo | Figtree 18/28 | Figtree 18/28 |
| Secundario | Figtree 16/24 | Figtree 16/24 |
| Etiqueta | Figtree 700 13/18, mayúsculas, espaciado .08em, en `--teal` | 14/20 |

**Medidas:** espacios 4 · 8 · 12 · 16 · 24 dentro de los componentes; 32 · 48 · 64 · 96 · 128 entre secciones. Radios 8 · 16 · 24 y píldora, más tres con nombre propio: 4 los papeles, 32 la hoja y 40 el marco del celular. Bordes 0,5 px `rgba(2,23,28,.12)` en reposo y 1,5 px al elegir. **Sombra solo en lo que flota** (la hoja, los celulares, los papeles, la barra al bajar): `0 12px 28px rgba(3,14,27,.10)`. Todo lo demás, borde sin sombra.

**Retícula:** se diseña primero a 390 px. Ancho máximo 1200, márgenes 16 en celular y 96 en escritorio. Cortes en 768 y 1024.

**Movimiento:** 100 · 200 · 300 ms; curva normal `cubic-bezier(.2,0,0,1)` y enfática `cubic-bezier(.23,1,.32,1)`. Solo `opacity` y `transform`. Dos excepciones con nombre propio: la entrada de la silueta dura 700 ms, y el resaltador del monólogo anima `background-size` (es texto que salta de línea: no se puede hacer con `transform`). Con `prefers-reduced-motion`, cada pieza en su estado final, sin animar.

**Celulares:** las capturas van dentro de un marco simple (radio 40, borde 0,5, fondo blanco, sombra flotante), nunca dentro de un dibujo de un teléfono real.

## Accesibilidad (no negociable)

- Contraste WCAG AA en todo. Áreas táctiles de 44 px o más.
- `<html lang="es">`, un solo `<h1>`, títulos en orden, `alt` descriptivo en cada captura (qué se ve, en una frase).
- Todo se puede usar con teclado y con foco visible: anillo `0 0 0 3px rgba(83,219,232,.45)`.
- Nada de alturas fijas en texto: `min-height`, no `height`.

## Voz y copy

- Taremi habla en **primera persona singular y de tú**, sin marcas de género. Unas 12 palabras por frase; una idea por frase.
- **«Tu EPS», nunca el nombre de una EPS** en el texto de la landing (dentro de las capturas puede salir Compensar: es el prototipo).
- **Plazos, no fechas** en el texto de la landing («vence en 4 días», no «vence el 10 de noviembre»).
- Nunca promete lo que el prototipo no hace. La palabra «Simular» no aparece en la landing.
- Se usan los textos del brief tal cual. Si uno no cabe o suena mal, se pregunta; no se reescribe.

## Prohibido

- Íconos de tiendas de apps, fotos de stock, pantallas de carga.
- Botones o chips de demostración.
- Otra analítica que no sea la de Vercel (entra en el Brief 03).
- Modificar `docs/Script_Respuestas.txt`: corre en la cuenta de Google de Lida y solo ella lo puede publicar. Si hace falta un cambio, se anota en el Handoff.
- Leer o modificar la carpeta del prototipo (`Taremi Fase 12`): todo lo que hace falta ya está aquí.
