// Orquestra entrada do terminal, histórico e autocomplete.
import {
    terminalInput,
    terminalOutput
} from '../core/state.js';
import { processCommand, getAutocompleteCommands, getArgumentCompletions, openSection } from './commands/index.js';
import { getCurrentView, getRouteFromLocation } from '../core/router.js';
import { createCommandHistory } from './input/history.js';
import { handleAutocomplete } from './input/autocomplete.js';
import { initTheme } from './features/theme.js';

const commandHistory = createCommandHistory(terminalInput);

initTheme();

terminalInput.addEventListener('keydown', async (event) => {
    if (event.key === 'Tab') {
        event.preventDefault();
        handleAutocomplete(terminalInput, terminalOutput, getAutocompleteCommands(), getArgumentCompletions);
        return;
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        commandHistory.navigate(event.key);
        return;
    }

    if (event.key === 'Enter') {
        const command = terminalInput.value.trim();
        terminalInput.value = '';
        if (command === '') return;
        commandHistory.save(command);
        await processCommand(command);
    }
});

// Atalhos clicáveis (barra do terminal e botões das views): executam o comando como se tivesse sido digitado.
document.addEventListener('click', async (event) => {
    const trigger = event.target.closest('[data-command]');
    if (!trigger) return;

    const command = trigger.dataset.command;
    commandHistory.save(command);
    await processCommand(command);

});

// Botão voltar/avançar e edição manual da URL: abre a seção correspondente sem criar nova entrada no histórico.
window.addEventListener('hashchange', () => {
    const viewKey = getRouteFromLocation();
    if (viewKey && viewKey !== getCurrentView()) openSection(viewKey);
});
