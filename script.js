// --- DADOS DOS PROJETOS (SIMULANDO UM BANCO DE DADOS) ---
// Em vez de escrever o texto direto no HTML do modal, guardamos aqui.
// Assim fica mais fácil adicionar ou editar projetos no futuro.
const projectsData = {
    1: {
        title: "WAF Automatizado",
        desc: "Desenvolvi um Web Application Firewall customizado utilizando Python e bibliotecas de interceptação de pacotes. O sistema analisa headers HTTP em tempo real e bloqueia requisições SQL Injection e XSS baseados em assinaturas conhecidas. Integração completa com logs do sistema.",
        techs: ["Python", "Scapy", "Docker", "Regex"],
        link: "https://github.com/seuusuario/waf-project"
    },
    2: {
        title: "K8s Security Audit",
        desc: "Script em Bash automatizado para rodar dentro de clusters Kubernetes. Ele verifica permissões excessivas em Pods, containers rodando como root e falhas nas Network Policies. Gera um relatório HTML final pronto para auditoria.",
        techs: ["Bash", "Kubernetes", "Linux", "Security"],
        link: "https://github.com/seuusuario/k8s-audit"
    }
    // Para adicionar mais, basta copiar o bloco acima, trocar '2' por '3' e editar.
};

// --- LÓGICA DO TERMINAL ---
const input = document.getElementById("cliInput");
const output = document.getElementById("terminalOutput");

// Escuta cada tecla que o usuário aperta
input.addEventListener("keydown", function(event) {
    // Se a tecla for ENTER
    if (event.key === "Enter") {
        const command = input.value.trim(); // Pega o texto e remove espaços extras
        
        // Escreve o comando do usuário na tela (histórico)
        writeToTerminal(`root@kalilinux:~$ ${command}`);
        
        // Chama a função que decide o que fazer com o comando
        processCommand(command.toLowerCase());
        
        // Limpa o input para o próximo comando
        input.value = "";
    }
});

// Função auxiliar apenas para escrever HTML na div do terminal
function writeToTerminal(text, style = "") {
    const line = document.createElement("div");
    line.innerHTML = text;
    line.className = style; // Adiciona classe de cor (ex: text-green)
    output.appendChild(line);
    
    // Mantém a barra de rolagem sempre embaixo
    output.scrollTop = output.scrollHeight;
}

// O Cérebro do Terminal: Decide a resposta
function processCommand(cmd) {
    const responses = {
        "help": "CMD LIST: [about] [stack] [projects] [contact] [clear]",
        "about": "Navegando para o setor: SOBRE MIM...",
        "stack": "Listando inventário de tecnologia...",
        "projects": "Acessando banco de dados de projetos...",
        "contact": "Abrindo canal de comunicação seguro...",
        "clear": "Limpeza de buffer realizada."
    };

    if (responses[cmd]) {
        // Se o comando existe no objeto 'responses'
        if(cmd !== "clear") writeToTerminal(responses[cmd], "text-green");
        
        if(cmd === "clear") { 
            output.innerHTML = ""; // Limpa a tela
        } else {
            // Se for comando de navegação, rola a página até o ID correspondente
            const target = document.getElementById(cmd);
            if(target) target.scrollIntoView({behavior: "smooth"});
        }
    } else {
        // Se digitou algo errado
        writeToTerminal(`Erro: Comando '${cmd}' desconhecido.`, "red");
    }
}

// --- EFEITO TYPING (Máquina de Escrever) ---
const textToType = "Construindo infraestruturas seguras. Automatizando o futuro.";
const typeElement = document.getElementById("typewriter");
let typeIndex = 0;

function typeWriter() {
    if (typeIndex < textToType.length) {
        // Adiciona uma letra por vez
        typeElement.innerHTML += textToType.charAt(typeIndex);
        typeIndex++;
        // Chama a si mesma a cada 50ms (recursividade)
        setTimeout(typeWriter, 50);
    }
}
// Inicia quando a página carrega
window.onload = typeWriter;

