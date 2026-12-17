import test from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';
import { installFakeDom } from './helpers/fake-dom.mjs';

const dom = installFakeDom();
const { getRouteFromLocation, navigateToView, getCurrentView } = await import('../src/scripts/modules/core/router.js');

const TRANSITION_MS = 260;

test('lê a rota do hash e ignora rotas desconhecidas', () => {
    location.hash = '#/about';
    assert.equal(getRouteFromLocation(), 'about');
    location.hash = '#projects';
    assert.equal(getRouteFromLocation(), 'projects');
    location.hash = '#/nada';
    assert.equal(getRouteFromLocation(), null);
    location.hash = '#/constructor';
    assert.equal(getRouteFromLocation(), null);
    location.hash = '';
    assert.equal(getRouteFromLocation(), null);
});

test('o primeiro acesso substitui a entrada do histórico em vez de empilhar', () => {
    location.hash = '';
    navigateToView('home');

    assert.deepEqual(dom.history.calls.at(-1), ['replace', '#/home']);
    assert.equal(getCurrentView(), 'home');
});

test('navegar para outra seção empilha a rota e atualiza título, breadcrumb e anúncio', async () => {
    navigateToView('about');
    await sleep(TRANSITION_MS);

    assert.deepEqual(dom.history.calls.at(-1), ['push', '#/about']);
    assert.equal(document.title, 'Sobre mim | Yohanan Aguilar | Portfólio SecOS');
    assert.equal(dom.element('current-path').innerText, '/root/about');
    assert.equal(dom.element('route-announcer').textContent, 'Seção: Sobre mim');
    assert.match(dom.element('display-screen').innerHTML, /Sobre mim/);
});

test('reabrir a seção atual não cria nova entrada no histórico', () => {
    location.hash = '#/contact';
    const before = dom.history.calls.length;
    navigateToView('contact');

    assert.equal(dom.history.calls.length, before);
});

test('a home usa o título base e views inexistentes são ignoradas', async () => {
    navigateToView('home');
    await sleep(TRANSITION_MS);
    assert.equal(document.title, 'Yohanan Aguilar | Portfólio SecOS');

    const before = getCurrentView();
    navigateToView('inexistente');
    assert.equal(getCurrentView(), before);
});
