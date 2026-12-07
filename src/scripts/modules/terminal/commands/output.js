// Utilitários de renderização e sanitização de saída no terminal.

const secretArt = `
     _____ _                 _       _   
    / ____| |               | |     | |  
   | (___ | |__   ___   ___ | |_ ___| |__
    \___ \| '_ \ / _ \ / _ \| __/ __| '_ \
    ____) | | | | (_) | (_) | || (__| | | |
   |_____/|_| |_|\___/ \___/ \__\___|_| |_|
`;

export function showSecret(terminalOutput) {
    appendTerminalMessage(terminalOutput, `<div class="cmd-success"><pre>${secretArt}</pre></div>`);
}

// insertAdjacentHTML evita reserializar (e recriar) todo o histórico a cada mensagem.
export function appendTerminalMessage(terminalOutput, content) {
    terminalOutput.insertAdjacentHTML('beforeend', content);
}

export function appendErrorMessage(terminalOutput, message) {
    appendTerminalMessage(terminalOutput, `<div class="cmd-error">${message}</div>`);
}

export function appendSuccessMessage(terminalOutput, message) {
    appendTerminalMessage(terminalOutput, `<div class="cmd-success">${message}</div>`);
}

export function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}