// --- LÓGICA DO MODAL (Janelas Flutuantes) ---
const modal = document.getElementById("projectModal");
// Pegamos os elementos internos do modal para preencher depois
const mTitle = document.getElementById("modalTitle");
const mDesc = document.getElementById("modalDesc");
const mTechs = document.getElementById("modalTechs");
const mLink = document.getElementById("modalLink");

// Abre o modal e preenche com os dados do ID recebido
window.openModal = function(id) {
    const data = projectsData[id]; // Busca no nosso "banco de dados" lá em cima
    if(!data) return;

    mTitle.innerText = data.title;
    mDesc.innerText = data.desc;
    mLink.href = data.link;
    
    // Limpa tecnologias antigas
    mTechs.innerHTML = "";
    
    // Cria uma tag <span> para cada tecnologia do array
    data.techs.forEach(tech => {
        const span = document.createElement("span");
        span.className = "tech-tag";
        span.innerText = tech;
        mTechs.appendChild(span);
    });

    // Mostra o modal
    modal.classList.remove("hidden");
    // Pequeno delay para o CSS fazer a transição suave de opacidade
    setTimeout(() => modal.classList.add("show"), 10);
}

window.closeModal = function() {
    modal.classList.remove("show");
    // Espera a animação de sumir (300ms) antes de esconder totalmente
    setTimeout(() => modal.classList.add("hidden"), 300);
}

// Fecha se clicar fora da janela (no fundo escuro)
window.onclick = function(event) {
    if (event.target == modal) closeModal();
}

// --- EFEITO HACKER DE DECRIPTAÇÃO (Nos títulos das seções) ---
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

document.querySelectorAll(".decrypt-effect").forEach(element => {
    // Quando passa o mouse por cima
    element.onmouseover = event => {
        let iterations = 0;
        const originalText = event.target.dataset.value; // Pega o texto original
        
        // Cria um loop que roda a cada 30ms
        const interval = setInterval(() => {
            event.target.innerText = event.target.innerText
                .split("") // Transforma texto em array de letras
                .map((letter, index) => {
                    // Se a letra já passou da iteração, mostra a letra certa
                    if(index < iterations) return originalText[index];
                    // Senão, mostra uma letra aleatória
                    return letters[Math.floor(Math.random() * 26)];
                })
                .join(""); // Junta tudo de volta em string

            // Para o loop quando terminar todas as letras
            if(iterations >= originalText.length) clearInterval(interval);
            
            iterations += 1 / 3; // Define a velocidade da "descoberta"
        }, 30);
    }
});

// --- CANVAS BACKGROUND (REDE NEURAL/PARTÍCULAS) ---
const canvas = document.getElementById('cyber-canvas');
const ctx = canvas.getContext('2d'); // Contexto 2D para desenhar

// Ajusta tamanho inicial
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 50; // Quantidade de nós na rede

// Classe que define como cada partícula se comporta
class Particle {
    constructor() {
        // Posição aleatória na tela
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Velocidade aleatória (pode ser negativa para ir para trás)
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
    }
    
    // Atualiza a posição a cada frame
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Se bater na borda, inverte a velocidade (rebate)
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    
    // Desenha a bolinha
    draw() {
        ctx.fillStyle = 'rgba(0, 255, 65, 0.5)'; // Verde transparente
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Cria as 50 partículas iniciais
for (let i = 0; i < particleCount; i++) particles.push(new Particle());

// Função de Animação (Loop infinito)
function animate() {
    // Limpa a tela anterior
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((particle, index) => {
        particle.update(); // Move
        particle.draw();   // Desenha
        
        // Checa distância com todas as outras partículas
        for (let j = index; j < particles.length; j++) {
            const dx = particle.x - particles[j].x;
            const dy = particle.y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy); // Teorema de Pitágoras
            
            // Se estiver perto (menos de 150px), desenha uma linha conectando
            if (distance < 150) {
                ctx.strokeStyle = `rgba(0, 255, 65, ${1 - distance / 150})`; // A linha fica mais transparente quanto mais longe
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    });
    
    requestAnimationFrame(animate); // Chama o próximo frame
}

animate(); // Começa a animação

// Redimensiona o canvas se o usuário mudar o tamanho da janela
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});