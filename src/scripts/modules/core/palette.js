// Cores do canvas lidas das variáveis CSS do tema ativo (atualizadas só quando o tema muda, não a cada quadro).
export const palette = {
    dot: 'rgba(226, 232, 240, 0.18)',
    lineRgb: '203, 213, 225'
};

export function refreshPalette() {
    const style = getComputedStyle(document.documentElement);
    const dot = style.getPropertyValue('--particle-dot').trim();
    const line = style.getPropertyValue('--particle-line').trim();

    if (dot) palette.dot = dot;
    if (line) palette.lineRgb = line;
}
