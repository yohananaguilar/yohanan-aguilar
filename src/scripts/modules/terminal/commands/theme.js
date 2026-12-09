// Comando theme: lista e aplica temas visuais.
import { terminalOutput } from '../../core/state.js';
import { applyTheme, getCurrentTheme, listThemes } from '../features/theme.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage,
    escapeHtml
} from './output.js';

export function handleThemeCommand(themeArg) {
    if (!themeArg || themeArg === 'list') {
        appendTerminalMessage(
            terminalOutput,
            `<div class="sys-msg">Temas disponíveis: ${listThemes().join(', ')}</div>`
        );
        appendTerminalMessage(
            terminalOutput,
            `<div class="sys-msg">Tema atual: <span class="highlight">${getCurrentTheme()}</span></div>`
        );
        return;
    }

    const applied = applyTheme(themeArg);
    if (!applied) {
        appendErrorMessage(
            terminalOutput,
            `theme: ${escapeHtml(themeArg)}: tema inválido. Use <span class="highlight">theme list</span>.`
        );
        return;
    }

    appendSuccessMessage(terminalOutput, `Tema <b>${escapeHtml(themeArg)}</b> aplicado com sucesso.`);
}
