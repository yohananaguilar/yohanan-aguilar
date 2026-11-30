// Autocomplete de comandos com TAB, sugestão de prefixo comum e "Você quis dizer...?".
function getMatches(currentValue, availableCommands) {
    // Campo vazio lista todos os comandos (reconhecimento em vez de memorização).
    if (!currentValue) return [...availableCommands];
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

function editDistance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, index) => index);

    for (let i = 1; i <= a.length; i++) {
        let previous = row[0];
        row[0] = i;
        for (let j = 1; j <= b.length; j++) {
            const current = row[j];
            row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
            previous = current;
        }
    }

    return row[b.length];
}

export function suggestCommand(input, candidates) {
    if (!input) return null;

    const byPrefix = candidates.find(candidate => candidate.startsWith(input));
    if (byPrefix) return byPrefix;

    // Tolerância proporcional ao tamanho evita sugerir "cd" para qualquer termo curto.
    const maxDistance = Math.min(2, Math.max(1, Math.floor(input.length / 3)));
    let best = { name: null, distance: Infinity };

    for (const candidate of candidates) {
        const distance = editDistance(input, candidate);
        if (distance < best.distance) best = { name: candidate, distance };
    }

    return best.distance <= maxDistance ? best.name : null;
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

        terminalOutput.innerHTML += `<div class="sys-msg">Sugestões: ${matches.join('  ')}</div>`;
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
}
