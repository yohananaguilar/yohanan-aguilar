import test from 'node:test';
import assert from 'node:assert/strict';
import { createCommandHistory } from '../src/scripts/modules/terminal/input/history.js';

function createStorage(initial = {}) {
    const store = new Map(Object.entries(initial));
    return {
        getItem: key => store.get(key) ?? null,
        setItem: (key, value) => store.set(key, String(value)),
        raw: key => store.get(key)
    };
}

test('navega pelo histórico com as setas', () => {
    const input = { value: '' };
    const history = createCommandHistory(input, createStorage());
    history.save('help');
    history.save('about');

    history.navigate('ArrowUp');
    assert.equal(input.value, 'about');
    history.navigate('ArrowUp');
    assert.equal(input.value, 'help');
    history.navigate('ArrowUp');
    assert.equal(input.value, 'help');
    history.navigate('ArrowDown');
    assert.equal(input.value, 'about');
    history.navigate('ArrowDown');
    assert.equal(input.value, '');
});

test('persiste o histórico e o recupera em uma nova instância', () => {
    const storage = createStorage();
    createCommandHistory({ value: '' }, storage).save('projects');

    const input = { value: '' };
    createCommandHistory(input, storage).navigate('ArrowUp');
    assert.equal(input.value, 'projects');
});

test('não repete comandos consecutivos e limita a 50 entradas', () => {
    const storage = createStorage();
    const history = createCommandHistory({ value: '' }, storage);
    history.save('help');
    history.save('help');
    assert.deepEqual(JSON.parse(storage.raw('terminal-history')), ['help']);

    for (let i = 0; i < 60; i++) history.save(`comando-${i}`);
    const saved = JSON.parse(storage.raw('terminal-history'));
    assert.equal(saved.length, 50);
    assert.equal(saved.at(-1), 'comando-59');
});

test('ignora dados corrompidos e storage indisponível', () => {
    const corrupted = createStorage({ 'terminal-history': '{nao-e-json' });
    const input = { value: '' };
    createCommandHistory(input, corrupted).navigate('ArrowUp');
    assert.equal(input.value, '');

    const broken = {
        getItem: () => {
            throw new Error('bloqueado');
        },
        setItem: () => {
            throw new Error('cheio');
        }
    };
    const history = createCommandHistory(input, broken);
    assert.doesNotThrow(() => history.save('help'));
    history.navigate('ArrowUp');
    assert.equal(input.value, 'help');
});
