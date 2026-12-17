import test from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './helpers/fake-dom.mjs';

const dom = installFakeDom();
const output = await import('../src/scripts/modules/terminal/commands/output.js');

test('as mensagens são acrescentadas sem apagar o conteúdo anterior', () => {
    dom.reset();
    output.appendTerminalMessage(dom.output(), '<p>um</p>');
    output.appendTerminalMessage(dom.output(), '<p>dois</p>');
    assert.equal(dom.output().innerHTML, '<p>um</p><p>dois</p>');
});

test('erro e sucesso usam classes próprias', () => {
    dom.reset();
    output.appendErrorMessage(dom.output(), 'falhou');
    output.appendSuccessMessage(dom.output(), 'deu certo');
    assert.equal(dom.output().innerHTML, '<div class="cmd-error">falhou</div><div class="cmd-success">deu certo</div>');
});

test('escapeHtml neutraliza marcação e aspas', () => {
    assert.equal(
        output.escapeHtml(`<img src="x" onerror='y'>&`),
        '&lt;img src=&quot;x&quot; onerror=&#039;y&#039;&gt;&amp;'
    );
    assert.equal(output.escapeHtml(42), '42');
});

test('o comando secret imprime a arte em um bloco pre', () => {
    dom.reset();
    output.showSecret(dom.output());
    assert.match(dom.output().innerHTML, /<pre>[\s\S]*<\/pre>/);
});

test('a arte do secret preserva as barras invertidas, uma linha por linha do desenho', () => {
    dom.reset();
    output.showSecret(dom.output());
    const art = dom.output().innerHTML.match(/<pre>([\s\S]*)<\/pre>/)[1];
    const lines = art.split('\n').filter(line => line.trim() !== '');

    assert.equal(lines.length, 6);
    assert.match(lines[3], /\\___ \\\| '_ \\ \/ _ \\ \/ _ \\\|/);
});
