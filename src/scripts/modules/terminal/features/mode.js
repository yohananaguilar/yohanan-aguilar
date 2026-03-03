// Controle do modo de uso do terminal: basic e pro.

const MODE_STORAGE_KEY = 'terminal-mode';
const VALID_MODES = ['basic', 'pro'];

export function getTerminalMode() {
    const saved = localStorage.getItem(MODE_STORAGE_KEY);
    if (VALID_MODES.includes(saved)) return saved;
    return 'basic';
}

export function setTerminalMode(mode) {
    const normalizedMode = (mode || '').toLowerCase().trim();
    if (!VALID_MODES.includes(normalizedMode)) return false;

    localStorage.setItem(MODE_STORAGE_KEY, normalizedMode);
    return true;
}

export function isProMode() {
    return getTerminalMode() === 'pro';
}

export function listTerminalModes() {
    return [...VALID_MODES];
}
