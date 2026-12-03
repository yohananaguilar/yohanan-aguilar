import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchRecentGitHubRepositories } from '../src/scripts/modules/services/github.js';

test('consulta repositórios de contas diferentes e mantém os nomes completos', async t => {
    const originalDocument = globalThis.document;
    const originalStorage = globalThis.sessionStorage;
    const originalFetch = globalThis.fetch;
    t.after(() => {
        globalThis.document = originalDocument;
        globalThis.sessionStorage = originalStorage;
        globalThis.fetch = originalFetch;
    });

    globalThis.document = {
        querySelector(selector) {
            if (selector === 'meta[name="github-username"]') return { content: 'yohananaguilar' };
            if (selector === 'meta[name="github-pinned-repos"]') {
                return { content: 'jp4inbr/LogCoach,projeto-android,invalid/path/extra' };
            }
            return null;
        }
    };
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
    assert.deepEqual(urls, [
        'https://api.github.com/repos/jp4inbr/LogCoach',
        'https://api.github.com/repos/yohananaguilar/projeto-android'
    ]);
    assert.deepEqual(result.repositories.map(repository => repository.fullName), [
        'jp4inbr/LogCoach',
        'yohananaguilar/projeto-android'
    ]);
});
