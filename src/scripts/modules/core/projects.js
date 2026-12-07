import { projects } from '../data/profile.js';

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function renderProjectCards() {
    return projects.map(project => {
        const tags = project.technologies.map(technology => `<span class="tech-tag">${escapeHtml(technology)}</span>`).join('');
        // Se o arquivo não existir, a imagem é removida para não deixar um ícone quebrado no card.
        const image = project.image
            ? `<img class="project-image" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt ?? `Captura de tela de ${project.title}`)}" loading="lazy" onerror="this.remove()">`
            : '';

        return `
            <article class="card project-card">
                ${image}
                <p class="project-context">${escapeHtml(project.context)}</p>
                <h2>${escapeHtml(project.title)}</h2>
                <p>${escapeHtml(project.description)}</p>
                <p class="project-detail">${escapeHtml(project.detail)}</p>
                <div>${tags}</div>
                <div class="cta-group project-links">
                    <a href="https://github.com/${project.owner}/${project.name}" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-secondary">Ver código no GitHub</a>
                    ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-cyber">Acessar aplicação</a>` : ''}
                </div>
            </article>
        `;
    }).join('');
}
