// Dispatcher dos comandos do terminal; o registro fica em registry.js.
import { terminalOutput } from '../../core/state.js';
import { initTerminalFileSystem } from '../features/filesystem.js';
import { isProMode } from '../features/mode.js';
import { commandLookup } from './registry.js';
import { appendTerminalMessage, appendErrorMessage, escapeHtml } from './output.js';

export { openSection } from './navigation.js';
export { listCommands, getAutocompleteCommands, getArgumentCompletions } from './registry.js';

initTerminalFileSystem();

export async function processCommand(rawCommand) {
    const command = rawCommand.trim();

    appendTerminalMessage(
        terminalOutput,
        `<div class="cmd-entry"><span class="prompt">$&gt;</span> ${escapeHtml(command)}</div>`
    );

    const [commandName, ...rawArguments] = command.split(/\s+/);
    const name = commandName.toLowerCase();
    const argument = rawArguments.join(' ').trim();
    const entry = commandLookup.get(name);

    if (entry) {
        await entry.run(argument, name);
    } else if (name !== '') {
        if (isProMode()) {
            appendErrorMessage(
                terminalOutput,
                `bash: ${escapeHtml(name)}: comando não encontrado. Use <span class="highlight">help</span> para ver as opções.`
            );
        } else {
            appendErrorMessage(
                terminalOutput,
                `Comando inválido. Digite <span class="highlight">help</span>.`
            );
        }
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
