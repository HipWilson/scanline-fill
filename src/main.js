'use strict';

const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');
const { Canvas } = require('./canvas');
const { polygonFillScanline } = require('./polygonFill');

// ---------------------------------------------------------------
// Definición de los polígonos del laboratorio
// ---------------------------------------------------------------

const poligono1 = [
  [165, 380], [185, 360], [180, 330], [207, 345], [233, 330],
  [230, 360], [250, 380], [220, 385], [205, 410], [193, 383],
];

const poligono2 = [
  [321, 335], [288, 286], [339, 251], [374, 302],
];

const poligono3 = [
  [377, 249], [411, 197], [436, 249],
];

const poligono4 = [
  [413, 177], [448, 159], [502, 88], [553, 53], [535, 36], [676, 37], [660, 52],
  [750, 145], [761, 179], [672, 192], [659, 214], [615, 214], [632, 230], [580, 230],
  [597, 215], [552, 214], [517, 144], [466, 180],
];

// Agujero dentro del polígono 4 (no se pinta)
const poligono5 = [
  [682, 175], [708, 120], [735, 148], [739, 170],
];

// Color de relleno y color de línea para cada polígono
const shapes = [
  {
    name: 'Poligono 1',
    contours: [poligono1],
    outlines: [poligono1],
    fill: [231, 76, 60],   // rojo
    line: [80, 20, 15],
  },
  {
    name: 'Poligono 2',
    contours: [poligono2],
    outlines: [poligono2],
    fill: [46, 204, 113],  // verde
    line: [20, 90, 50],
  },
  {
    name: 'Poligono 3',
    contours: [poligono3],
    outlines: [poligono3],
    fill: [52, 152, 219],  // azul
    line: [20, 60, 90],
  },
  {
    name: 'Poligono 4 (con agujero Poligono 5)',
    contours: [poligono4, poligono5], // se pasan juntos -> el hueco se genera solo
    outlines: [poligono4, poligono5], // dibujamos el contorno de ambos
    fill: [241, 196, 15],  // amarillo
    line: [120, 95, 5],
  },
];

// ---------------------------------------------------------------
// Render
// ---------------------------------------------------------------

const WIDTH = 800;
const HEIGHT = 460;
const BACKGROUND = [255, 255, 255];

const canvas = new Canvas(WIDTH, HEIGHT, BACKGROUND);

for (const shape of shapes) {
  // 1. Rellenar con nuestro algoritmo de scanline
  polygonFillScanline(canvas, shape.contours, shape.fill);
  // 2. Dibujar el contorno (línea) encima del relleno
  for (const outline of shape.outlines) {
    canvas.drawPolyline(outline, shape.line, true);
  }
}

// ---------------------------------------------------------------
// Exportar a out.png
// ---------------------------------------------------------------

const png = new PNG({ width: WIDTH, height: HEIGHT });
for (let y = 0; y < HEIGHT; y++) {
  for (let x = 0; x < WIDTH; x++) {
    const srcIdx = (y * WIDTH + x) * 3;
    const dstIdx = (y * WIDTH + x) * 4;
    png.data[dstIdx] = canvas.data[srcIdx];
    png.data[dstIdx + 1] = canvas.data[srcIdx + 1];
    png.data[dstIdx + 2] = canvas.data[srcIdx + 2];
    png.data[dstIdx + 3] = 255;
  }
}

const outDir = path.join(__dirname, '..', 'output');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'out.png');

png.pack().pipe(fs.createWriteStream(outPath)).on('finish', () => {
  console.log('Imagen generada en:', outPath);
});
