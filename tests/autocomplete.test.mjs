import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveCompletion } from '../src/scripts/modules/terminal/input/autocomplete.js';

const commands = ['about', 'cat', 'cd', 'clear', 'help'];
const argumentCompletions = (name, prefix) => {
    if (name === 'theme') return ['green', 'dracula', 'retro', 'hacker', 'list'];
    if (name === 'cat')
        return ['docs/about.txt', 'docs/interesses.txt', 'docs/stack.txt'].filter(item => item.startsWith(prefix));
    return [];
};

test('completa comando único e prefixo comum', () => {
    assert.equal(resolveCompletion('he', commands).value, 'help');
    assert.equal(resolveCompletion('CL', commands).value, 'clear');
    assert.equal(resolveCompletion('c', commands).value, 'c');
    assert.deepEqual(resolveCompletion('c', commands).suggestions, ['cat', 'cd', 'clear']);
});

test('não sugere nada para entrada vazia ou sem correspondência', () => {
    assert.deepEqual(resolveCompletion('', commands), { value: '', suggestions: [] });
    assert.deepEqual(resolveCompletion('zz', commands), { value: 'zz', suggestions: [] });
});

test('completa argumentos do comando', () => {
    assert.equal(resolveCompletion('theme dr', commands, argumentCompletions).value, 'theme dracula');
    assert.equal(resolveCompletion('THEME h', commands, argumentCompletions).value, 'theme hacker');
    assert.deepEqual(resolveCompletion('theme ', commands, argumentCompletions).suggestions, [
        'green',
        'dracula',
        'retro',
        'hacker',
        'list'
    ]);
});

test('completa caminhos usando o prefixo comum e lista só o último segmento', () => {
    assert.equal(resolveCompletion('cat docs/a', commands, argumentCompletions).value, 'cat docs/about.txt');
    assert.equal(resolveCompletion('cat docs/', commands, argumentCompletions).value, 'cat docs/');
    assert.deepEqual(resolveCompletion('cat docs/', commands, argumentCompletions).suggestions, [
        'about.txt',
        'interesses.txt',
        'stack.txt'
    ]);
    assert.equal(resolveCompletion('cat docs/i', commands, argumentCompletions).value, 'cat docs/interesses.txt');
});

test('comando sem sugestões de argumento mantém a entrada', () => {
    assert.deepEqual(resolveCompletion('help x', commands, argumentCompletions), { value: 'help x', suggestions: [] });
});
