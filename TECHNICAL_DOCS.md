# Terminal SecOS - Guia do Código

## 📋 O que há neste projeto

Terminal SecOS é um portfólio interativo estilo terminal/hacker. O usuário digita comandos e a página muda de conteúdo. Tem também uma animação legal de partículas que se conectam no fundo.

## 📦 Como o código funciona

### Elementos selecionados do HTML

No começo do arquivo, a gente pega os elementos que vão ser usados:

```javascript
const terminalInput = document.getElementById('term-input');    // Campo onde digita
const terminalOutput = document.getElementById('term-output');  // Histórico de comandos
const mainDisplay = document.getElementById('display-screen');  // Onde mostra o conteúdo
const breadcrumb = document.getElementById('current-path');     // Path no topo
```

### Objeto `views`

Guarda o HTML de cada página em um objeto JavaScript. Só tem as 5 principais:

```javascript
const views = {
    home: `<h1>Terminal SecOS</h1>...`,
    about: `<h1>Dossiê: Perfil</h1>...`,
    stack: `<h1>Arsenal Tecnológico</h1>...`,
    projects: `<h1>Arquivos: Projetos</h1>...`,
    contact: `<h1>Estabelecer Conexão</h1>...`
};
```

Isso evita ter vários arquivos HTML. Tudo fica em um JS.

### Navegação entre páginas (`navigateToView`)

Quando o usuário clica em um botão ou digita um comando, essa função troca a página:

```javascript
function navigateToView(viewName) {
    if (!views[viewName]) return;  // Se a página não existe, não faz nada
    
    mainDisplay.style.opacity = 0;  // Desaparece lentamente
    
    setTimeout(() => {
        mainDisplay.innerHTML = views[viewName];  // Coloca o HTML novo
        breadcrumb.innerText = `/root/${viewName}`;
        mainDisplay.style.opacity = 1;  // Reaparece
        applyDecryptEffect();  // Aplica animação das letras
    }, 200);  // Espera 200ms para o efeito
}
```

A transição de fade faz parecer mais profissional.

### Terminal - Receber comandos (`executeCommand`)

Quando o usuário digita Enter, essa função processa o comando:

```javascript
window.executeCommand = function(command) {
    terminalOutput.innerHTML += `<div>$ ${command}</div>`;
    
    if (command === 'help') {
        // Mostra a lista de comandos
    } 
    else if (views[command]) {
        // Se o comando é uma página válida, muda para lá
        navigateToView(command);
    } 
    else if (command === 'clear') {
        terminalOutput.innerHTML = '';  // Limpa tudo
    }
    else if (command !== '') {
        // Comando não encontrado
        terminalOutput.innerHTML += `<div class="error">bash: ${command}: command not found</div>`;
    }
    
    terminalInput.value = '';  // Limpa o campo de entrada
}
```

### Efeito das letras embaralhadas (`applyDecryptEffect`)

Quando você passa o mouse sobre um título, as letras ficarão aleatórias e depois lentamente revelarão a palavra original:

```javascript
function applyDecryptEffect() {
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
    
    document.querySelectorAll(".decrypt-effect").forEach(element => {
        element.onmouseover = (event) => {
            let progress = 0;
            const targetText = event.target.dataset.value;  // O texto original
            
            const animationInterval = setInterval(() => {
                // A cada iteração, revela um caractere a mais
                event.target.innerText = event.target.innerText
                    .split("")
                    .map((char, index) => {
                        if (index < progress) {
                            return targetText[index];  // Mostra a letra original
                        }
                        return charset[Math.floor(Math.random() * 26)];  // Aleatória
                    })
                    .join("");

                progress += 1 / 3;  // Velocidade da animação
                if (progress >= targetText.length) clearInterval(animationInterval);
            }, 30);  // A cada 30 milissegundos
        }
    });
}
```

## 🎨 Animação das Partículas

### A classe Particle

Cada bolinha que se move é um objeto da classe `Particle`:

```javascript
class Particle {
    constructor(canvasWidth, canvasHeight) {
        this.x = Math.random() * canvasWidth;      // Posição X aleatória
        this.y = Math.random() * canvasHeight;     // Posição Y aleatória
        this.velocityX = (Math.random() - 0.5) * 0.4;  // Velocidade em X
        this.velocityY = (Math.random() - 0.5) * 0.4;  // Velocidade em Y
        this.radius = Math.random() * 2 + 1;       // Tamanho da bolinha
    }
    
    update() {
        this.x += this.velocityX;  // Move pra direita/esquerda
        this.y += this.velocityY;  // Move pra cima/baixo
        
        // Se bater na parede, muda de direção
        if (this.x < 0 || this.x > this.canvasWidth) this.velocityX *= -1;
        if (this.y < 0 || this.y > this.canvasHeight) this.velocityY *= -1;
    }
    
    draw(context) {
        context.fillStyle = 'rgba(0, 255, 65, 0.3)';  // Verde neon com transparência
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);  // Desenha círculo
        context.fill();
    }
    
    // Desenha uma linha conectando duas partículas se estiverem perto
    drawConnectionTo(otherParticle, context) {
        const dx = this.x - otherParticle.x;
        const dy = this.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {  // Se tiver menos de 150 pixels de distância
            // A linha fica mais fraca quanto mais longe as bolinhas estão
            const opacity = 0.8 - (distance / 150);
            context.strokeStyle = `rgba(0, 255, 65, ${opacity})`;
            context.lineWidth = 0.5;
            context.beginPath();
            context.moveTo(this.x, this.y);
            context.lineTo(otherParticle.x, otherParticle.y);
            context.stroke();
        }
    }
}
```

### Loop de animação

```javascript
function animateParticles() {
    canvasContext.clearRect(0, 0, canvas.width, canvas.height);  // Limpa a tela
    
    particleSystem.forEach((particle, index) => {
        particle.update();  // Move a partícula
        particle.draw(canvasContext);  // Desenha a partícula
        
        // Compara com as outras bolinhas pra desenhar linhas
        for (let j = index + 1; j < particleSystem.length; j++) {
            particle.drawConnectionTo(particleSystem[j], canvasContext);
        }
    });
    
    requestAnimationFrame(animateParticles);  // Próximo frame
}
```

## 🎛️ Constantes

Você pode mudar esses valores para customizar:

```javascript
const PARTICLE_COUNT = 60;           // Quantas bolinhas (aumenta tira FPS)
const CONNECTION_DISTANCE = 150;     // Quando duas bolinhas se conectam (pixels)
```

Aumentar `PARTICLE_COUNT` deixa bonito mas a página fica mais lenta.

## 🔄 Como os eventos funcionam

### 1. Usuário digita algo e pressiona Enter
```
keydown event → executeCommand(texto)
```

### 2. executeCommand processa e valida
```
Se for um comando válido → chama função apropriada
Se não → mostra erro no terminal
```

### 3. Se for navegar de página
```
navigateToView(nomeDaPagina) → fade-out → muda HTML → fade-in → aplica efeitos
```

### 4. Animação de partículas roda o tempo todo
```
requestAnimationFrame chama animateParticles a cada 16ms (60 FPS)
```
