// Estado global compartilhado entre os módulos da interface.

export const terminalInput = document.getElementById('term-input');
export const terminalOutput = document.getElementById('term-output');
export const terminalTitle = document.querySelector('.terminal-title');
export const commandChips = document.getElementById('command-chips');
export const mainDisplay = document.getElementById('display-screen');
export const breadcrumb = document.getElementById('current-path');
export const osContainer = document.querySelector('.os-container');

export let terminalOnLeft = true;
export let hackMode = false;
export let matrixMode = false;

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
}
