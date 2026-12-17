// Inicializa o terminal: tema, diretório virtual, teclado, painel, atalhos clicáveis e rota.
import { terminalInput, terminalOutput } from '../core/state.js';
import { processCommand, openSection } from './commands/index.js';
import { getCurrentView, getRouteFromLocation } from '../core/router.js';
import { createCommandHistory } from './input/history.js';
import { bindKeyboard } from './input/keyboard.js';
import { initPanel } from './panel.js';
import { initTheme } from './features/theme.js';
import { initTerminalFileSystem } from './features/filesystem.js';

export function initTerminal() {
    initTheme();
    initTerminalFileSystem();

    const history = createCommandHistory(terminalInput);
    const panel = initPanel({ terminalInput, terminalOutput });

    bindKeyboard({
        terminalInput,
        terminalOutput,
        history,
        onSubmit: panel.expandOutputOnMobile
    });

    // Atalhos clicáveis (barra do terminal e botões das views): executam o comando como se tivesse sido digitado.
    document.addEventListener('click', async (event) => {
        const trigger = event.target.closest('[data-command]');
        if (!trigger) return;

        const command = trigger.dataset.command;
        history.save(command);
        await processCommand(command);
    });

    // Botão voltar/avançar e edição manual da URL: abre a seção correspondente sem criar nova entrada no histórico.
    window.addEventListener('hashchange', () => {
        const viewKey = getRouteFromLocation();
        if (viewKey && viewKey !== getCurrentView()) openSection(viewKey);
    });
}
