Versión 1 · 12 nov 2026, 1:50 p. m.

# Brief 02b · Correcciones de la revisión del Brief 02

Objetivo: cuatro arreglos encontrados al probar el Brief 02 en un navegador de verdad (Chrome sin pantalla, scroll paso a paso, a 390 y a 1280). Nada nuevo: solo corregir.
Alcance: `styles.css` y, si hace falta, `main.js` e `index.html`. No se tocan textos ni capturas.

## 1 · El celular fijo tapa la franja oscura (sección 5, ≥ 1024) · error

**Qué pasa:** a 1280, al llegar al final de los pasos, el marco fijo sigue pegado y queda encima de la franja «La EPS sigue siendo compleja. Ahora esa complejidad la cargo yo.»: tapa la primera mitad de la frase. Incumple un criterio del Brief 02.
**Qué debe pasar:** el marco deja de estar fijo cuando termina el último paso y sube con la página. La franja se lee completa y nunca queda nada encima.
**Pista:** un elemento `sticky` solo se queda pegado dentro de su contenedor. El marco y los pasos deben ir en un contenedor propio que termine con el paso 7. La franja va fuera de ese contenedor, debajo.

## 2 · Los papeles de la portada se tapan el texto (por debajo de 1024)

**Qué pasa:** a 390, los papeles de la derecha caen encima del texto de los de la izquierda: se lee «Autorización de servicios · Cirugí» y «Resultado · Pe». Parece un error, no un desorden a propósito.
**Qué debe pasar:** los papeles se montan, pero **cada papel deja leer completos su origen y su contenido**. Lo que se tapa son los renglones decorativos y los bordes, nunca las palabras. Se puede lograr bajando el papel de la derecha de cada fila para que tape solo la parte de abajo del de la izquierda, y achicando un poco el ancho (entre 54 y 58 %). El alto total sigue en 320 px o menos.

## 3 · Los papeles en dos filas también entre 768 y 1023

Quedó pendiente en el Handoff: entre 768 y 1023 los papeles siguen uno debajo del otro y la portada se alarga. Aplica el mismo arreglo de dos filas de dos hasta 1023. Desde 1024 la portada sigue en dos columnas, como ahora.

## 4 · La barra sólida un instante al cargar

Quedó pendiente en el Handoff. El estado que trae el CSS desde el principio debe ser el de **arriba de la página** (transparente). `main.js` lo pasa a sólido apenas corre si la página no está arriba (por ejemplo, al recargar a mitad de página). Así no hay parpadeo en la carga normal, que siempre empieza arriba.

## Lo que ya funciona y no se toca

El resaltador que avanza y se deshace, los papeles que entran al celular de Inicio, el cambio de captura del celular fijo en los pasos 1, 5, 6 y 7, la mascota del cierre descansando con las «z», la barra que no se esconde sobre la portada y el movimiento reducido (todo en su estado final) se comprobaron y están bien.

## Criterios de aceptación

- [ ] A 1280, bajando por toda la sección 5, la franja oscura se lee completa en todo momento.
- [ ] A 390 y a 800, cada papel de la portada deja leer completos su origen y su contenido; la portada sigue sin desborde horizontal y los papeles miden 320 px o menos.
- [ ] Al cargar la página arriba, la barra aparece transparente desde el primer cuadro.
- [ ] Sin errores en la consola.

## Al terminar

- Entrada en `docs/Handoff_Landing.md`.
- Commit `Landing · Brief 02b: correcciones de la revisión`.
- Resumen de 5 líneas o menos.
