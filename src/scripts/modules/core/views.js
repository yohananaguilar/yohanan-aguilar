// Catálogo de templates HTML das views da aplicação.
export const views = {
    home: `
        <h1 class="view-title decrypt-effect" data-value="Terminal SecOS">Terminal SecOS</h1>
        <p class="view-kicker">Estudante • Desenvolvimento de Software • Segurança Digital</p>
        <div class="hero-badges">
            <span>Desenvolvimento</span>
            <span>Segurança Digital</span>
            <span>Python</span>
            <span>JavaScript</span>
            <span>Aprendizado contínuo</span>
        </div>

        <div class="card card-highlight">
            <h3>> Quem sou eu</h3>
            <p>
                Sou <strong>Yohanan Aguilar</strong>, estudante de tecnologia. Gosto de desenvolver
                aplicações e também me interesso muito por segurança digital. Uso projetos
                práticos para aprender e evoluir nas duas áreas.
            </p>
        </div>

        <div class="cta-group">
            <button type="button" class="btn-cyber" data-command="projects">Ver Projetos</button>
            <button type="button" class="btn-cyber btn-secondary" data-command="contact">Contato</button>
            <a class="btn-cyber btn-secondary" href="https://www.linkedin.com/in/yohanan-aguilar-772350277" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a class="btn-cyber btn-secondary" href="https://github.com/yohananaguilar" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>

        <p class="view-text view-hint">Explore também pelos atalhos ou digite <span class="highlight">help</span> no terminal.</p>
    `,

    about: `
        <h1 class="view-title decrypt-effect" data-value="Dossiê: Perfil Completo">Dossiê: Perfil Completo</h1>
        <p class="view-text">Estudante com interesse em desenvolver aplicações e em segurança digital, buscando unir as duas áreas na prática.</p>
        <p class="view-text">Áreas de interesse: desenvolvimento de aplicações, segurança digital e automação.</p>
        <p class="view-text">Mantenho aprendizado contínuo e evolução prática por meio de projetos aplicados.</p>
        <div class="card" style="margin-top: 20px;">
            <h3>Status Atual</h3>
            <p style="color: var(--text-muted); margin-top: 10px;">> Estudante em evolução contínua</p>
            <p style="color: var(--text-muted); margin-top: 5px;">> Foco em desenvolvimento de software e segurança</p>
            <p style="color: var(--text-muted); margin-top: 5px;">> Projetos práticos para aprender na prática</p>
        </div>
        <h2 class="view-subtitle">Arsenal Tecnológico</h2>
        <p class="view-text">Conjunto de ferramentas para automação, defesa e entrega segura.</p>
        <div class="grid">
            <div class="card">
                <h3>Security & Pentest</h3>
                <span class="tech-tag">Burp Suite</span>
                <span class="tech-tag">OWASP ZAP</span>
                <span class="tech-tag">Nmap</span>
                <span class="tech-tag">Metasploit</span>
            </div>
            <div class="card">
                <h3>Cloud & DevOps</h3>
                <span class="tech-tag">Docker</span>
                <span class="tech-tag">Kubernetes</span>
                <span class="tech-tag">AWS / Azure</span>
                <span class="tech-tag">GitHub Actions</span>
            </div>
            <div class="card">
                <h3>Linguagens</h3>
                <span class="tech-tag">Python</span>
                <span class="tech-tag">JavaScript</span>
            </div>
        </div>
        <div class="card" style="margin-top: 20px;">
            <h3>Certificações & Treinamentos</h3>
            <p style="color: var(--text-muted); margin-top: 10px;">> [Exemplo: CompTIA Security+]</p>
            <p style="color: var(--text-muted); margin-top: 5px;">> [Exemplo: AWS Certified Security - Specialty]</p>
        </div>
    `,

    projects: `
        <h1 class="view-title decrypt-effect" data-value="Arquivos: Projetos">Arquivos: Projetos</h1>
        <p class="view-text">Exemplos de projetos e arquiteturas aplicados em cenários reais e de laboratório.</p>
        <div class="grid">
            <div class="card">
                <h3>WAF Autogerenciado</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Firewall de aplicação web em Python para inspeção e bloqueio de tráfego malicioso em tempo real (SQLi/XSS).</p>
                <span class="tech-tag">Python</span>
                <span class="tech-tag">Redes</span>
                <a href="#" class="btn-cyber" style="padding: 8px 15px; font-size: 0.8rem; margin-top: 15px;">Ver Código Fonte</a>
            </div>
            <div class="card">
                <h3>Pipeline DevSecOps</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Esteira CI/CD no GitHub Actions com análise estática (SAST), varredura de imagens e gates de segurança.</p>
                <span class="tech-tag">CI/CD</span>
                <span class="tech-tag">SAST</span>
                <a href="#" class="btn-cyber" style="padding: 8px 15px; font-size: 0.8rem; margin-top: 15px;">Ver Arquitetura</a>
            </div>
        </div>
    `,

    contact: `
        <h1 class="view-title decrypt-effect" data-value="Estabelecer Conexão">Estabelecer Conexão</h1>
        <p class="view-text">Canais disponíveis para consultoria, auditoria e colaboração técnica.</p>
        <div class="card">
            <p><strong>Email:</strong> sec-admin@seudominio.com</p>
            <p style="margin-top:10px;"><strong>LinkedIn:</strong> https://www.linkedin.com/in/yohanan-aguilar-772350277</p>
            <p style="margin-top:10px;"><strong>GitHub:</strong> github.com/yohananaguilar</p>
            <br>
            <a href="mailto:sec-admin@seudominio.com" class="btn-cyber">INICIAR TRANSMISSÃO</a>
        </div>
    `
};
