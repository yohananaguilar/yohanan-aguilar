// Autocomplete de comandos com TAB e sugestão de prefixo comum.
function getMatches(currentValue, availableCommands) {
    if (!currentValue) return [];
    return availableCommands.filter(command => command.startsWith(currentValue));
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

export function handleAutocomplete(terminalInput, terminalOutput, availableCommands) {
    const rawValue = terminalInput.value;
    const currentValue = rawValue.trim().toLowerCase();
    const matches = getMatches(currentValue, availableCommands);

    if (matches.length === 1) {
        terminalInput.value = matches[0];
        return;
    }

    if (matches.length > 1) {
        const commonPrefix = getCommonPrefix(matches);
        if (commonPrefix.length > currentValue.length) {
            terminalInput.value = commonPrefix;
            return;
        }

        terminalOutput.insertAdjacentHTML('beforeend', `<div class="sys-msg">Sugestões: ${matches.join('  ')}</div>`);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
}
