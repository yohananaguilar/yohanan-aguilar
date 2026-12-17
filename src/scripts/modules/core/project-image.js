// Imagem responsiva de projeto: WebP 480/960 com JPEG de reserva (gerados por tools/optimize-image.mjs).
import { escapeHtml } from './html.js';

const IMAGE_SIZES = '(max-width: 900px) 90vw, 480px';

// `project.image` é o caminho base, sem sufixo nem extensão (ex.: 'assets/projects/logcoach').
// Imagem ausente é removida pelo roteador (core/router.js).
export function renderProjectImage(project) {
    if (!project.image) return '';

    const base = escapeHtml(project.image);
    const alt = escapeHtml(project.imageAlt ?? `Captura de tela de ${project.title}`);

    return `
        <picture>
            <source type="image/webp" srcset="${base}-480.webp 480w, ${base}-960.webp 960w" sizes="${IMAGE_SIZES}">
            <img class="project-image" src="${base}-960.jpg" alt="${alt}" width="960" height="540" loading="lazy" decoding="async">
        </picture>`;
}
