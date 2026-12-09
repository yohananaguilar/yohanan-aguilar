import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// Regra de modularização do projeto: arquivos de código pequenos e com uma responsabilidade (ver TECHNICAL_DOCS.md).
const MAX_LINES = 200;
const sourceRoot = fileURLToPath(new URL('../src', import.meta.url));

function listSourceFiles(directory) {
    return readdirSync(directory).flatMap(name => {
        const path = join(directory, name);
        if (statSync(path).isDirectory()) return listSourceFiles(path);
        return /\.(js|css|html)$/.test(name) ? [path] : [];
    });
}

test(`nenhum arquivo de código em src/ passa de ${MAX_LINES} linhas`, () => {
    const tooLong = listSourceFiles(sourceRoot)
        .map(path => ({ path: relative(sourceRoot, path), lines: readFileSync(path, 'utf8').split('\n').length }))
        .filter(file => file.lines > MAX_LINES);

    assert.deepEqual(tooLong, [], 'Divida estes arquivos em módulos menores');
});
