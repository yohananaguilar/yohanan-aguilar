// Catálogo de templates HTML das views da aplicação.
import { renderProjectCards } from './projects.js';

export function createProjectsView(repositories = []) {
    return `
        <h1 class="view-title decrypt-effect" data-value="Projetos">Projetos</h1>
        <p class="view-text">Uma seleção de projetos e estudos, com contexto e código disponível no GitHub.</p>
        <div class="grid">${renderProjectCards(repositories)}</div>
    `;
}

export const views = {
    home: `
        <p class="view-kicker">Terminal SecOS // Portfólio</p>
        <h1 class="view-title decrypt-effect" data-value="Yohanan Aguilar">Yohanan Aguilar</h1>
        <p class="view-text">Estudante de tecnologia interessado em desenvolvimento de software, automação e segurança digital.</p>
        <div class="hero-badges">
            <span>Python</span>
            <span>JavaScript</span>
            <span>HTML &amp; CSS</span>
            <span>Segurança digital</span>
        </div>

        <div class="card card-highlight">
            <h2>> Aprender construindo</h2>
            <p>
                Desenvolvo meus conhecimentos em estudos e projetos práticos, incluindo aplicações web
                e iniciativas acadêmicas em equipe.
            </p>
        </div>

        <div class="cta-group">
            <button type="button" class="btn-cyber" data-command="projects">Ver Projetos</button>
            <button type="button" class="btn-cyber btn-secondary" data-command="about">Sobre mim</button>
            <button type="button" class="btn-cyber btn-secondary" data-command="contact">Contato</button>
            <a class="btn-cyber btn-secondary" href="https://www.linkedin.com/in/yohanan-aguilar-772350277" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a class="btn-cyber btn-secondary" href="https://github.com/yohananaguilar" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>

        <p class="view-text view-hint">Use os atalhos para navegar ou explore o terminal com <span class="highlight">help</span>.</p>
    `,

    about: `
        <h1 class="view-title decrypt-effect" data-value="Sobre mim">Sobre mim</h1>
        <p class="view-text">Sou Yohanan Aguilar, estudante de tecnologia interessado em desenvolvimento de software, automação e segurança digital.</p>
        <p class="view-text">Meus projetos incluem estudos de programação, aplicações web e uma iniciativa acadêmica de robótica em equipe.</p>
        <h2 class="view-subtitle">Formação</h2>
        <div class="card">
            <h3>Centro Universitário UNA</h3>
            <p>Unidades curriculares concluídas incluem análise de dados e big data, inteligência artificial, sistemas computacionais e organização de computadores e sistemas operacionais.</p>
        </div>
        <h2 class="view-subtitle">Tecnologias nos projetos e estudos</h2>
        <p class="view-text">Tecnologias presentes nos repositórios destacados, sem indicação de nível de domínio.</p>
        <div class="grid">
            <div class="card">
                <h3>Desenvolvimento web</h3>
                <span class="tech-tag">HTML</span>
                <span class="tech-tag">CSS</span>
                <span class="tech-tag">JavaScript</span>
            </div>
            <div class="card">
                <h3>Programação e robótica</h3>
                <span class="tech-tag">Python</span>
                <span class="tech-tag">C++</span>
                <span class="tech-tag">ESP32</span>
            </div>
        </div>
        <button type="button" class="btn-cyber" data-command="projects">Conhecer projetos</button>
    `,

    projects: createProjectsView(),

    contact: `
        <h1 class="view-title decrypt-effect" data-value="Contato">Contato</h1>
        <p class="view-text">Entre em contato ou acompanhe meus projetos pelos canais abaixo.</p>
        <div class="card">
            <p>E-mail: <a class="contact-link" href="mailto:yohan007aguilar@gmail.com">yohan007aguilar@gmail.com</a></p>
            <div class="cta-group">
                <a href="https://www.linkedin.com/in/yohanan-aguilar-772350277" target="_blank" rel="noopener noreferrer" class="btn-cyber">LinkedIn</a>
                <a href="https://github.com/yohananaguilar" target="_blank" rel="noopener noreferrer" class="btn-cyber btn-secondary">GitHub</a>
            </div>
        </div>
    `
};
