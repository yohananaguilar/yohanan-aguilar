import { mainDisplay, breadcrumb } from './state.js';
import { applyDecryptEffect } from './effects.js';

// =====================================================================
// VIEWS - Repositório de Templates SPA
// =====================================================================
export const views = {
    home: `
        <h1 class="view-title decrypt-effect" data-value="Terminal SecOS">Terminal SecOS</h1>
        <p class="view-text">Acesso concedido. Conexão criptografada estabelecida com sucesso.</p>
        
        <div class="card" style="margin-bottom: 30px; border-color: var(--neon-green); background: rgba(0, 255, 65, 0.05);">
            <h3 style="color: var(--neon-green); margin-bottom: 10px;">> Resumo Operacional</h3>
            <p style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.6;">
                Olá, eu sou <strong>[Seu Nome]</strong>, um especialista em Cibersegurança e DevSecOps. 
                Minha missão é proteger infraestruturas em nuvem e garantir que a segurança seja automatizada 
                desde a primeira linha de código até o deploy em produção.
            </p>
        </div>

        <p class="view-text">Módulos disponíveis no sistema (clique nos cards ou digite no terminal):</p>
        
        <div class="grid">
            <div class="card" style="cursor: pointer;" onclick="executeCommand('about')">
                <h3>/sobre</h3>
                <p style="font-size:0.9rem; color:#888;">Acessar dossiê completo e histórico profissional.</p>
            </div>
            <div class="card" style="cursor: pointer;" onclick="executeCommand('stack')">
                <h3>/stack</h3>
                <p style="font-size:0.9rem; color:#888;">Listar arsenal de tecnologias e ferramentas.</p>
            </div>
            <div class="card" style="cursor: pointer;" onclick="executeCommand('projects')">
                <h3>/projetos</h3>
                <p style="font-size:0.9rem; color:#888;">Verificar banco de dados de arquiteturas e scripts.</p>
            </div>
            <div class="card" style="cursor: pointer;" onclick="executeCommand('contact')">
                <h3>/contato</h3>
                <p style="font-size:0.9rem; color:#888;">Estabelecer canal de comunicação seguro.</p>
            </div>
        </div>
    `,

    // bloco about...
    about: `
        <h1 class="view-title decrypt-effect" data-value="Dossiê: Perfil Completo">Dossiê: Perfil Completo</h1>
        <p class="view-text">Atuo na interseção entre desenvolvimento, operações e segurança. Acredito que a segurança não deve ser um gargalo no fim do projeto, mas sim uma camada contínua em toda a esteira de CI/CD.</p>
        <p class="view-text">Minha especialidade envolve testes de intrusão (Pentest), análise de vulnerabilidades em containers e criação de infraestrutura imutável (IaC).</p>
        <div class="card" style="margin-top: 20px;">
            <h3>Certificações & Treinamentos</h3>
            <p style="color: #a0aec0; margin-top: 10px;">> [Exemplo: CompTIA Security+]</p>
            <p style="color: #a0aec0; margin-top: 5px;">> [Exemplo: AWS Certified Security - Specialty]</p>
        </div>
    `,

    stack: `
        <h1 class="view-title decrypt-effect" data-value="Arsenal Tecnológico">Arsenal Tecnológico</h1>
        <p class="view-text">Ferramentas homologadas para operações de defesa e automação.</p>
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
                <span class="tech-tag">Bash Scripting</span>
                <span class="tech-tag">JavaScript</span>
                <span class="tech-tag">Terraform (HCL)</span>
            </div>
        </div>
    `,

    projects: `
        <h1 class="view-title decrypt-effect" data-value="Arquivos: Projetos">Arquivos: Projetos</h1>
        <p class="view-text">Relatórios e códigos-fonte de ferramentas desenvolvidas em laboratório.</p>
        <div class="grid">
            <div class="card">
                <h3>WAF Autogerenciado</h3>
                <p style="color: #a0aec0; font-size: 0.9rem;">Firewall de aplicação web construído em Python para interceptar tráfego malicioso em tempo real (SQLi/XSS).</p>
                <span class="tech-tag">Python</span>
                <span class="tech-tag">Redes</span>
                <a href="#" class="btn-cyber" style="padding: 8px 15px; font-size: 0.8rem; margin-top: 15px;">Ver Código Fonte</a>
            </div>
            <div class="card">
                <h3>Pipeline DevSecOps</h3>
                <p style="color: #a0aec0; font-size: 0.9rem;">Esteira CI/CD no GitHub Actions rodando análise estática de código (SAST) com Trivy e SonarQube.</p>
                <span class="tech-tag">CI/CD</span>
                <span class="tech-tag">SAST</span>
                <a href="#" class="btn-cyber" style="padding: 8px 15px; font-size: 0.8rem; margin-top: 15px;">Ver Arquitetura</a>
            </div>
        </div>
    `,

    contact: `
        <h1 class="view-title decrypt-effect" data-value="Estabelecer Conexão">Estabelecer Conexão</h1>
        <p class="view-text">Canais abertos para auditorias, consultorias ou novas missões.</p>
        <div class="card">
            <p><strong>Email:</strong> sec-admin@seudominio.com</p>
            <p style="margin-top:10px;"><strong>LinkedIn:</strong> linkedin.com/in/seuperfil</p>
            <p style="margin-top:10px;"><strong>GitHub:</strong> github.com/seuperfil</p>
            <br>
            <a href="mailto:sec-admin@seudominio.com" class="btn-cyber">INICIAR TRANSMISSÃO</a>
        </div>
    `,

    whoami: `
        <h1 class="view-title decrypt-effect" data-value="Usuário: Sec-Admin">Usuário: Sec-Admin</h1>
        <p class="view-text">Olá! Sou um desenvolvedor apaixonado por tecnologia e cibersegurança.</p>
        <p class="view-text">Estou sempre aprendendo e criando projetos novos para melhorar minhas habilidades.</p>
        <div class="card" style="margin-top: 20px;">
            <h3>Status Atual</h3>
            <p style="color: #a0aec0; margin-top: 10px;">> Estudante de Desenvolvimento</p>
            <p style="color: #a0aec0; margin-top: 5px;">> Focado em Full Stack e Segurança</p>
            <p style="color: #a0aec0; margin-top: 5px;">> Criando projetos práticos</p>
        </div>
    `
};

// renderiza a view dentro do painel direito com fade
export function navigateToView(viewName) {
    if (!views[viewName]) return;
    
    mainDisplay.style.opacity = 0;
    
    setTimeout(() => {
        mainDisplay.innerHTML = views[viewName];
        breadcrumb.innerText = `/root/${viewName}`;
        mainDisplay.style.opacity = 1;
        applyDecryptEffect();
    }, 200);
}

window.onload = () => {
    navigateToView('home');
};