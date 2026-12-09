// Efeito decrypt nos títulos das views.
import { reducedMotion } from './motion.js';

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
