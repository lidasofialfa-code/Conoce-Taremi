Versión 1 · 30 nov 2026, 10:30 a. m.

# docs/lienzo · la referencia visual de la landing

Copia de la página «La landing» del lienzo «Portada · landing de Taremi», hecha el **30 nov 2026**. Son los diseños elegidos; las versiones descartadas no están aquí ni se usan.

**Si Lida cambia algo en el lienzo después de esta fecha, esta copia queda vieja:** se refresca antes del siguiente brief. Si un archivo de aquí contradice al brief, manda el brief.

## Cómo leer estos archivos

- Están en el formato del lienzo, no se abren en el navegador. Son referencia de **diseño**: estructura, textos, medidas, colores y estados. Se traducen a `index.html`, `styles.css` y `main.js`; no se copia su código.
- Lo que está entre `{{ … }}` sale de `renderVals()` en el `<script>` del final: ahí están los datos y la lógica de cada estado.
- `data-props` (en la etiqueta `<script>` del final) trae los controles del lienzo. Sus valores `default` son los que dejó Lida.
- `/_blob/8a0efb9c94b88b6f34f50c0d8ed0fa01` = `img/marca/qr-prototipo.svg`. `/_blob/e01e00802d7f0cee6b7892d214444095` = `img/marca/taremi-logo.svg`.
- Los archivos `-celular` son la misma sección a 390 px; los demás, a 1280 px.
- Hay valores que son del dibujo y no de la página: anchos fijos en px, posiciones arrastradas a mano y datos de ejemplo. El brief dice cómo pasarlos a la retícula.

## Qué archivo es de qué sección

| Sección | Computador | Celular | Notas |
| --- | --- | --- | --- |
| 1 · Portada | `C.dc.html` | `C-celular.dc.html` | La bola: computador `olaX` 660, `olaY` −230, `olaTam` 990; celular 150, −100, 420 |
| 2 · El problema | `S2-2.dc.html` | `S2-2-celular.dc.html` | `Papeles-1.dc.html`: cómo se ve cada papel del desorden. El botón «Repetir» es solo del lienzo |
| 3 · Qué hago contigo | `S3-B2.dc.html` | `S3-B2-celular.dc.html` | |
| 4 · Un trámite completo | `S4-D.dc.html` | `S4-D-celular.dc.html` | |
| 5 · Pruébalo y comentarios | `S5-E.dc.html` | `S5-D-celular.dc.html` | `S5-D-volver` (al volver del prototipo) y `S5-D-enviado` / `S5-E-enviado` (después de enviar) |
| 5 · Referencias | | | `S5-D-gestos.dc.html` (los tres gestos de la mascota) y `S5-estados.dc.html` (estado presionado de la píldora y el botón) |
| Pie | Al final de `S5-E.dc.html` | Al final de `S5-D-celular.dc.html` | |
