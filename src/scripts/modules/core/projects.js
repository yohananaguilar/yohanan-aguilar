import { projects } from '../data/profile.js';
import { escapeHtml } from './html.js';
import { renderProjectImage } from './project-image.js';

// `headingLevel` mantém a hierarquia de títulos correta quando o card aparece sob um subtítulo (ex.: destaque na home).
export function renderProjectCard(project, { headingLevel = 2 } = {}) {
    const tags = project.technologies
        .map(technology => `<span class="tech-tag">${escapeHtml(technology)}</span>`)
        .join('');
    const heading = `h${headingLevel}`;

    return `
            <article class="card project-card">
                ${renderProjectImage(project)}
                <p class="project-context">${escapeHtml(project.context)}</p>
                <${heading}>${escapeHtml(project.title)}</${heading}>
                <p>${escapeHtml(project.description)}</p>
                <p class="project-detail">${escapeHtml(project.detail)}</p>
                <div>${tags}</div>
                <div class="cta-group project-links">
                    <a href="https://github.com/${project.owner}/${project.name}" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-secondary">Ver código no GitHub</a>
                    ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-cyber">Acessar aplicação</a>` : ''}
                </div>
            </article>
        `;
}

export function renderProjectCards() {
    return projects.map(project => renderProjectCard(project)).join('');
}

// Projeto marcado com `featured: true` no catálogo; sem nenhum marcado, a home não mostra a seção.
export function renderFeaturedProject() {
    const featured = projects.find(project => project.featured);
    if (!featured) return '';

    return `
        <h2 class="view-subtitle">Projeto em destaque</h2>
        <div class="featured-project">${renderProjectCard(featured, { headingLevel: 3 })}</div>
    `;
}
