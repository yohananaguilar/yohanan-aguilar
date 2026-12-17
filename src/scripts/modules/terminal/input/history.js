// Histórico de comandos com navegação por setas, persistido em localStorage.
const HISTORY_KEY = 'terminal-history';
const MAX_ENTRIES = 50;

function loadHistory(storage) {
    try {
        const saved = JSON.parse(storage.getItem(HISTORY_KEY));
        return Array.isArray(saved) ? saved.filter(item => typeof item === 'string').slice(-MAX_ENTRIES) : [];
    } catch {
        return [];
    }
}

function saveHistory(storage, entries) {
    try {
        storage.setItem(HISTORY_KEY, JSON.stringify(entries));
    } catch {
        // Sem storage disponível (modo privado, cota cheia), o histórico vale só para a sessão da página.
    }
}

export function createCommandHistory(terminalInput, storage = globalThis.localStorage) {
    const commandHistory = loadHistory(storage);
    let historyIndex = -1;

    function navigate(key) {
        if (commandHistory.length === 0) return;

        if (key === 'ArrowUp') {
            if (historyIndex < commandHistory.length - 1) {
                historyIndex += 1;
            }

            terminalInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
            return;
        }

        if (key === 'ArrowDown') {
            if (historyIndex > 0) {
                historyIndex -= 1;
                terminalInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
                return;
            }

            historyIndex = -1;
            terminalInput.value = '';
        }
    }

    function save(command) {
        historyIndex = -1;
        if (commandHistory.at(-1) === command) return;

        commandHistory.push(command);
        if (commandHistory.length > MAX_ENTRIES) commandHistory.shift();
        saveHistory(storage, commandHistory);
    }

    return {
        save,
        navigate
    };
}
