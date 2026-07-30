# Rellenado de Polígonos - Algoritmo de Scanline

Laboratorio: rellenar polígonos de más de 4 puntos (incluyendo un
polígono con un agujero) usando el **algoritmo de scanline
(barrido de líneas)**, implementado desde cero sin usar funciones
de "fill" de ninguna librería gráfica.

## ¿Cómo funciona el algoritmo? (`src/polygonFill.js`)

1. Se construye una **tabla de aristas**: por cada arista no
   horizontal del polígono se guarda en qué rango de `y` existe,
   y el valor de `x` donde cruza cada línea horizontal (usando el
   inverso de la pendiente `dx/dy`).
2. Para cada línea horizontal (`scanline`) dentro del rango
   vertical del polígono, se calculan **todas las intersecciones**
   de las aristas con esa línea.
3. Las intersecciones se **ordenan por x**.
4. Se rellenan los píxeles **entre pares consecutivos** de
   intersecciones: `(x0,x1)`, `(x2,x3)`, `(x4,x5)`... Esta es la
   regla par-impar (*even-odd rule*).

### El agujero (Polígono 5 dentro del Polígono 4)

Al Polígono 4 y al Polígono 5 se les pasa **su contorno juntos** a
una misma pasada del algoritmo. Las intersecciones de ambos
contornos se mezclan y ordenan en cada scanline, así que al
rellenar por pares consecutivos, la zona del agujero queda
automáticamente sin pintar — sin necesitar lógica adicional de
"resta" de polígonos.

## Estructura del proyecto

```
src/
  canvas.js       -> framebuffer en memoria + dibujo de líneas (Bresenham)
  polygonFill.js  -> algoritmo de scanline fill
  main.js         -> define los polígonos del laboratorio y genera output/out.png
output/
  out.png         -> imagen resultado (se genera al correr el programa)
```

## Cómo correrlo

```bash
npm install
npm start
```

Esto genera `output/out.png` con los 5 polígonos:

| Polígono | Color de relleno | Color de línea |
|---|---|---|
| Polígono 1 | Rojo | Rojo oscuro |
| Polígono 2 | Verde | Verde oscuro |
| Polígono 3 | Azul | Azul oscuro |
| Polígono 4 (con agujero del Polígono 5) | Amarillo | Café oscuro |

## Autor

Wilson (HipWilson)
