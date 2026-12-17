// Catálogo de temas visuais: cada tema sobrescreve variáveis CSS definidas em styles/modules/base.css.
export const themes = {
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
    },
    // Contrastes conferidos para WCAG AA: texto #1a1d24 sobre fundo claro, destaque #166534 sobre superfícies claras.
    light: {
        'color-scheme': 'light',
        '--bg-dark': '#eef1f5',
        '--bg-gradient-top': '#ffffff',
        '--canvas-from': '#ffffff',
        '--canvas-to': '#e3e8ef',
        '--panel-bg': 'rgba(255, 255, 255, 0.86)',
        '--panel-bg-strong': 'rgba(255, 255, 255, 0.96)',
        '--surface-card': 'rgba(255, 255, 255, 0.82)',
        '--surface-bar': 'rgba(244, 246, 250, 0.9)',
        '--surface-terminal': 'rgba(244, 246, 250, 0.92)',
        '--surface-terminal-header': 'rgba(233, 237, 244, 0.95)',
        '--surface-terminal-input': 'rgba(240, 243, 248, 0.98)',
        '--surface-terminal-focus': 'rgba(255, 255, 255, 1)',
        '--surface-chip': 'rgba(15, 23, 42, 0.06)',
        '--surface-boot': '#f5f7fb',
        '--surface-boot-logs': 'rgba(255, 255, 255, 0.9)',
        '--border-color': 'rgba(71, 85, 105, 0.35)',
        '--border-card': 'rgba(71, 85, 105, 0.28)',
        '--neon-green': '#166534',
        '--neon-blue': '#1e293b',
        '--accent-purple': '#475569',
        '--accent-green-soft': '#15803d',
        '--accent-green-border': 'rgba(22, 101, 52, 0.4)',
        '--text-main': '#1a1d24',
        '--text-muted': '#475569',
        '--text-heading': '#0f172a',
        '--text-command': '#334155',
        '--text-on-accent': '#ffffff',
        '--text-error': '#991b1b',
        '--text-ready': '#166534',
        '--shadow-color': 'rgba(15, 23, 42, 0.18)',
        '--scrollbar-thumb': 'rgba(71, 85, 105, 0.45)',
        '--scrollbar-thumb-hover': 'rgba(51, 65, 85, 0.7)',
        '--glow': 'rgba(0, 0, 0, 0)',
        '--scanline': 'rgba(0, 0, 0, 0)',
        '--particle-dot': 'rgba(51, 65, 85, 0.22)',
        '--particle-line': '71, 85, 105'
    }
};
