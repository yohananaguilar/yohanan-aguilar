// Estado global compartilhado entre os módulos da interface.

export const terminalInput = document.getElementById('term-input');
export const terminalOutput = document.getElementById('term-output');
export const mainDisplay = document.getElementById('display-screen');
export const routeAnnouncer = document.getElementById('route-announcer');
export const breadcrumb = document.getElementById('current-path');
export const osContainer = document.querySelector('.os-container');

export let terminalOnLeft = true;

export function toggleTerminalPosition() {
    terminalOnLeft = !terminalOnLeft;
    if (terminalOnLeft) {
        osContainer.classList.remove('terminal-right');
    } else {
        osContainer.classList.add('terminal-right');
    }
}
