// Canvas animado de fundo: laço de animação, eventos e ciclo de vida das partículas.
import { reducedMotion } from './motion.js';
import { PARTICLE_COUNT, Particle, pointer } from './particle.js';

const FRAME_INTERVAL_MS = 1000 / 30;
const SCROLL_IDLE_MS = 150;

const particleSystem = [];
let canvas = null;
let canvasContext = null;
let lastFrameTime = 0;
let isScrolling = false;
let scrollIdleTimer = null;
let frameRequestId = null;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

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
function animateParticles(timestamp = performance.now()) {
    frameRequestId = null;
    if (!shouldAnimate()) return;

    if (timestamp - lastFrameTime >= FRAME_INTERVAL_MS) {
        lastFrameTime = timestamp;
        renderFrame();
    }
    scheduleFrame();
}

function bindEvents() {
    // O evento scroll não propaga; a captura pega qualquer contêiner rolável.
    window.addEventListener(
        'scroll',
        () => {
            isScrolling = true;
            clearTimeout(scrollIdleTimer);
            scrollIdleTimer = setTimeout(() => {
                isScrolling = false;
                scheduleFrame();
            }, SCROLL_IDLE_MS);
        },
        { capture: true, passive: true }
    );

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

    window.addEventListener('mousemove', event => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
    });

    window.addEventListener('mouseleave', () => {
        pointer.active = false;
    });

    window.addEventListener('resize', () => {
        resizeCanvas();
        particleSystem.forEach(particle => {
            particle.canvasWidth = canvas.width;
            particle.canvasHeight = canvas.height;
        });
    });
}

export function initParticles() {
    canvas = document.getElementById('cyber-canvas');
    canvasContext = canvas.getContext('2d');
    resizeCanvas();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particleSystem.push(new Particle(canvas.width, canvas.height));
    }

    bindEvents();

    if (reducedMotion.matches) {
        renderFrame();
    } else {
        scheduleFrame();
    }
}
