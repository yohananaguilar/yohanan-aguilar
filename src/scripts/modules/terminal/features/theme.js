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
    }
};

const storageKey = 'portfolio-theme';

export function listThemes() {
    return Object.keys(themes);
}

export function getCurrentTheme() {
    return localStorage.getItem(storageKey) || 'green';
}

export function applyTheme(themeName) {
    const selected = themes[themeName];
    if (!selected) return false;

    const rootStyle = document.documentElement.style;
    Object.entries(selected).forEach(([variable, value]) => {
        rootStyle.setProperty(variable, value);
    });

    localStorage.setItem(storageKey, themeName);
    return true;
}

export function initTheme() {
    const saved = getCurrentTheme();
    applyTheme(saved);
}
