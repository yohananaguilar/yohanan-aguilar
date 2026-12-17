// Autocomplete com TAB: nomes de comandos, argumentos e prefixo comum.
import { appendTerminalMessage, escapeHtml } from '../commands/output.js';

function startsWithIgnoreCase(text, prefix) {
    return text.toLowerCase().startsWith(prefix.toLowerCase());
}

function getCommonPrefix(words) {
    if (words.length === 0) return '';

    let prefix = words[0];

    for (let i = 1; i < words.length; i++) {
        while (!words[i].startsWith(prefix) && prefix.length > 0) {
            prefix = prefix.slice(0, -1);
        }
    }

    return prefix;
}

// Calcula o novo valor do input e as sugestões a listar, sem tocar no DOM.
export function resolveCompletion(rawValue, availableCommands, getArgumentCompletions = () => []) {
    const value = rawValue.trimStart();
    if (!value) return { value: rawValue, suggestions: [] };

    const separatorIndex = value.search(/\s/);
    let prefix;
    let candidates;
    let buildValue;
    let displayOffset = 0;

    if (separatorIndex === -1) {
        prefix = value;
        candidates = availableCommands.filter(command => startsWithIgnoreCase(command, prefix));
        buildValue = candidate => candidate;
    } else {
        const commandName = value.slice(0, separatorIndex).toLowerCase();
        prefix = value.slice(separatorIndex).trimStart();
        candidates = getArgumentCompletions(commandName, prefix).filter(candidate =>
            startsWithIgnoreCase(candidate, prefix)
        );
        buildValue = candidate => `${commandName} ${candidate}`;
        // Em caminhos, lista só o último segmento de cada sugestão.
        displayOffset = prefix.lastIndexOf('/') + 1;
    }

    if (candidates.length === 0) return { value: rawValue, suggestions: [] };
    if (candidates.length === 1) return { value: buildValue(candidates[0]), suggestions: [] };

    const commonPrefix = getCommonPrefix(candidates);
    if (commonPrefix.length > prefix.length) {
        return { value: buildValue(commonPrefix), suggestions: [] };
    }

    return {
        value: rawValue,
        suggestions: candidates.map(candidate => candidate.slice(displayOffset))
    };
}

export function handleAutocomplete(terminalInput, terminalOutput, availableCommands, getArgumentCompletions) {
    const result = resolveCompletion(terminalInput.value, availableCommands, getArgumentCompletions);
    terminalInput.value = result.value;

    if (result.suggestions.length > 0) {
        const list = result.suggestions.map(escapeHtml).join('  ');
        appendTerminalMessage(terminalOutput, `<div class="sys-msg">Sugestões: ${list}</div>`);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
}
