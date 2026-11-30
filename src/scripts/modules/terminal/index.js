// Orquestra entrada do terminal, histórico, autocomplete e chips de comandos.
import {
    terminalInput,
    terminalOutput,
    commandChips
} from '../core/state.js';
import { processCommand, getAutocompleteCommands } from './commands/index.js';
import { createCommandHistory } from './input/history.js';
import { handleAutocomplete } from './input/autocomplete.js';
import { initTheme } from './features/theme.js';
import { renderModeIndicator } from './features/mode.js';

const commandHistory = createCommandHistory(terminalInput);

// Comandos que exigem argumento: o chip só preenche o input em vez de executar.
const commandsWithArguments = new Set(['cd', 'cat', 'ghuser', 'ghpins', 'theme', 'mode']);

// Chips substituem o Tab no mobile e reduzem a memorização de comandos.
function renderCommandChips() {
    commandChips.replaceChildren(...getAutocompleteCommands().map(name => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'command-chip';
        chip.textContent = name;
        chip.addEventListener('click', async () => {
            if (commandsWithArguments.has(name)) {
                terminalInput.value = `${name} `;
                terminalInput.focus();
                return;
            }
            commandHistory.save(name);
            await processCommand(name);
            renderCommandChips();
        });
        return chip;
    }));
}

initTheme();
renderModeIndicator();
renderCommandChips();

terminalInput.addEventListener('keydown', async (event) => {
    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
        event.preventDefault();
        terminalOutput.innerHTML = '';
        return;
    }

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
        // Re-renderiza porque "mode" altera a lista de comandos disponíveis.
        renderCommandChips();
    }
});

// Expõe execução de comando para ações de UI (cards e botões).
window.executeCommand = async (command) => {
    await processCommand(command);
    renderCommandChips();
};
