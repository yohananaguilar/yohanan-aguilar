import test from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './helpers/fake-dom.mjs';

const dom = installFakeDom();
const { initBoot } = await import('../src/scripts/modules/core/boot.js');

test('com movimento reduzido o boot termina imediatamente e é lembrado na sessão', () => {
    sessionStorage.clear();
    dom.setReducedMotion(true);
    let ready = 0;

    initBoot(() => {
        ready += 1;
    });

    assert.equal(ready, 1);
    assert.equal(sessionStorage.getItem('boot-seen'), '1');
    assert.ok(dom.element('boot-screen').classes.has('boot-hidden'));
    assert.ok(
        dom.element('os-container').classes.has('boot-ready') || dom.element('.os-container').classes.has('boot-ready')
    );
});

test('depois da primeira visita da sessão o boot é pulado', () => {
    sessionStorage.setItem('boot-seen', '1');
    dom.setReducedMotion(false);
    let ready = 0;

    initBoot(() => {
        ready += 1;
    });

    assert.equal(ready, 1);
});

test('Escape pula a animação e finaliza o boot uma única vez', async () => {
    sessionStorage.clear();
    dom.setReducedMotion(false);
    let ready = 0;

    initBoot(() => {
        ready += 1;
    });
    assert.equal(ready, 0);

    dom.dispatchWindowEvent('keydown', { key: 'Escape' });
    dom.dispatchWindowEvent('keydown', { key: 'Enter' });
    assert.equal(ready, 1);
    assert.equal(dom.element('boot-hint').textContent, '[SKIP] Inicialização acelerada...');

    // A sequência em andamento não pode chamar onReady de novo ao terminar.
    await new Promise(resolve => setTimeout(resolve, 400));
    assert.equal(ready, 1);
});
