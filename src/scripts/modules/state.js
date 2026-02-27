// estado.js - variáveis globais e referências ao DOM

export const terminalInput = document.getElementById('term-input');
export const terminalOutput = document.getElementById('term-output');
export const mainDisplay = document.getElementById('display-screen');
export const breadcrumb = document.getElementById('current-path');
export const osContainer = document.querySelector('.os-container');

// indicadores de modo / posição
export let terminalOnLeft = true;
export let hackMode = false;
export let matrixMode = false;

// funções de alteração de estado
export function toggleTerminalPosition() {
    terminalOnLeft = !terminalOnLeft;
    if (terminalOnLeft) {
        osContainer.classList.remove('terminal-right');
    } else {
        osContainer.classList.add('terminal-right');
    }
}

export function toggleHackMode() {
    hackMode = !hackMode;
    document.body.classList.toggle('hackmode', hackMode);
}

export function toggleMatrixMode() {
    matrixMode = !matrixMode;
    // a animação verifica a flag na próxima iteração
}
