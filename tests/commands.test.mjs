import test from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './helpers/fake-dom.mjs';

const dom = installFakeDom();
const { processCommand, getAutocompleteCommands, getArgumentCompletions } =
    await import('../src/scripts/modules/terminal/commands/index.js');

async function run(command) {
    dom.reset();
    await processCommand(command);
    return dom.output().innerHTML;
}

test('modo básico lista e sugere apenas os comandos básicos', async () => {
    localStorage.setItem('terminal-mode', 'basic');

    const help = await run('help');
    assert.match(help, /theme &lt;nome&gt;/);
    assert.doesNotMatch(help, /swap-terminal/);

    const names = getAutocompleteCommands();
    assert.ok(names.includes('home'));
    assert.ok(names.includes('whoami'));
    assert.ok(!names.includes('ls'));
});

test('modo pro lista todos os comandos', async () => {
    localStorage.setItem('terminal-mode', 'pro');

    const help = await run('help');
    assert.match(help, /swap-terminal/);
    assert.match(help, /cat &lt;arquivo&gt;/);
    assert.ok(getAutocompleteCommands().includes('swap-terminal'));
});

test('alias whoami abre a seção about', async () => {
    const output = await run('WhoAmI');
    assert.match(output, /Carregando seção about/);
});

test('aliases em português abrem as mesmas seções', async () => {
    assert.match(await run('sobre'), /Carregando seção about/);
    assert.match(await run('projetos'), /Carregando seção projects/);
    assert.match(await run('Contato'), /Carregando seção contact/);
    assert.match(await run('inicio'), /Carregando seção home/);
});

test('o help explica a diferença entre os modos', async () => {
    localStorage.setItem('terminal-mode', 'basic');
    assert.match(await run('help'), /só aparecem no <b>mode pro<\/b>/);

    localStorage.setItem('terminal-mode', 'pro');
    assert.match(await run('help'), /mode basic<\/b> para ver só os comandos essenciais/);
});

test('comando desconhecido usa a mensagem do modo atual', async () => {
    localStorage.setItem('terminal-mode', 'basic');
    assert.match(await run('xyz'), /Comando inválido/);

    localStorage.setItem('terminal-mode', 'pro');
    assert.match(await run('xyz'), /bash: xyz: comando não encontrado/);
});

test('comando desconhecido parecido com um existente sugere a correção', async () => {
    localStorage.setItem('terminal-mode', 'basic');
    assert.match(await run('hepl'), /Você quis dizer <span class="highlight">help<\/span>\?/);
    assert.match(await run('<b>x</b>'), /&lt;b&gt;x&lt;\/b&gt;/);
});

test('comandos do sistema de arquivos virtual', async () => {
    await run('cd /root');
    assert.match(await run('cd docs'), /Diretório atual: \/root\/docs/);
    assert.match(await run('pwd'), /\/root\/docs/);
    assert.match(await run('ls'), /\[FILE\] about\.txt/);
    assert.match(await run('cat about.txt'), /Estudante de tecnologia/);
    assert.match(await run('cat stack.txt'), /- C\+\+/);
    assert.doesNotMatch(await run('ls'), /devsecops|cloud-security/);
    assert.match(await run('cd ../..'), /Diretório atual: \/root/);
    assert.match(await run('cd inexistente'), /diretório inexistente/);
});

test('autocomplete de argumentos respeita o modo e navega pelo diretório virtual', async () => {
    localStorage.setItem('terminal-mode', 'basic');
    assert.deepEqual(getArgumentCompletions('cd', ''), []);
    assert.deepEqual(getArgumentCompletions('theme', ''), ['green', 'dracula', 'retro', 'hacker', 'light', 'list']);

    localStorage.setItem('terminal-mode', 'pro');
    await run('cd /root');
    assert.deepEqual(getArgumentCompletions('cd', 'd'), ['docs/']);
    assert.deepEqual(getArgumentCompletions('cd', 'docs/'), []);
    assert.deepEqual(getArgumentCompletions('cat', 'docs/s'), ['docs/stack.txt']);
    assert.deepEqual(getArgumentCompletions('cat', '/root/docs/a'), ['/root/docs/about.txt']);
    assert.deepEqual(getArgumentCompletions('cat', 'nada/'), []);
});

test('clear limpa a saída do terminal', async () => {
    await run('help');
    dom.output().innerHTML = 'conteúdo';
    await processCommand('clear');
    assert.equal(dom.output().innerHTML, '');
});

test('nome de tema inválido é escapado na mensagem de erro', async () => {
    assert.match(await run('theme <b>x</b>'), /&lt;b&gt;x&lt;\/b&gt;/);
});

test('caminhos digitados em cd e cat são escapados nas mensagens de erro', async () => {
    assert.match(await run('cd <i>x</i>'), /cd: &lt;i&gt;x&lt;\/i&gt;: diretório inexistente/);
    assert.match(await run('cat <i>x</i>'), /cat: &lt;i&gt;x&lt;\/i&gt;: arquivo não encontrado/);
});
