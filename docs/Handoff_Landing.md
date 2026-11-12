# Handoff · Landing de Taremi

Una entrada por brief, la más reciente arriba: qué cambió, en qué archivos, qué se quitó y qué quedó pendiente.

## Brief 01 · La página completa, sin movimiento (12 nov 2026)

**Qué cambió**
- `index.html` (nuevo): `<head>` del brief, barra fija, portada con los cuatro papeles y la silueta, la hoja con las secciones 2 a 7, y el cierre con la silueta, la mascota y el pie.
- `styles.css` (nuevo): tokens de `CLAUDE.md` en `:root`, tipografía, retícula (cortes en 768 y 1024) y los estilos de todas las secciones. Sin animaciones ni transiciones.
- `main.js` (nuevo): solo las pestañas de la sección 3 (toque, flechas izquierda y derecha, Inicio y Fin). Sin JS se ven las cuatro capturas una debajo de otra.
- Repositorio creado en `main` con el commit `Landing · Punto de partida`.

**Decisiones que no estaban en el brief ni en `CLAUDE.md`**
- Botón secundario, píldoras de la sección 7 y campos del formulario: borde de 1,5 px (en `--tinta` o `--texto-2`). El borde de reposo de 0,5 px al 12 % no se distingue en un control sin relleno.
- Margen lateral de 32 px entre 768 y 1024 (`CLAUDE.md` solo define 16 y 96).
- Papeles de la portada: dos renglones decorativos en `--superficie-suave` bajo la línea de contenido.
- «Cómo entran los documentos»: las cuatro frases van como lista, cada una con su ícono, sin los puntos «·» que las separan en el brief.
- El recuadro «¿Y si la EPS dice que no?» va dentro del paso 6, al final, para no partir la lista ordenada.
- Pasos con dos capturas (5 y 7): una debajo de otra.
- Cierre: el degradado de fondo va reflejado (sube desde abajo) con los mismos valores. La hoja termina recta abajo, porque el brief solo pide radio arriba.
- El `alt` de las capturas dice «la EPS» y no nombra fechas. El de Calendario es el del brief y menciona «noviembre».

**Revisión (una pasada, a 390 y a 1280)**
- Sin desborde horizontal. El título de la portada entra en tres líneas a 390.
- A 1280: portada en dos columnas, cuatro celulares en fila, tarjetas en 3 + 2, QR visible.
- Enlaces internos con destino; externos con `target="_blank" rel="noopener"`. Un solo `<h1>`; todas las imágenes con `alt`. Sin errores en la consola.
- No se midió el contraste con una herramienta: se calculó a mano para las combinaciones de la página.
- No se probó en un celular real ni con lector de pantalla.

**Pendiente**
- Sesión 2: la barra al bajar, la silueta que se acomoda, los papeles que entran al celular, el resaltador que avanza, el celular fijo de la sección 5 y los gestos de la mascota.
- Sesión 3: envío de los comentarios (hay un `<!-- Sesión 3: envío -->` junto al botón «Enviar»; las píldoras tampoco envían nada), analítica de Vercel, vista previa de LinkedIn y publicación.
- `img/capturas/p7_agendada.png`, `s3_tu_cuenta.png`, `s3_inicio_despues.png` y `s4_losartan.png` no se usan.
