import test from 'node:test';
import assert from 'node:assert/strict';
import { suggestCommand } from '../src/scripts/modules/terminal/commands/suggest.js';

const commands = ['help', 'home', 'about', 'projects', 'contact', 'theme', 'clear', 'cat', 'cd', 'ls', 'sobre'];

test('sugere o comando mais próximo para erros de digitação', () => {
    assert.equal(suggestCommand('hepl', commands), 'help');
    assert.equal(suggestCommand('projcts', commands), 'projects');
    assert.equal(suggestCommand('CONTAT', commands), 'contact');
    assert.equal(suggestCommand('claer', commands), 'clear');
});

test('nomes curtos aceitam apenas um erro', () => {
    assert.equal(suggestCommand('cta', commands), 'cat');
    assert.equal(suggestCommand('xyz', commands), null);
});

test('não sugere nada quando não há comando parecido', () => {
    assert.equal(suggestCommand('banana', commands), null);
});
