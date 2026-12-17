// Teclado do terminal: Tab, setas, Ctrl+L, Ctrl+C e Enter.
import { processCommand, getAutocompleteCommands, getArgumentCompletions } from '../commands/index.js';
import { appendTerminalMessage, escapeHtml } from '../commands/output.js';
import { handleAutocomplete } from './autocomplete.js';

export function runAutocomplete(terminalInput, terminalOutput) {
    handleAutocomplete(terminalInput, terminalOutput, getAutocompleteCommands(), getArgumentCompletions);
}

// Ctrl+C só é interceptado sem texto selecionado; com seleção continua sendo "copiar".
function hasSelection(terminalInput) {
    return terminalInput.selectionStart !== terminalInput.selectionEnd;
}

export function bindKeyboard({ terminalInput, terminalOutput, history, onSubmit }) {
    terminalInput.addEventListener('keydown', async (event) => {
        if (event.key === 'Tab') {
            event.preventDefault();
            runAutocomplete(terminalInput, terminalOutput);
            return;
        }

        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            history.navigate(event.key);
            return;
        }

        if (event.ctrlKey && event.key.toLowerCase() === 'l') {
            event.preventDefault();
            terminalOutput.innerHTML = '';
            return;
        }

        if (event.ctrlKey && event.key.toLowerCase() === 'c' && !hasSelection(terminalInput)) {
            event.preventDefault();
            appendTerminalMessage(
                terminalOutput,
                `<div class="cmd-entry"><span class="prompt">$&gt;</span> ${escapeHtml(terminalInput.value)}^C</div>`
            );
            terminalInput.value = '';
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
            return;
        }

        if (event.key === 'Enter') {
            const command = terminalInput.value.trim();
            terminalInput.value = '';
            if (command === '') return;
            history.save(command);
            onSubmit();
            await processCommand(command);
        }
    });
}
