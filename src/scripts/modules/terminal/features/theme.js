// Aplicação e persistência dos temas visuais (os dados ficam em theme-catalog.js).
import { themes } from './theme-catalog.js';
import { refreshPalette } from '../../core/palette.js';

const STORAGE_KEY = 'portfolio-theme';
const DEFAULT_THEME = 'green';

// Variáveis aplicadas pelo tema atual, para removê-las ao trocar (senão as do tema anterior ficariam grudadas).
let appliedProperties = [];

function hasTheme(name) {
    // hasOwn evita aceitar chaves herdadas (ex.: "constructor") como tema válido.
    return typeof name === 'string' && Object.hasOwn(themes, name);
}

function systemDefaultTheme() {
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : DEFAULT_THEME;
}

export function listThemes() {
    return Object.keys(themes);
}

// Sem escolha salva, segue a preferência do sistema operacional.
export function getCurrentTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return hasTheme(saved) ? saved : systemDefaultTheme();
}

function paintTheme(themeName) {
    const rootStyle = document.documentElement.style;
    appliedProperties.forEach(property => rootStyle.removeProperty(property));

    appliedProperties = Object.keys(themes[themeName]);
    Object.entries(themes[themeName]).forEach(([property, value]) => {
        rootStyle.setProperty(property, value);
    });

    // Permite que o CSS ajuste detalhes específicos de cada tema (ex.: botões do tema hacker).
    document.body.dataset.theme = themeName;
    refreshPalette();
}

export function applyTheme(themeName) {
    if (!hasTheme(themeName)) return false;

    paintTheme(themeName);
    localStorage.setItem(STORAGE_KEY, themeName);
    return true;
}

// Mudança da preferência do sistema só vale enquanto o usuário não escolheu um tema manualmente.
function followSystemPreference() {
    window.matchMedia?.('(prefers-color-scheme: light)').addEventListener('change', () => {
        if (!hasTheme(localStorage.getItem(STORAGE_KEY))) paintTheme(systemDefaultTheme());
    });
}

export function initTheme() {
    paintTheme(getCurrentTheme());
    followSystemPreference();
}
