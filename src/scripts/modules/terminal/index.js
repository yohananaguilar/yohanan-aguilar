// Orquestra entrada do terminal, histórico e autocomplete.
import {
    terminalInput,
    terminalOutput
} from '../core/state.js';
import { processCommand, getAutocompleteCommands } from './commands/index.js';
import { createCommandHistory } from './input/history.js';
import { handleAutocomplete } from './input/autocomplete.js';
import { initTheme } from './features/theme.js';

const commandHistory = createCommandHistory(terminalInput);

initTheme();

terminalInput.addEventListener('keydown', async (event) => {
    if (event.key === 'Tab') {
        event.preventDefault();
        handleAutocomplete(terminalInput, terminalOutput, getAutocompleteCommands());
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

// Atalhos clicáveis: executam o comando como se tivesse sido digitado.
document.querySelector('.quick-actions').addEventListener('click', async (event) => {
    const chip = event.target.closest('[data-command]');
    if (!chip) return;
    commandHistory.save(chip.dataset.command);
    await processCommand(chip.dataset.command);
    terminalInput.focus();
});

// Expõe execução de comando para ações de UI (cards e botões).
window.executeCommand = async (command) => {
    await processCommand(command);
};