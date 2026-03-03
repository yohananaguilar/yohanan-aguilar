// Histórico de comandos com navegação por setas.
export function createCommandHistory(terminalInput) {
    const commandHistory = [];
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
        commandHistory.push(command);
        historyIndex = -1;
    }

    return {
        save,
        navigate
    };
}
