// Mensagens de ajuda e controle de modo do terminal.
import { getTerminalMode, setTerminalMode, listTerminalModes, isProMode } from '../features/mode.js';
import { appendTerminalMessage, appendErrorMessage, appendSuccessMessage, escapeHtml } from './output.js';

// A lista de comandos vem do registro em commands/index.js, para ajuda e execução nunca divergirem.
export function showHelp(terminalOutput, commands) {
    const modeLabel = isProMode() ? 'pro' : 'básico';
    const rows = commands
        .map(command => {
            const aliases = command.aliases?.length ? ` (alias: ${command.aliases.join(', ')})` : '';
            return `<div><b>${escapeHtml(command.usage ?? command.name)}</b> - ${escapeHtml(command.description)}${aliases}</div>`;
        })
        .join('');

    appendTerminalMessage(
        terminalOutput,
        `
        <div class="cmd-success">
            <b>&gt; Comandos disponíveis (modo ${modeLabel}):</b>
            ${rows}
        </div>
    `
    );
    const modeHint = isProMode()
        ? 'Use <b>mode basic</b> para ver só os comandos essenciais.'
        : 'Lista resumida: os demais comandos (ls, cd, cat…) funcionam, mas só aparecem no <b>mode pro</b>.';
    appendTerminalMessage(
        terminalOutput,
        `<div class="sys-msg">Modo atual: <span class="highlight">${getTerminalMode()}</span>. ${modeHint}</div>`
    );
}

export function handleModeCommand(terminalOutput, modeArg) {
    const normalizedMode = modeArg.toLowerCase();

    if (!normalizedMode || normalizedMode === 'list') {
        appendTerminalMessage(
            terminalOutput,
            `<div class="sys-msg">Modos disponíveis: ${listTerminalModes().join(', ')}</div>`
        );
        appendTerminalMessage(
            terminalOutput,
            `<div class="sys-msg">Modo atual: <span class="highlight">${getTerminalMode()}</span></div>`
        );
        return;
    }

    const updated = setTerminalMode(normalizedMode);
    if (!updated) {
        appendErrorMessage(
            terminalOutput,
            `mode: ${normalizedMode}: modo inválido. Use <span class="highlight">mode list</span>.`
        );
        return;
    }

    appendSuccessMessage(terminalOutput, `Modo alterado para <b>${normalizedMode}</b>.`);
}
