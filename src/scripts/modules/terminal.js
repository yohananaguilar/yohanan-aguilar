import {
    terminalInput,
    terminalOutput,
    terminalOnLeft,
    hackMode,
    matrixMode,
    toggleTerminalPosition,
    toggleHackMode,
    toggleMatrixMode
} from './state.js';
import { views, navigateToView } from './router.js';

function showSecret() {
    const art = `
         _____ _                 _       _   
        / ____| |               | |     | |  
       | (___ | |__   ___   ___ | |_ ___| |__
        \___ \| '_ \ / _ \ / _ \| __/ __| '_ \
        ____) | | | | (_) | (_) | || (__| | | |
       |_____/|_| |_|\___/ \___/ \__\___|_| |_|
    `;
    terminalOutput.innerHTML += `<div class="cmd-success"><pre>${art}</pre></div>`;
}

// Entrada do terminal
terminalInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const command = terminalInput.value.toLowerCase().trim();
        terminalInput.value = '';
        if (command === '') return;
        processCommand(command);
    }
});

export function processCommand(command) {
    terminalOutput.innerHTML += `<div><span class="prompt">$&gt;</span> ${command}</div>`;

    if (command === 'help') {
        terminalOutput.innerHTML += `
            <div class="cmd-success">
                <b>> Comandos Disponíveis:</b><br>
                <b>whoami</b>        - Mostra informações sobre mim<br>
                <b>about</b>         - Perfil profissional<br>
                <b>stack</b>         - Tecnologias que uso<br>
                <b>projects</b>      - Projetos desenvolvidos<br>
                <b>contact</b>       - Informações de contato<br>
                <b>swap-terminal</b> - Inverte posição do terminal esquerda/direita<br>
                <b>hackmode</b>      - Ativa modo visual hacker (cores invertidas)<br>
                <b>matrix</b>        - Liga/desliga chuva Matrix no fundo<br>
                <b>secret</b>        - Exibe mensagem oculta
                <b>clear</b>         - Limpa o terminal
            </div>
        `;
    }
    else if (command === 'swap-terminal') {
        toggleTerminalPosition();
        const side = terminalOnLeft ? 'esquerdo' : 'direito';
        terminalOutput.innerHTML += `<div class="cmd-success">Terminal movido para o lado ${side}.</div>`;
    }
    else if (command === 'hackmode') {
        toggleHackMode();
        terminalOutput.innerHTML += `<div class="cmd-success">Hack mode ${hackMode ? 'ativado' : 'desativado'}.</div>`;
    }
    else if (command === 'matrix') {
        toggleMatrixMode();
        terminalOutput.innerHTML += `<div class="cmd-success">Matrix ${matrixMode ? 'ativada' : 'desativada'}.</div>`;
    }
    else if (command === 'secret') {
        showSecret();
    }
    else if (views[command]) {
        terminalOutput.innerHTML += `<div class="cmd-success">Carregando módulo ${command}...</div>`;
        navigateToView(command);
    }
    else if (command === 'clear') {
        terminalOutput.innerHTML = '';
    }
    else if (command !== '') {
        terminalOutput.innerHTML += `<div class="cmd-error">bash: ${command}: command not found. Digite 'help' para ver as opções.</div>`;
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// torna acessível globalmente para os `onclick` dos cards
window.executeCommand = processCommand;