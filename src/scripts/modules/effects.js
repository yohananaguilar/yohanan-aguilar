import { matrixMode } from './state.js';

// ---------------------------------------------------------------------
// decrypt effect usada em vários títulos
// ---------------------------------------------------------------------
export function applyDecryptEffect() {
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
    
    document.querySelectorAll(".decrypt-effect").forEach(element => {
        element.onmouseover = (event) => {
            let progress = 0;
            const targetText = event.target.dataset.value;
            
            // Animação de reveal: embaralha caracteres até revelar texto original
            const animationInterval = setInterval(() => {
                event.target.innerText = event.target.innerText
                    .split("")
                    .map((char, index) => {
                        if (index < progress) return targetText[index];
                        return charset[Math.floor(Math.random() * 26)];
                    })
                    .join("");

                progress += 1 / 3;
                if (progress >= targetText.length) clearInterval(animationInterval);
            }, 30);
        }
    });
}

// ---------------------------------------------------------------------
// Canvas animado (partículas + conexões) com chuva Matrix opcional
// ---------------------------------------------------------------------
const canvas = document.getElementById('cyber-canvas');
const canvasContext = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particleSystem = [];
const PARTICLE_COUNT = 60;
const CONNECTION_DISTANCE = 150;

class Particle {
    constructor(canvasWidth, canvasHeight) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.velocityX = (Math.random() - 0.5) * 0.4;
        this.velocityY = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
    }
    
    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;
        if (this.x < 0 || this.x > this.canvasWidth) this.velocityX *= -1;
        if (this.y < 0 || this.y > this.canvasHeight) this.velocityY *= -1;
    }
    
    draw(context) {
        context.fillStyle = 'rgba(0, 255, 65, 0.3)';
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fill();
    }
    
    drawConnectionTo(otherParticle, context) {
        const dx = this.x - otherParticle.x;
        const dy = this.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < CONNECTION_DISTANCE) {
            const opacity = 0.8 - (distance / CONNECTION_DISTANCE);
            context.strokeStyle = `rgba(0, 255, 65, ${opacity})`;
            context.lineWidth = 0.5;
            context.beginPath();
            context.moveTo(this.x, this.y);
            context.lineTo(otherParticle.x, otherParticle.y);
            context.stroke();
        }
    }
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
    particleSystem.push(new Particle(canvas.width, canvas.height));
}

function drawMatrixRain() {
    const cols = Math.floor(canvas.width / 20);
    const drops = new Array(cols).fill(0);
    canvasContext.fillStyle = 'rgba(0, 0, 0, 0.05)';
    canvasContext.fillRect(0, 0, canvas.width, canvas.height);
    canvasContext.font = '16px monospace';
    canvasContext.fillStyle = 'rgba(0, 255, 65, 0.8)';
    for (let i = 0; i < drops.length; i++) {
        const text = String.fromCharCode(0x30A0 + Math.random() * 96);
        canvasContext.fillText(text, i * 20, drops[i] * 20);
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}

export function animateParticles() {
    canvasContext.clearRect(0, 0, canvas.width, canvas.height);
    if (matrixMode) {
        drawMatrixRain();
    }
    particleSystem.forEach((particle, index) => {
        particle.update();
        particle.draw(canvasContext);
        for (let j = index + 1; j < particleSystem.length; j++) {
            particle.drawConnectionTo(particleSystem[j], canvasContext);
        }
    });
    requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particleSystem.forEach(particle => {
        particle.canvasWidth = canvas.width;
        particle.canvasHeight = canvas.height;
    });
});