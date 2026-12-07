// Efeitos visuais globais: decrypt nos títulos e canvas animado.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const DECRYPT_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';
const decryptTimers = new WeakMap();

function runDecryptEffect(element) {
    if (reducedMotion.matches) return;

    // Reiniciar o efeito cancela o intervalo anterior para que passagens repetidas do mouse não se acumulem.
    clearInterval(decryptTimers.get(element));

    const targetText = element.dataset.value;
    let progress = 0;

    const animationInterval = setInterval(() => {
        if (progress >= targetText.length || reducedMotion.matches) {
            clearInterval(animationInterval);
            decryptTimers.delete(element);
            element.textContent = targetText;
            return;
        }

        element.textContent = Array.from(targetText, (char, index) => {
            if (index < progress || char === ' ') return char;
            return DECRYPT_CHARSET[Math.floor(Math.random() * DECRYPT_CHARSET.length)];
        }).join('');

        progress += 1 / 3;
    }, 30);

    decryptTimers.set(element, animationInterval);
}

export function applyDecryptEffect() {
    document.querySelectorAll('.decrypt-effect').forEach(element => {
        element.onmouseover = () => runDecryptEffect(element);
    });
}

const canvas = document.getElementById('cyber-canvas');
const canvasContext = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particleSystem = [];
// Ajustes finos de densidade e interação (equilíbrio entre estética e custo de render).
const PARTICLE_COUNT = 36;
const CONNECTION_DISTANCE = 130;
const POINTER_INFLUENCE_RADIUS = 170;
const POINTER_FORCE = 0.014;

const pointer = {
    x: 0,
    y: 0,
    active: false
};

class Particle {
    constructor(canvasWidth, canvasHeight) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.velocityX = (Math.random() - 0.5) * 0.24;
        this.velocityY = (Math.random() - 0.5) * 0.24;
        this.radius = Math.random() * 2 + 1;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
    }
    
    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;

        if (pointer.active) {
            const dx = pointer.x - this.x;
            const dy = pointer.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > 0 && distance < POINTER_INFLUENCE_RADIUS) {
                // Força proporcional à proximidade para efeito responsivo sem "saltos" bruscos.
                const intensity = 1 - (distance / POINTER_INFLUENCE_RADIUS);
                this.velocityX += (dx / distance) * POINTER_FORCE * intensity;
                this.velocityY += (dy / distance) * POINTER_FORCE * intensity;
            }
        }

        // Clamp + amortecimento evitam aceleração acumulada e jitter visual.
        this.velocityX = Math.max(Math.min(this.velocityX, 0.55), -0.55);
        this.velocityY = Math.max(Math.min(this.velocityY, 0.55), -0.55);

        this.velocityX *= 0.995;
        this.velocityY *= 0.995;

        if (this.x < 0 || this.x > this.canvasWidth) this.velocityX *= -1;
        if (this.y < 0 || this.y > this.canvasHeight) this.velocityY *= -1;
    }
    
    draw(context) {
        context.fillStyle = 'rgba(226, 232, 240, 0.18)';
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fill();
    }
    
    drawConnectionTo(otherParticle, context) {
        const dx = this.x - otherParticle.x;
        const dy = this.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < CONNECTION_DISTANCE) {
            const opacity = 0.45 - (distance / (CONNECTION_DISTANCE * 1.3));
            context.strokeStyle = `rgba(203, 213, 225, ${Math.max(opacity, 0.05)})`;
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

const FRAME_INTERVAL_MS = 1000 / 30;
const SCROLL_IDLE_MS = 150;
let lastFrameTime = 0;
let isScrolling = false;
let scrollIdleTimer = null;
let frameRequestId = null;

function renderFrame() {
    canvasContext.clearRect(0, 0, canvas.width, canvas.height);
    particleSystem.forEach((particle, index) => {
        particle.update();
        particle.draw(canvasContext);
        for (let j = index + 1; j < particleSystem.length; j++) {
            particle.drawConnectionTo(particleSystem[j], canvasContext);
        }
    });
}

function shouldAnimate() {
    return !reducedMotion.matches && !isScrolling && !document.hidden;
}

function scheduleFrame() {
    if (frameRequestId === null && shouldAnimate()) {
        frameRequestId = requestAnimationFrame(animateParticles);
    }
}

// Limita a 30fps e para totalmente durante scroll ou aba oculta, liberando a main thread/GPU.
export function animateParticles(timestamp = performance.now()) {
    frameRequestId = null;
    if (!shouldAnimate()) return;

    if (timestamp - lastFrameTime >= FRAME_INTERVAL_MS) {
        lastFrameTime = timestamp;
        renderFrame();
    }
    scheduleFrame();
}

// O evento scroll não propaga; a captura pega qualquer contêiner rolável.
window.addEventListener('scroll', () => {
    isScrolling = true;
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
        isScrolling = false;
        scheduleFrame();
    }, SCROLL_IDLE_MS);
}, { capture: true, passive: true });

document.addEventListener('visibilitychange', scheduleFrame);

reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
        if (frameRequestId !== null) cancelAnimationFrame(frameRequestId);
        frameRequestId = null;
        renderFrame();
    } else {
        scheduleFrame();
    }
});

if (reducedMotion.matches) {
    renderFrame();
} else {
    scheduleFrame();
}

window.addEventListener('mousemove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
});

window.addEventListener('mouseleave', () => {
    pointer.active = false;
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particleSystem.forEach(particle => {
        particle.canvasWidth = canvas.width;
        particle.canvasHeight = canvas.height;
    });
});