// Catálogo e persistência de temas visuais do terminal.
const themes = {
    green: {
        '--bg-dark': '#0b0b0c',
        '--neon-green': '#4ade80',
        '--neon-blue': '#e5e7eb',
        '--accent-green-soft': '#22c55e',
        '--accent-green-border': 'rgba(74, 222, 128, 0.35)'
    },
    dracula: {
        '--bg-dark': '#10111a',
        '--neon-green': '#bd93f9',
        '--neon-blue': '#f8f8f2',
        '--accent-green-soft': '#ff79c6',
        '--accent-green-border': 'rgba(189, 147, 249, 0.35)'
    },
    retro: {
        '--bg-dark': '#14110f',
        '--neon-green': '#f59e0b',
        '--neon-blue': '#fef3c7',
        '--accent-green-soft': '#fb923c',
        '--accent-green-border': 'rgba(245, 158, 11, 0.35)'
    },
    hacker: {
        '--bg-dark': '#09090b',
        '--neon-green': '#d1d5db',
        '--neon-blue': '#f5f7fa',
        '--accent-green-soft': '#9ca3af',
        '--accent-green-border': 'rgba(209, 213, 219, 0.35)'
    }
};

const storageKey = 'portfolio-theme';

export function listThemes() {
    return Object.keys(themes);
}

export function getCurrentTheme() {
    const saved = localStorage.getItem(storageKey);
    return Object.hasOwn(themes, saved) ? saved : 'green';
}

export function applyTheme(themeName) {
    // hasOwn evita aceitar chaves herdadas (ex.: "constructor") como tema válido.
    if (!Object.hasOwn(themes, themeName)) return false;
    const selected = themes[themeName];
    const rootStyle = document.documentElement.style;
    Object.entries(selected).forEach(([variable, value]) => {
        rootStyle.setProperty(variable, value);
    });

    // Permite que o CSS ajuste detalhes específicos de cada tema (ex.: botões do tema hacker).
    document.body.dataset.theme = themeName;
    localStorage.setItem(storageKey, themeName);
    return true;
}

export function initTheme() {
    const saved = getCurrentTheme();
    applyTheme(saved);
}
