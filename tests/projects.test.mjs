import test from 'node:test';
import assert from 'node:assert/strict';
import { createProjectsView } from '../src/scripts/modules/core/views.js';

test('projetos locais permanecem disponíveis sem dados da API', () => {
    const view = createProjectsView();
    assert.match(view, /Robôs de futebol/);
    assert.match(view, /Projeto acadêmico em equipe/);
    assert.match(view, /Projeto de curso/);
    assert.match(view, /github\.com\/yohananaguilar\/soccer-robots/);
    assert.match(view, /github\.com\/jp4inbr\/LogCoach/);
    assert.match(view, /https:\/\/logcoach\.vercel\.app\//);
    assert.equal((view.match(/class="card project-card"/g) || []).length, 4);
    assert.doesNotMatch(view, /Estudos de Python/);
    assert.doesNotMatch(view, /href="#"/);
    assert.doesNotMatch(view, /WAF Autogerenciado/);
});

test('dados do GitHub enriquecem somente os projetos selecionados', () => {
    const view = createProjectsView([
        { fullName: 'outro/LogCoach', updatedAt: '2026-02-15T12:00:00Z' },
        { fullName: 'JP4INBR/logcoach', updatedAt: '2026-01-15T12:00:00Z' },
        { fullName: 'outro/nao-selecionado', updatedAt: '2026-01-15T12:00:00Z' }
    ]);

    assert.equal((view.match(/Atualizado no GitHub/g) || []).length, 1);
    assert.match(view, /15\/01\/2026/);
    assert.doesNotMatch(view, /15\/02\/2026/);
    assert.doesNotMatch(view, /nao-selecionado/);
    assert.match(view, /História do Android/);
});
