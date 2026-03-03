// Catálogo de templates HTML das views da aplicação.
export const views = {
    home: `
        <h1 class="view-title decrypt-effect" data-value="Terminal SecOS">Terminal SecOS</h1>
        <p class="view-kicker">Engenharia de Software • Cibersegurança • DevSecOps</p>
        <p class="view-text">Acesso concedido. Desenvolvo soluções seguras com foco em automação, cloud e confiabilidade em produção.</p>
        <div class="hero-badges">
            <span>SAST</span>
            <span>IaC</span>
            <span>CI/CD</span>
            <span>Cloud Security</span>
            <span>Threat Modeling</span>
        </div>
        <a href="#" class="btn-cyber" onclick="executeCommand('projects')">Ver Projetos em Destaque</a>
        
        <div class="card" style="margin-bottom: 30px; border-color: var(--neon-blue); background: rgba(148, 163, 184, 0.08);">
            <h3 style="color: var(--neon-green); margin-bottom: 10px;">> Resumo Operacional</h3>
            <p style="color: var(--text-main); font-size: 0.95rem; line-height: 1.6;">
                Sou <strong>Yohanan Aguilar</strong>, especialista em Cibersegurança e DevSecOps.
                Atuo na proteção de infraestruturas em nuvem e na automação de segurança
                desde a codificação até o deploy em produção.
            </p>
        </div>

        <p class="view-text">Seções disponíveis (clique nos cards ou use comandos no terminal):</p>
        
        <div class="grid">
            <div class="card" style="cursor: pointer;" onclick="executeCommand('about')">
                <h3>/sobre</h3>
                <p style="font-size:0.9rem; color:var(--text-muted);">Acessa perfil profissional, foco técnico e experiência.</p>
            </div>
            <div class="card" style="cursor: pointer;" onclick="executeCommand('stack')">
                <h3>/stack</h3>
                <p style="font-size:0.9rem; color:var(--text-muted);">Lista tecnologias, ferramentas e trilhas de atuação.</p>
            </div>
            <div class="card" style="cursor: pointer;" onclick="executeCommand('projects')">
                <h3>/projetos</h3>
                <p style="font-size:0.9rem; color:var(--text-muted);">Exibe projetos e automações com foco em segurança.</p>
            </div>
            <div class="card" style="cursor: pointer;" onclick="executeCommand('contact')">
                <h3>/contato</h3>
                <p style="font-size:0.9rem; color:var(--text-muted);">Mostra canais para contato profissional direto.</p>
            </div>
        </div>
    `,

    about: `
        <h1 class="view-title decrypt-effect" data-value="Dossiê: Perfil Completo">Dossiê: Perfil Completo</h1>
        <p class="view-text">Atuo na interseção entre desenvolvimento, operações e segurança. Segurança é tratada como camada contínua em toda a esteira de CI/CD.</p>
        <p class="view-text">Especialidades: testes de intrusão (Pentest), análise de vulnerabilidades em containers e infraestrutura como código (IaC).</p>
        <div class="card" style="margin-top: 20px;">
            <h3>Certificações & Treinamentos</h3>
            <p style="color: var(--text-muted); margin-top: 10px;">> [Exemplo: CompTIA Security+]</p>
            <p style="color: var(--text-muted); margin-top: 5px;">> [Exemplo: AWS Certified Security - Specialty]</p>
        </div>
    `,

    stack: `
        <h1 class="view-title decrypt-effect" data-value="Arsenal Tecnológico">Arsenal Tecnológico</h1>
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
    `,

    whoami: `
        <h1 class="view-title decrypt-effect" data-value="Usuário: Sec-Admin">Usuário: Sec-Admin</h1>
        <p class="view-text">Sou um desenvolvedor com foco em engenharia de software e cibersegurança.</p>
        <p class="view-text">Mantenho aprendizado contínuo e evolução prática por meio de projetos aplicados.</p>
        <div class="card" style="margin-top: 20px;">
            <h3>Status Atual</h3>
            <p style="color: var(--text-muted); margin-top: 10px;">> Evolução contínua em desenvolvimento</p>
            <p style="color: var(--text-muted); margin-top: 5px;">> Foco em engenharia full stack e segurança</p>
            <p style="color: var(--text-muted); margin-top: 5px;">> Projetos práticos com aplicação real</p>
        </div>
    `
};
