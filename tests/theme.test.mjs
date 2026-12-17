import test from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './helpers/fake-dom.mjs';

installFakeDom();
const { applyTheme, getCurrentTheme, initTheme, listThemes } =
    await import('../src/scripts/modules/terminal/features/theme.js');

test('aplica um tema, grava a escolha e atualiza o data-theme', () => {
    assert.equal(applyTheme('dracula'), true);
    assert.equal(getCurrentTheme(), 'dracula');
    assert.equal(document.body.dataset.theme, 'dracula');
    assert.equal(document.documentElement.style.properties['--neon-green'], '#bd93f9');
});

test('tema inexistente é rejeitado sem alterar a escolha salva', () => {
    applyTheme('retro');
    assert.equal(applyTheme('nao-existe'), false);
    assert.equal(applyTheme('constructor'), false);
    assert.equal(getCurrentTheme(), 'retro');
});

test('initTheme restaura o tema salvo e usa o padrão quando não há nenhum', () => {
    localStorage.setItem('portfolio-theme', 'hacker');
    initTheme();
    assert.equal(document.body.dataset.theme, 'hacker');

    localStorage.clear();
    assert.equal(getCurrentTheme(), 'green');
    assert.ok(listThemes().includes('green'));
});
