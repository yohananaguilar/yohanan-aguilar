import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchRecentGitHubRepositories } from '../src/scripts/modules/services/github.js';

test('consulta os repositórios dos projetos selecionados e mantém os nomes completos', async t => {
    const originalStorage = globalThis.sessionStorage;
    const originalFetch = globalThis.fetch;
    t.after(() => {
        globalThis.sessionStorage = originalStorage;
        globalThis.fetch = originalFetch;
    });

    const cache = new Map();
    globalThis.sessionStorage = {
        getItem: key => cache.get(key) ?? null,
        setItem: (key, value) => cache.set(key, value)
    };
    const urls = [];
    globalThis.fetch = async url => {
        urls.push(url);
        const fullName = url.split('/').slice(-2).join('/');
        return {
            ok: true,
            json: async () => ({
                name: fullName.split('/')[1],
                full_name: fullName,
                html_url: `https://github.com/${fullName}`,
                updated_at: '2026-01-15T12:00:00Z',
                fork: false
            })
        };
    };

    const result = await fetchRecentGitHubRepositories();
    const expected = [
        'jp4inbr/LogCoach',
        'yohananaguilar/soccer-robots',
        'yohananaguilar/yohanan-aguilar',
        'yohananaguilar/projeto-android'
    ];
    assert.deepEqual(urls, expected.map(fullName => `https://api.github.com/repos/${fullName}`));
    assert.deepEqual(result.repositories.map(repository => repository.fullName), expected);
});
