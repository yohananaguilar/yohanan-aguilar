// Gera as versões otimizadas de uma imagem de projeto (16:9): WebP 480/960 e JPEG 960 de reserva.
// Uso: node tools/optimize-image.mjs <entrada> <nome> [--crop esquerda,topo,largura,altura]
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const [input, name, ...flags] = process.argv.slice(2);
if (!input || !name) {
    console.error('Uso: node tools/optimize-image.mjs <entrada> <nome> [--crop esquerda,topo,largura,altura]');
    process.exit(1);
}

const outputDirectory = fileURLToPath(new URL('../src/assets/projects/', import.meta.url));
const cropIndex = flags.indexOf('--crop');
const [left, top, width, height] = cropIndex === -1 ? [] : flags[cropIndex + 1].split(',').map(Number);

await mkdir(outputDirectory, { recursive: true });

function createPipeline() {
    const pipeline = sharp(input).rotate();
    return cropIndex === -1 ? pipeline : pipeline.extract({ left, top, width, height });
}

const FULL = { width: 960, height: 540 };
const SMALL = { width: 480, height: 270 };

await createPipeline()
    .resize({ ...FULL, fit: 'cover' })
    .webp({ quality: 80 })
    .toFile(`${outputDirectory}${name}-960.webp`);
await createPipeline()
    .resize({ ...SMALL, fit: 'cover' })
    .webp({ quality: 78 })
    .toFile(`${outputDirectory}${name}-480.webp`);
await createPipeline()
    .resize({ ...FULL, fit: 'cover' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(`${outputDirectory}${name}-960.jpg`);

console.log(`Geradas: ${name}-480.webp, ${name}-960.webp e ${name}-960.jpg em src/assets/projects/`);
