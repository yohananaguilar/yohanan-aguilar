import { projects } from '../data/profile.js';

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function renderProjectCards(repositories = []) {
    return projects.map(project => {
        const fullName = `${project.owner}/${project.name}`.toLowerCase();
        const repository = repositories.find(item => item.fullName.toLowerCase() === fullName);
        const updated = repository
            ? `<p class="project-updated">Atualizado no GitHub: ${escapeHtml(new Date(repository.updatedAt).toLocaleDateString('pt-BR'))}</p>`
            : '';
        const tags = project.technologies.map(technology => `<span class="tech-tag">${escapeHtml(technology)}</span>`).join('');

        return `
            <article class="card project-card">
                <p class="project-context">${escapeHtml(project.context)}</p>
                <h2>${escapeHtml(project.title)}</h2>
                <p>${escapeHtml(project.description)}</p>
                <p class="project-detail">${escapeHtml(project.detail)}</p>
                <div>${tags}</div>
                ${updated}
                <div class="cta-group project-links">
                    <a href="https://github.com/${project.owner}/${project.name}" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-secondary">Ver código no GitHub</a>
                    ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-cyber">Acessar aplicação</a>` : ''}
                </div>
            </article>
        `;
    }).join('');
}
