import test from 'node:test';
import assert from 'node:assert/strict';
import {
    resolvePathSegments,
    getNodeFromSegments,
    toAbsolutePath
} from '../src/scripts/modules/terminal/features/path.js';

test('resolve caminhos relativos, absolutos, "." e ".."', () => {
    const docs = ['root', 'docs'];
    assert.deepEqual(resolvePathSegments('docs', ['root']), ['root', 'docs']);
    assert.deepEqual(resolvePathSegments('/root/about', docs), ['root', 'about']);
    assert.deepEqual(resolvePathSegments('./a/../b', docs), ['root', 'docs', 'b']);
    assert.deepEqual(resolvePathSegments('..', docs), ['root']);
    assert.deepEqual(resolvePathSegments('/', docs), ['root']);
    assert.deepEqual(resolvePathSegments('docs/', ['root']), ['root', 'docs']);
});

test('nunca sobe acima da raiz virtual', () => {
    assert.deepEqual(resolvePathSegments('../../..', ['root', 'docs']), ['root']);
});

test('encontra nós da árvore e rejeita caminhos inválidos', () => {
    assert.equal(getNodeFromSegments(['root', 'docs']).type, 'dir');
    assert.equal(getNodeFromSegments(['root', 'docs', 'about.txt']).type, 'file');
    assert.equal(getNodeFromSegments(['root', 'nada']), null);
    assert.equal(getNodeFromSegments(['outro']), null);
    assert.equal(toAbsolutePath(['root', 'docs']), '/root/docs');
});
