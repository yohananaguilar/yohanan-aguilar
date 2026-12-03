const projects = [
    {
        owner: 'jp4inbr',
        name: 'LogCoach',
        title: 'LogCoach',
        context: 'Projeto acadêmico em equipe',
        description: 'Aplicação que analisa logs de combate de World of Warcraft e apresenta diagnósticos em português.',
        detail: 'O projeto combina interface web, API e análise de dados do Warcraft Logs.',
        technologies: ['React', 'Python', 'FastAPI'],
        demoUrl: 'https://logcoach.vercel.app/'
    },
    {
        owner: 'yohananaguilar',
        name: 'soccer-robots',
        title: 'Robôs de futebol',
        context: 'Projeto acadêmico em equipe',
        description: 'Extensão universitária de robótica com firmware, eletrônica e robôs móveis para futebol.',
        detail: 'O repositório reúne atividades de formação, controle de motores e comunicação serial.',
        technologies: ['C++', 'ESP32', 'Robótica']
    },
    {
        owner: 'yohananaguilar',
        name: 'yohanan-aguilar',
        title: 'Portfólio SecOS',
        context: 'Projeto web',
        description: 'Portfólio interativo com interface de terminal e navegação por comandos ou atalhos.',
        detail: 'O projeto utiliza módulos JavaScript, temas e integração com a API do GitHub.',
        technologies: ['JavaScript', 'HTML', 'CSS']
    },
    {
        owner: 'yohananaguilar',
        name: 'projeto-android',
        title: 'História do Android',
        context: 'Projeto de curso',
        description: 'Página sobre a história do mascote Android, desenvolvida como desafio de HTML e CSS do Curso em Vídeo.',
        detail: 'O projeto apresenta conteúdo em formato de artigo com imagens e vídeo.',
        technologies: ['HTML', 'CSS']
    }
];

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
