'use strict';

/**
 * Framebuffer simple en memoria (RGB) sobre el que dibujamos.
 * No usamos ninguna función de "fill" de una librería: todo el
 * rellenado de polígonos se hace pixel por pixel con nuestro propio
 * algoritmo de scanline (ver polygonFill.js).
 */
class Canvas {
  constructor(width, height, backgroundColor = [255, 255, 255]) {
    this.width = width;
    this.height = height;
    this.data = new Uint8ClampedArray(width * height * 3);
    this.clear(backgroundColor);
  }

  clear([r, g, b]) {
    for (let i = 0; i < this.data.length; i += 3) {
      this.data[i] = r;
      this.data[i + 1] = g;
      this.data[i + 2] = b;
    }
  }

  setPixel(x, y, [r, g, b]) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
    const idx = (y * this.width + x) * 3;
    this.data[idx] = r;
    this.data[idx + 1] = g;
    this.data[idx + 2] = b;
  }

  // Algoritmo de Bresenham para dibujar el contorno (línea) del polígono
  drawLine(x0, y0, x1, y1, color) {
    x0 = Math.round(x0); y0 = Math.round(y0);
    x1 = Math.round(x1); y1 = Math.round(y1);

    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;

    let x = x0, y = y0;
    while (true) {
      this.setPixel(x, y, color);
      if (x === x1 && y === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x += sx; }
      if (e2 <= dx) { err += dx; y += sy; }
    }
  }

  drawPolyline(points, color, closed = true) {
    const n = points.length;
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = points[i];
      const p1 = points[(i + 1) % n];
      this.drawLine(p0[0], p0[1], p1[0], p1[1], color);
    }
  }
}

module.exports = { Canvas };
