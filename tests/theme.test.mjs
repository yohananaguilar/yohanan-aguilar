import test from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './helpers/fake-dom.mjs';

const dom = installFakeDom();
const { applyTheme, getCurrentTheme, initTheme, listThemes } =
    await import('../src/scripts/modules/terminal/features/theme.js');
const { themes } = await import('../src/scripts/modules/terminal/features/theme-catalog.js');
const { palette } = await import('../src/scripts/modules/core/palette.js');

const rootProperties = () => document.documentElement.style.properties;

test('aplica um tema, grava a escolha e atualiza o data-theme', () => {
    assert.equal(applyTheme('dracula'), true);
    assert.equal(getCurrentTheme(), 'dracula');
    assert.equal(document.body.dataset.theme, 'dracula');
    assert.equal(rootProperties()['--neon-green'], '#bd93f9');
});

test('tema inexistente é rejeitado sem alterar a escolha salva', () => {
    applyTheme('retro');
    assert.equal(applyTheme('nao-existe'), false);
    assert.equal(applyTheme('constructor'), false);
    assert.equal(applyTheme(undefined), false);
    assert.equal(getCurrentTheme(), 'retro');
});

test('trocar de tema remove as variáveis do tema anterior', () => {
    applyTheme('light');
    assert.equal(rootProperties()['--surface-card'], themes.light['--surface-card']);

    applyTheme('green');
    // O tema verde não define --surface-card; sobra o valor padrão do CSS, não o do tema claro.
    assert.equal(rootProperties()['--surface-card'], undefined);
    assert.equal(rootProperties()['--neon-green'], '#4ade80');
});

test('o tema claro define todas as variáveis de superfície e texto', () => {
    const required = [
        '--surface-card',
        '--surface-terminal',
        '--text-main',
        '--text-muted',
        '--text-on-accent',
        '--particle-dot'
    ];
    for (const property of required) {
        assert.ok(themes.light[property], `${property} ausente no tema light`);
    }
    assert.ok(listThemes().includes('light'));
});

test('a paleta do canvas acompanha o tema aplicado', () => {
    applyTheme('light');
    assert.equal(palette.dot, themes.light['--particle-dot']);
    assert.equal(palette.lineRgb, themes.light['--particle-line']);
});

test('sem escolha salva, segue a preferência de tema claro do sistema', () => {
    localStorage.clear();
    dom.setSystemLight(false);
    assert.equal(getCurrentTheme(), 'green');

    dom.setSystemLight(true);
    assert.equal(getCurrentTheme(), 'light');
});

test('a escolha manual prevalece sobre a preferência do sistema', () => {
    dom.setSystemLight(true);
    applyTheme('hacker');
    assert.equal(getCurrentTheme(), 'hacker');
});

test('initTheme restaura o tema salvo e reage à mudança do sistema só sem escolha manual', () => {
    localStorage.setItem('portfolio-theme', 'hacker');
    initTheme();
    assert.equal(document.body.dataset.theme, 'hacker');

    dom.setSystemLight(true);
    assert.equal(document.body.dataset.theme, 'hacker');

    localStorage.clear();
    dom.setSystemLight(false);
    assert.equal(document.body.dataset.theme, 'green');
    dom.setSystemLight(true);
    assert.equal(document.body.dataset.theme, 'light');
});

test('um valor salvo inválido cai no padrão do sistema', () => {
    dom.setSystemLight(false);
    localStorage.setItem('portfolio-theme', 'constructor');
    assert.equal(getCurrentTheme(), 'green');
});
