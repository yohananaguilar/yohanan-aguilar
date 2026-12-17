// Partícula do canvas de fundo: movimento, reação ao ponteiro e desenho das conexões.
import { palette } from './palette.js';

export const PARTICLE_COUNT = 36;

// Ajustes finos de densidade e interação (equilíbrio entre estética e custo de render).
const CONNECTION_DISTANCE = 130;
const POINTER_INFLUENCE_RADIUS = 170;
const POINTER_FORCE = 0.014;

export const pointer = {
    x: 0,
    y: 0,
    active: false
};

export class Particle {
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
                const intensity = 1 - distance / POINTER_INFLUENCE_RADIUS;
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
        context.fillStyle = palette.dot;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fill();
    }

    drawConnectionTo(otherParticle, context) {
        const dx = this.x - otherParticle.x;
        const dy = this.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < CONNECTION_DISTANCE) {
            const opacity = 0.45 - distance / (CONNECTION_DISTANCE * 1.3);
            context.strokeStyle = `rgba(${palette.lineRgb}, ${Math.max(opacity, 0.05)})`;
            context.lineWidth = 0.5;
            context.beginPath();
            context.moveTo(this.x, this.y);
            context.lineTo(otherParticle.x, otherParticle.y);
            context.stroke();
        }
    }
}
