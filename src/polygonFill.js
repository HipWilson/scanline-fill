'use strict';

/**
 * Rellenado de polígonos por el método de SCANLINE (barrido de líneas).
 *
 * Idea del algoritmo:
 * 1. Para cada arista del polígono (que no sea horizontal) se calcula
 *    en qué rango de "y" existe, y con qué "x" cruza cada scanline
 *    (usando el inverso de la pendiente: dx/dy).
 * 2. Para cada línea horizontal (scanline) del área a dibujar, se
 *    calculan todas las intersecciones de las aristas con esa línea.
 * 3. Se ordenan las intersecciones por x, y se rellenan los píxeles
 *    entre pares consecutivos: (x0,x1), (x2,x3), (x4,x5)...
 *    Esta es la "regla par-impar" (even-odd rule).
 *
 * ¿Por qué esto resuelve el agujero del Polígono 4 (Polígono 5)?
 * Si se le pasan VARIOS contornos juntos (el contorno exterior +
 * el contorno del agujero) a la misma pasada de scanline, sus
 * intersecciones se mezclan y ordenan todas juntas en cada línea.
 * Al rellenar por pares consecutivos, la región del agujero queda
 * automáticamente sin pintar, sin necesidad de lógica especial.
 *
 * contours: arreglo de contornos, cada contorno es un arreglo de
 *           puntos [x, y]. El primer contorno normalmente es el
 *           polígono exterior, los siguientes son agujeros.
 */
function polygonFillScanline(canvas, contours, fillColor) {
  // 1. Construir la lista de aristas (edge table) de TODOS los contornos
  const edges = [];
  for (const points of contours) {
    const n = points.length;
    for (let i = 0; i < n; i++) {
      const [x0, y0] = points[i];
      const [x1, y1] = points[(i + 1) % n];
      if (y0 === y1) continue; // ignorar aristas horizontales
      edges.push({
        yMin: Math.min(y0, y1),
        yMax: Math.max(y0, y1),
        // x en el punto de yMin
        x: y0 < y1 ? x0 : x1,
        // inverso de la pendiente: cuánto cambia x por cada unidad de y
        invSlope: (x1 - x0) / (y1 - y0),
        yStart: y0 < y1 ? y0 : y1,
      });
    }
  }

  if (edges.length === 0) return;

  const yMinTotal = Math.min(...edges.map((e) => e.yMin));
  const yMaxTotal = Math.max(...edges.map((e) => e.yMax));

  // 2. Recorrer cada scanline dentro del rango vertical del polígono
  for (let y = Math.floor(yMinTotal); y <= Math.ceil(yMaxTotal); y++) {
    const scanY = y + 0.5; // muestreamos al centro del pixel

    // 3. Encontrar todas las intersecciones de esta línea con las aristas
    const xIntersections = [];
    for (const e of edges) {
      if (scanY >= e.yMin && scanY < e.yMax) {
        const x = e.x + (scanY - e.yStart) * e.invSlope;
        xIntersections.push(x);
      }
    }

    if (xIntersections.length < 2) continue;

    // 4. Ordenar las intersecciones por x
    xIntersections.sort((a, b) => a - b);

    // 5. Rellenar entre pares consecutivos (regla par-impar)
    for (let i = 0; i + 1 < xIntersections.length; i += 2) {
      const xStart = Math.round(xIntersections[i]);
      const xEnd = Math.round(xIntersections[i + 1]);
      for (let x = xStart; x < xEnd; x++) {
        canvas.setPixel(x, y, fillColor);
      }
    }
  }
}

module.exports = { polygonFillScanline };
