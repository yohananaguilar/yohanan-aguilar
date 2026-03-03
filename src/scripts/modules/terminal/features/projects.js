// Renderização da view de projetos a partir de dados do GitHub.
import { mainDisplay, breadcrumb } from '../../core/state.js';
import { applyDecryptEffect } from '../../core/effects.js';

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
}

function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

export function renderGitHubProjectsView(repositories, username = '') {
    const cards = repositories
        .map(repository => {
            const safeName = escapeHtml(repository.name);
            const safeDescription = escapeHtml(repository.description);
            const safeLanguage = escapeHtml(repository.language);
            const safeStars = escapeHtml(repository.stars);
            const safeUpdatedAt = escapeHtml(formatDate(repository.updatedAt));
            const safeUrl = escapeHtml(repository.htmlUrl);

            return `
            <div class="card">
                <h3>${safeName}</h3>
                <p style="color: var(--text-muted); font-size: 0.92rem;">${safeDescription}</p>
                <div style="margin-top: 14px; display: flex; gap: 8px; flex-wrap: wrap;">
                    <span class="tech-tag">${safeLanguage}</span>
                    <span class="tech-tag">★ ${safeStars}</span>
                    <span class="tech-tag">Atualizado: ${safeUpdatedAt}</span>
                </div>
                <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn-cyber" style="padding: 8px 15px; font-size: 0.8rem; margin-top: 15px;">Abrir Repositório</a>
            </div>
        `;
        })
        .join('');

    const gridContent = cards || `
        <div class="card">
            <h3>Nenhum repositório público encontrado</h3>
            <p style="color: var(--text-muted); font-size: 0.92rem;">
                O perfil consultado não retornou repositórios públicos no momento.
            </p>
            <p style="color: var(--text-muted); font-size: 0.88rem; margin-top: 10px;">
                Você pode ajustar o usuário com <span class="highlight">ghuser &lt;usuario&gt;</span>.
            </p>
        </div>
    `;

    mainDisplay.style.opacity = 0;
    mainDisplay.style.transform = 'translateY(6px)';

    setTimeout(() => {
        const safeUsername = escapeHtml(username);
        mainDisplay.innerHTML = `
            <h1 class="view-title decrypt-effect" data-value="Projetos do GitHub">Projetos do GitHub</h1>
            <p class="view-text">Repositórios carregados automaticamente da API do GitHub${safeUsername ? ` para <span class="highlight">${safeUsername}</span>` : ''}.</p>
            <div class="grid">${gridContent}</div>
        `;
        breadcrumb.innerText = '/root/projects';
        mainDisplay.style.opacity = 1;
        mainDisplay.style.transform = 'translateY(0)';
        applyDecryptEffect();
    }, 180);
}
